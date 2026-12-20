/**
 * The pricing cascade: for every identified book, ask the learned policy
 * what to do next, do it, and repeat until the policy says stop.
 *
 * The policy (packages/policy) decides; this file only carries out its
 * decisions and records them. Each answer is saved on the entry as it
 * arrives (`sourceSummary.cascade`), so the app can show how far a book has
 * gone and a restart resumes where it left off.
 *
 * BookFinder is the one slow source (a browser agent, minutes per run), so
 * books that need it wait and go together in batches, as in the benchmark
 * the policy was fitted on.
 *
 * The policy may ask several sources at once (a timed policy charges for
 * waiting as well as for money). Appraisers in one step are asked
 * concurrently; when the step includes BookFinder, they are asked while the
 * book's BookFinder run is under way, and their answers are recorded before
 * BookFinder's.
 *
 * One rule here is not the policy's own: BookFinder is never asked about a
 * copy a volunteer marked as signed. It lists ordinary copies. For the six
 * signed books of the benchmark that it found, it returned 5% to 41% of what
 * the appraisers said. So where the policy would ask it, the cascade records
 * that it was not asked and carries on, as it does when BookFinder finds
 * nothing.
 */
import { mergeEntry } from "../../../packages/shared/src/domain/merge.ts";
import type { Entry, EntryPatch, JobRun } from "../../../packages/shared/src/domain/types.ts";
import { segmentOf, type CascadePolicy, type Observation, type PolicyTier } from "../../../packages/policy/src/policy.ts";
import { readCascade, type CascadeState, type CascadeStep } from "../../../packages/policy/src/state.ts";
import { describeBook, type Appraiser, type Bookfinder, type BookfinderLookup } from "./sources/types.ts";

export interface PricerRepository {
  listEntries(): Promise<Entry[]>;
  getEntry(entryId: string): Promise<Entry | null>;
  saveEntry(entry: Entry): Promise<Entry>;
  appendEvent(
    entryId: string,
    eventType: string,
    payload: Record<string, unknown>,
    actorType?: "system" | "provider"
  ): Promise<void>;
  enqueueJob(entryId: string, jobType: JobRun["jobType"], inputVersion: number, provider: string): Promise<void>;
  listJobRuns(entryId: string): Promise<JobRun[]>;
}

export interface PricerDeps {
  repository: PricerRepository;
  policy: CascadePolicy;
  /** Null when no OpenAI key is configured: appraisers then count as having returned nothing. */
  appraiser: Appraiser | null;
  /** Null when no Browser Use key is configured: BookFinder then counts as a miss. */
  bookfinder: Bookfinder | null;
  now?: () => Date;
  log?: (line: string) => void;
}

export interface PassResult {
  /** Books the pass worked on. */
  books: number;
  /** Answers recorded, whatever they said. */
  steps: number;
  /** Books that reached a verdict. */
  finished: number;
  /** Calls that failed for infrastructure reasons. */
  failures: number;
}

/** Infrastructure failures tolerated per source and book before the policy moves on without it. */
export const MAX_FAILURES = 4;
/**
 * After the n-th failure a book is left alone for 30 s, 1 min, 2 min, 4 min:
 * an outage is waited out over several minutes instead of using up every
 * source's attempts in a few seconds.
 */
export function retryDelayMs(failures: number): number {
  return 30_000 * 2 ** Math.max(0, failures - 1);
}
/** Books per BookFinder run, as the benchmark ran it. */
export const BOOKFINDER_BATCH = 5;
const APPRAISER_CONCURRENCY = 6;
const BOOKFINDER_CONCURRENCY = 2;

/**
 * A book is ready to price once it is identified: it has a title, nobody has
 * to review the reading of its pages, and the catalogue lookup (which can add
 * an ISBN, and so change the book's segment) has finished.
 */
export function needsPricing(entry: Entry, jobs: JobRun[]): boolean {
  if (entry.priceCheckedAt !== null || entry.title === null || entry.reviewRequired) return false;
  if (entry.status === "created" || entry.status === "extracting" || entry.status === "failed") return false;
  return jobs.some((job) => job.jobType === "identifier_enrich" && (job.state === "done" || job.state === "dead"));
}

function observations(state: CascadeState): Observation[] {
  return state.steps.map((step) => ({ tier: step.tier, value: step.value }));
}

/**
 * What the sources are told about a book, as one comparable string. The
 * publisher joins it only when there is one, so a state saved before the
 * appraisers were told the publisher still matches a book that has none.
 */
export function toldAbout(entry: Entry): string {
  const book = describeBook(entry);
  return JSON.stringify([
    book.title, book.author, book.year, book.isbn, book.lccn, book.signed,
    ...(book.publisher ? [book.publisher] : [])
  ]);
}

function freshState(entry: Entry, policy: CascadePolicy, nowIso: string): CascadeState {
  const book = describeBook(entry);
  return {
    policy: policy.file.generated,
    segment: segmentOf({ isbn: book.isbn, year: book.year }),
    book: toldAbout(entry),
    startedAt: nowIso,
    status: "asking",
    pending: null,
    steps: [],
    failures: {},
    verdict: null
  };
}

async function mapLimit<T>(items: T[], limit: number, fn: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const item = items[next]!;
        next += 1;
        await fn(item);
      }
    })
  );
}

export async function runPricingPass(deps: PricerDeps, inFlight: Set<string> = new Set()): Promise<PassResult> {
  const { repository, policy } = deps;
  const now = deps.now ?? (() => new Date());
  const log = deps.log ?? ((line: string) => console.log(line));
  const stats: PassResult = { books: 0, steps: 0, finished: 0, failures: 0 };

  const candidates: string[] = [];
  for (const entry of await repository.listEntries()) {
    if (inFlight.has(entry.id)) continue;
    if (entry.priceCheckedAt !== null || entry.title === null || entry.reviewRequired) continue;
    const retryAfter = readCascade(entry.sourceSummary)?.retryAfter;
    if (retryAfter && now().toISOString() < retryAfter) continue; // backing off after a failed call
    if (needsPricing(entry, await repository.listJobRuns(entry.id))) candidates.push(entry.id);
  }
  if (candidates.length === 0) return stats;
  stats.books = candidates.length;
  for (const id of candidates) inFlight.add(id);

  /** Save the cascade state without touching any field a volunteer or the worker owns. */
  async function saveState(entryId: string, state: CascadeState): Promise<void> {
    const current = await repository.getEntry(entryId);
    if (!current) return;
    await repository.saveEntry({
      ...current,
      sourceSummary: { ...current.sourceSummary, cascade: state },
      updatedAt: now().toISOString()
    });
  }

  async function record(entryId: string, state: CascadeState, step: CascadeStep): Promise<void> {
    state.steps.push(step);
    state.pending = null;
    state.retryAfter = null;
    state.status = "asking";
    stats.steps += 1;
    await saveState(entryId, state);
    await repository.appendEvent(entryId, "price.step", { tier: step.tier, value: step.value, cost: step.cost }, "provider");
  }

  /** A source that cannot be asked, or keeps failing, is recorded as having said nothing. */
  function nothing(tier: PolicyTier, note: string): CascadeStep {
    return { tier: tier.name, value: null, cost: null, seconds: null, note, sources: [], at: now().toISOString() };
  }

  /** Count a failed call. True when the source has now failed too often and should be given up on. */
  function failed(state: CascadeState, tier: PolicyTier): boolean {
    stats.failures += 1;
    const count = (state.failures[tier.name] ?? 0) + 1;
    state.failures[tier.name] = count;
    if (count >= MAX_FAILURES) {
      state.retryAfter = null;
      return true;
    }
    state.retryAfter = new Date(now().getTime() + retryDelayMs(count)).toISOString();
    return false;
  }

  /**
   * No source returned a figure. A price from the prior alone would be a
   * guess about books in general, not about this book, so none is written:
   * the book is marked for a person to decide.
   */
  async function giveUp(entryId: string, state: CascadeState): Promise<void> {
    const nowIso = now().toISOString();
    state.status = "unpriced";
    state.pending = null;
    state.verdict = null;
    const current = await repository.getEntry(entryId);
    if (!current) return;
    const saved = await repository.saveEntry({
      ...current,
      priceSource: "second_look:unpriced",
      priceCheckedAt: nowIso,
      sourceSummary: { ...current.sourceSummary, cascade: state },
      version: current.version + 1,
      updatedAt: nowIso
    });
    await repository.appendEvent(saved.id, "price.unpriced", { path: state.steps.map((step) => step.tier) });
    if (!saved.reviewRequired) {
      await repository.enqueueJob(saved.id, "file_entry", saved.version, "local");
    }
    log(`[pricer] ${current.title}: no source returned a figure; left for a person to price`);
  }

  async function finish(entryId: string, state: CascadeState): Promise<void> {
    const obs = observations(state);
    if (!obs.some((o) => o.value !== null)) {
      await giveUp(entryId, state);
      return;
    }
    const verdict = policy.verdict(state.segment, obs);
    const nowIso = now().toISOString();
    state.status = "done";
    state.pending = null;
    state.verdict = {
      ...verdict,
      // Set aside: the value in whole dollars. Shelved: already whole dollars.
      price: verdict.kind === "set_aside" ? Math.round(verdict.value) : verdict.price,
      mismatch: policy.mismatchProbability(state.segment, obs),
      apiCost: state.steps.reduce((sum, step) => sum + (step.cost ?? 0), 0),
      finishedAt: nowIso
    };
    const current = await repository.getEntry(entryId);
    if (!current) return;
    const patch: EntryPatch = {
      price: state.verdict.price,
      priceCurrency: "USD",
      priceSource: `second_look:${state.verdict.kind}`,
      sourceSummary: { cascade: state }
    };
    const merged = mergeEntry(current, patch, { source: "heuristic", nowIso });
    // A factual timestamp, not a mergeable field: it is what stops the book being picked up again.
    merged.entry.priceCheckedAt = nowIso;
    if (merged.entry.version === current.version) merged.entry.version += 1;
    merged.entry.updatedAt = nowIso;
    const saved = await repository.saveEntry(merged.entry);
    await repository.appendEvent(saved.id, "price.completed", {
      kind: state.verdict.kind,
      price: state.verdict.price,
      value: state.verdict.value,
      path: state.steps.map((step) => step.tier),
      apiCost: state.verdict.apiCost
    });
    if (!saved.reviewRequired) {
      await repository.enqueueJob(saved.id, "file_entry", saved.version, "local");
    }
    stats.finished += 1;
    log(
      `[pricer] ${current.title}: ${state.verdict.kind === "set_aside" ? "set aside at" : "shelve at"} $${state.verdict.price} ` +
        `(value $${state.verdict.value.toFixed(2)}, ${state.steps.map((step) => step.tier).join(" → ") || "prior"}, ` +
        `$${state.verdict.apiCost.toFixed(3)})`
    );
  }

  /**
   * True when the book was corrected while a source was being asked about it.
   * The answer that just came back describes the book as it was, so it is
   * dropped, and the next step starts the book afresh.
   */
  async function changedMeanwhile(entryId: string, state: CascadeState): Promise<boolean> {
    const latest = await repository.getEntry(entryId);
    if (!latest || toldAbout(latest) === state.book) return false;
    log(`[pricer] ${latest.title}: corrected while it was being priced; starting again`);
    return true;
  }

  /**
   * Ask a set of appraisers about a book at once and record their answers in
   * the tiers' order. "changed": the book was corrected meanwhile and the
   * answers were dropped. "later": a call failed and the book backs off.
   */
  async function askAppraisers(entry: Entry, state: CascadeState, tiers: PolicyTier[]): Promise<"ok" | "later" | "changed"> {
    if (tiers.length === 0) return "ok";
    if (!deps.appraiser) {
      for (const tier of tiers) await record(entry.id, state, nothing(tier, "No appraiser is configured"));
      return "ok";
    }
    const appraiser = deps.appraiser;
    if (state.status !== "waiting") {
      state.status = "asking";
      state.pending = tiers.map((t) => t.name).join(" + ");
    }
    await saveState(entry.id, state);
    const answers = await Promise.allSettled(tiers.map((tier) => appraiser.appraise(entry, tier)));
    if (await changedMeanwhile(entry.id, state)) return "changed";
    // Answers first; then failures, so that recording an answer cannot clear a back-off.
    for (const [i, tier] of tiers.entries()) {
      const answer = answers[i]!;
      if (answer.status !== "fulfilled") continue;
      await record(entry.id, state, {
        tier: tier.name,
        value: answer.value.estimate,
        cost: answer.value.cost,
        seconds: answer.value.seconds,
        note: answer.value.reasoning || null,
        sources: answer.value.sources,
        at: now().toISOString()
      });
    }
    let backoff: string | null = null;
    const givenUp: CascadeStep[] = [];
    for (const [i, tier] of tiers.entries()) {
      const answer = answers[i]!;
      if (answer.status === "fulfilled") continue;
      const message = answer.reason instanceof Error ? answer.reason.message : String(answer.reason);
      const gone = failed(state, tier);
      log(`[pricer] ${entry.title}: ${tier.name} failed (${state.failures[tier.name]}/${MAX_FAILURES}): ${message}`);
      if (gone) givenUp.push(nothing(tier, `Failed ${MAX_FAILURES} times: ${message}`));
      else if (backoff === null || state.retryAfter! > backoff) backoff = state.retryAfter;
    }
    for (const step of givenUp) await record(entry.id, state, step);
    if (backoff !== null) {
      state.status = "asking";
      state.pending = null;
      state.retryAfter = backoff;
      await saveState(entry.id, state);
      return "later";
    }
    return "ok";
  }

  /** Appraisers to ask while a book's BookFinder run is under way, by entry. */
  const alongside = new Map<string, PolicyTier[]>();

  /**
   * Carry one book forward until the policy stops, the book needs BookFinder
   * (returns "bookfinder"), or a call failed and should be retried on a later
   * pass (returns "later").
   */
  async function advance(entryId: string): Promise<"done" | "bookfinder" | "later"> {
    for (;;) {
      const entry = await repository.getEntry(entryId);
      if (!entry) return "done";
      // A finished state on an unpriced entry means the book was sent back to
      // be priced again. A state about a book that has since been corrected
      // (another year, an ISBN, "signed") is about a different book.
      const prior = readCascade(entry.sourceSummary);
      const state = prior && prior.status !== "done" && prior.status !== "unpriced" && prior.book === toldAbout(entry)
        ? prior
        : freshState(entry, policy, now().toISOString());
      const next = policy.next(state.segment, observations(state));
      if (next.action === "stop") {
        await finish(entryId, state);
        return "done";
      }
      const bookfinderTier = next.tiers.find((t) => t.kind === "bookfinder");
      const appraisers = next.tiers.filter((t) => t.kind !== "bookfinder");

      if (bookfinderTier) {
        if (entry.signed === true) {
          await record(entryId, state, {
            ...nothing(bookfinderTier, "Not asked: BookFinder lists ordinary copies, and this one is signed"),
            skipped: true
          });
        } else if (!deps.bookfinder) {
          await record(entryId, state, nothing(bookfinderTier, "BookFinder is not configured"));
        } else {
          state.status = "waiting";
          state.pending = bookfinderTier.name;
          await saveState(entryId, state);
          if (appraisers.length > 0) alongside.set(entryId, appraisers);
          return "bookfinder";
        }
      }

      const outcome = await askAppraisers(entry, state, appraisers);
      if (outcome === "later") return "later";
    }
  }

  /** The appraisers a book's step asks alongside BookFinder. False when one failed and the book backs off. */
  async function askAlongside(entryId: string): Promise<boolean> {
    const tiers = alongside.get(entryId);
    alongside.delete(entryId);
    if (!tiers) return true;
    const entry = await repository.getEntry(entryId);
    const state = readCascade(entry?.sourceSummary);
    if (!entry || !state) return true;
    const outcome = await askAppraisers(entry, state, tiers);
    if (outcome === "ok") {
      state.status = "waiting";
      state.pending = "bookfinder";
      await saveState(entryId, state);
    }
    return outcome !== "later";
  }

  async function bookfinderRound(waiting: string[]): Promise<string[]> {
    const bookfinder = deps.bookfinder!;
    const batches: string[][] = [];
    for (let i = 0; i < waiting.length; i += BOOKFINDER_BATCH) batches.push(waiting.slice(i, i + BOOKFINDER_BATCH));
    const resume: string[] = [];
    await mapLimit(batches, BOOKFINDER_CONCURRENCY, async (batch) => {
      const entries = (await Promise.all(batch.map((id) => repository.getEntry(id)))).filter((e): e is Entry => e !== null);
      const [results, ...ready] = await Promise.all([
        bookfinder.lookupBatch(entries),
        ...entries.map((entry) => askAlongside(entry.id))
      ]);
      for (const [i, entry] of entries.entries()) {
        const state = readCascade((await repository.getEntry(entry.id))?.sourceSummary);
        if (!state) continue;
        if (await changedMeanwhile(entry.id, state)) {
          resume.push(entry.id); // priced again from the start
          continue;
        }
        const tier = policy.tier(state.segment, "bookfinder");
        const lookup: BookfinderLookup = results.get(entry.id) ?? {
          status: "failed", delivered: null, item: null, cheapest: null, cost: 0, seconds: 0, line: null, error: "no result for this book"
        };
        if (lookup.status === "failed") {
          const givenUp = failed(state, tier);
          log(`[pricer] ${entry.title}: BookFinder failed (${state.failures[tier.name]}/${MAX_FAILURES}): ${lookup.error}`);
          if (givenUp) {
            await record(entry.id, state, { ...nothing(tier, `Failed ${MAX_FAILURES} times: ${lookup.error}`), cost: lookup.cost });
          } else {
            await saveState(entry.id, state);
            continue; // backing off: a later pass asks again
          }
        } else {
          await record(entry.id, state, {
            tier: tier.name,
            value: lookup.delivered,
            cost: lookup.cost,
            seconds: lookup.seconds,
            note:
              lookup.status === "priced"
                ? `Cheapest Good-or-better copy delivered: $${lookup.delivered!.toFixed(2)}` +
                  (lookup.item !== null ? ` (listed at $${lookup.item.toFixed(2)} before shipping)` : "")
                : lookup.status === "no_good_copy"
                  ? "Listed only in worse than Good condition"
                  : "No listing matches this book",
            sources: [],
            at: now().toISOString()
          });
        }
        if (ready[i]) resume.push(entry.id); // else an appraiser asked alongside failed: a later pass goes on
      }
    });
    return resume;
  }

  try {
    let active = candidates;
    while (active.length > 0) {
      const waiting: string[] = [];
      await mapLimit(active, APPRAISER_CONCURRENCY, async (id) => {
        if ((await advance(id)) === "bookfinder") waiting.push(id);
      });
      if (waiting.length === 0) break;
      active = await bookfinderRound(waiting);
    }
  } finally {
    for (const id of candidates) inFlight.delete(id);
  }
  return stats;
}
