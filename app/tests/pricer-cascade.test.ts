import assert from "node:assert/strict";
import test from "node:test";
import { createEntryFromBundle } from "../packages/shared/src/domain/merge.ts";
import type { Entry, JobRun } from "../packages/shared/src/domain/types.ts";
import { loadPolicy, type PolicyTier } from "../packages/policy/src/policy.ts";
import { readCascade } from "../packages/policy/src/state.ts";
import { MAX_FAILURES, needsPricing, retryDelayMs, runPricingPass, toldAbout, type PricerDeps, type PricerRepository } from "../apps/pricer/src/cascade.ts";
import { parseBookfinderOutput, buildBookfinderTask, bookfinderUrl } from "../apps/pricer/src/sources/bookfinder.ts";
import { buildAppraisalPrompt } from "../apps/pricer/src/sources/appraiser.ts";
import { describeBook, type Appraisal, type Appraiser, type Bookfinder, type BookfinderLookup } from "../apps/pricer/src/sources/types.ts";

const policy = loadPolicy();
const NOW = "2026-11-20T12:00:00.000Z";

class FakeRepo implements PricerRepository {
  entries = new Map<string, Entry>();
  jobs = new Map<string, JobRun[]>();
  events: Array<{ entryId: string; type: string; payload: Record<string, unknown> }> = [];
  queued: Array<{ entryId: string; jobType: string; inputVersion: number }> = [];

  add(id: string, fields: Partial<Entry>, identified = true): Entry {
    const entry: Entry = { ...createEntryFromBundle(`bundle-${id}`, id, NOW, "fopal"), status: "enriching", ...fields };
    this.entries.set(id, entry);
    this.jobs.set(id, [{
      id: `job-${id}`, entryId: id, jobType: "identifier_enrich", inputVersion: 1,
      state: identified ? "done" : "queued", attempts: 1, provider: "test", providerJobId: null, lastError: null,
      createdAt: NOW, updatedAt: NOW
    }]);
    return entry;
  }
  async listEntries() { return [...this.entries.values()].map((e) => structuredClone(e)); }
  async getEntry(id: string) { const e = this.entries.get(id); return e ? structuredClone(e) : null; }
  async saveEntry(entry: Entry) { this.entries.set(entry.id, structuredClone(entry)); return structuredClone(entry); }
  async appendEvent(entryId: string, type: string, payload: Record<string, unknown>) { this.events.push({ entryId, type, payload }); }
  async enqueueJob(entryId: string, jobType: JobRun["jobType"], inputVersion: number) { this.queued.push({ entryId, jobType, inputVersion }); }
  async listJobRuns(entryId: string) { return this.jobs.get(entryId) ?? []; }
}

/** An appraiser that answers from a table: entry id -> source name -> dollars (or an Error to throw). */
function fakeAppraiser(table: Record<string, Record<string, number | null | Error>>, calls: string[] = []): Appraiser {
  return {
    async appraise(entry: Entry, tier: PolicyTier): Promise<Appraisal> {
      calls.push(`${entry.id}:${tier.name}`);
      const answer = table[entry.id]?.[tier.name];
      if (answer instanceof Error) throw answer;
      return { estimate: answer ?? null, confidencePercent: 70, reasoning: `${tier.name} says`, sources: ["https://example.org/listing"], cost: tier.cost, seconds: 1, searches: 2 };
    }
  };
}

function fakeBookfinder(table: Record<string, Partial<BookfinderLookup>>, batches: string[][] = []): Bookfinder {
  return {
    async probe() { return { ok: true as const }; },
    async lookupBatch(entries: Entry[]) {
      batches.push(entries.map((e) => e.id));
      const out = new Map<string, BookfinderLookup>();
      for (const e of entries) {
        out.set(e.id, { status: "not_found", delivered: null, item: null, cheapest: null, cost: 0.07, seconds: 60, line: null, error: null, ...table[e.id] });
      }
      return out;
    }
  };
}

function deps(repo: FakeRepo, appraiser: Appraiser | null, bookfinder: Bookfinder | null): PricerDeps {
  return { repository: repo, policy, appraiser, bookfinder, now: () => new Date(NOW), log: () => undefined };
}

test("a cheap book stops after the two cheap appraisers and is shelved at half its value", async () => {
  const repo = new FakeRepo();
  repo.add("cheap", { title: "Naked Lunch", authorDisplay: "William S. Burroughs", isbn13: "9780802122070" });
  const calls: string[] = [];
  const pass = await runPricingPass(deps(repo, fakeAppraiser({ cheap: { "terra61-medium": 5, "sol61-low": 5 } }, calls), fakeBookfinder({})));
  assert.deepEqual(calls, ["cheap:terra61-medium", "cheap:sol61-low"]);
  assert.equal(pass.finished, 1);
  const entry = repo.entries.get("cheap")!;
  assert.equal(entry.price, 2);
  assert.equal(entry.priceSource, "second_look:shelf");
  assert.equal(entry.priceCheckedAt, NOW);
  const state = readCascade(entry.sourceSummary)!;
  assert.equal(state.status, "done");
  assert.equal(state.segment, "isbn");
  assert.equal(state.verdict!.kind, "shelf");
  assert.ok(state.verdict!.value > 4 && state.verdict!.value < 5);
  assert.ok(Math.abs(state.verdict!.apiCost - (policy.tier("isbn", "terra61-medium").cost + policy.tier("isbn", "sol61-low").cost)) < 1e-9);
  assert.deepEqual(repo.queued.map((q) => q.jobType), ["file_entry"]);
  // Already priced: a second pass leaves it alone.
  assert.equal((await runPricingPass(deps(repo, fakeAppraiser({}, calls), null))).books, 0);
  assert.equal(calls.length, 2);
});

test("a valuable book goes on to Sol 6.2 and BookFinder together, and a mismatched cheap listing does not drag it down", async () => {
  const repo = new FakeRepo();
  repo.add("signed", { title: "An Elementary Introduction to the Wolfram Language", isbn13: "9781944183059" });
  const batches: string[][] = [];
  const calls: string[] = [];
  await runPricingPass(deps(
    repo,
    fakeAppraiser({ signed: { "terra61-medium": 120, "sol61-low": 90, "sol62-high": 100 } }, calls),
    fakeBookfinder({ signed: { status: "priced", delivered: 4.17, item: 1.35, cheapest: 4.17 } }, batches)
  ));
  const entry = repo.entries.get("signed")!;
  const state = readCascade(entry.sourceSummary)!;
  // The two cheap appraisers at once, then Sol 6.2 high while BookFinder runs; its answer is recorded first.
  assert.deepEqual(calls, ["signed:terra61-medium", "signed:sol61-low", "signed:sol62-high"]);
  assert.deepEqual(state.steps.map((s) => s.tier), ["terra61-medium", "sol61-low", "sol62-high", "bookfinder"]);
  assert.deepEqual(batches, [["signed"]]);
  assert.equal(state.verdict!.kind, "set_aside");
  assert.equal(entry.priceSource, "second_look:set_aside");
  assert.ok(entry.price! >= 70 && entry.price! <= 130, `price ${entry.price}`);
  assert.ok(state.verdict!.mismatch! > 0.95);
  assert.equal(Number.isInteger(entry.price), true);
});

test("a signed copy: the appraisers are told so, and BookFinder is not asked", async () => {
  const repo = new FakeRepo();
  repo.add("s", { title: "Giving", isbn13: "9781944183059", signed: true });
  const batches: string[][] = [];
  const prompts: string[] = [];
  const figures: Record<string, number> = { "terra61-medium": 75, "sol61-low": 80, "sol62-high": 70 };
  const appraiser: Appraiser = {
    async appraise(entry: Entry, tier: PolicyTier): Promise<Appraisal> {
      prompts.push(buildAppraisalPrompt(describeBook(entry)));
      return { estimate: figures[tier.name] ?? null, confidencePercent: 70, reasoning: "", sources: [], cost: tier.cost, seconds: 1, searches: 1 };
    }
  };
  // BookFinder would return an ordinary copy at $3.85, as it did for this book in the benchmark.
  await runPricingPass(deps(repo, appraiser, fakeBookfinder({ s: { status: "priced", delivered: 3.85 } }, batches)));

  assert.equal(prompts.length, 3);
  for (const prompt of prompts) assert.match(prompt, /\nISBN: 9781944183059\nNotes: Signed copy\n\nSearch AbeBooks/);
  assert.deepEqual(batches, [], "BookFinder must not be run for a signed copy");
  const state = readCascade(repo.entries.get("s")!.sourceSummary)!;
  const bookfinder = state.steps.find((step) => step.tier === "bookfinder")!;
  assert.equal(bookfinder.skipped, true);
  assert.equal(bookfinder.value, null);
  assert.equal(bookfinder.cost, null);
  assert.equal(state.status, "done");
  assert.equal(state.verdict!.kind, "set_aside");
  assert.equal(state.verdict!.mismatch, null);
  // The same book unsigned is described without the note.
  assert.doesNotMatch(buildAppraisalPrompt(describeBook({ ...repo.entries.get("s")!, signed: false })), /Notes:/);
});

test("a book corrected while it is being priced is priced again from the start", async () => {
  const repo = new FakeRepo();
  repo.add("c", { title: "Giving", isbn13: "9781944183059" });
  const calls: string[] = [];
  const appraiser: Appraiser = {
    async appraise(entry: Entry, tier: PolicyTier): Promise<Appraisal> {
      calls.push(`${tier.name}:${entry.signed ? "signed" : "plain"}`);
      if (calls.length === 1) {
        // While Terra is being asked about a plain copy, the volunteer marks it signed.
        const current = repo.entries.get("c")!;
        repo.entries.set("c", { ...current, signed: true, version: current.version + 1 });
      }
      return { estimate: entry.signed ? 75 : 8, confidencePercent: 70, reasoning: "", sources: [], cost: tier.cost, seconds: 1, searches: 1 };
    }
  };
  await runPricingPass(deps(repo, appraiser, fakeBookfinder({})));

  // Terra and Sol 6.1 are asked together; both answers about the plain copy are dropped.
  assert.deepEqual(calls.slice(0, 4), ["terra61-medium:plain", "sol61-low:plain", "terra61-medium:signed", "sol61-low:signed"]);
  const state = readCascade(repo.entries.get("c")!.sourceSummary)!;
  // The answer about the plain copy ($8) was dropped, not mixed in.
  assert.ok(state.steps.every((step) => step.value !== 8));
  assert.equal(state.steps[0]!.value, 75);
  assert.equal(state.status, "done");
  assert.equal(state.verdict!.kind, "set_aside");
  assert.equal(repo.entries.get("c")!.signed, true);
});

test("books that need BookFinder go to it together, in one run", async () => {
  const repo = new FakeRepo();
  for (const id of ["a", "b", "c"]) repo.add(id, { title: `Valuable ${id}`, isbn13: "9781944183059" });
  const figures = { "terra61-medium": 120, "sol61-low": 90, "sol62-high": 100 };
  const batches: string[][] = [];
  await runPricingPass(deps(
    repo,
    fakeAppraiser({ a: figures, b: figures, c: figures }),
    fakeBookfinder({ a: { status: "priced", delivered: 62 }, b: { status: "no_good_copy" }, c: { status: "not_found" } }, batches)
  ));
  assert.equal(batches.length, 1);
  assert.deepEqual([...batches[0]!].sort(), ["a", "b", "c"]);
  for (const id of ["a", "b", "c"]) assert.equal(readCascade(repo.entries.get(id)!.sourceSummary)!.status, "done");
  assert.equal(readCascade(repo.entries.get("b")!.sourceSummary)!.steps.at(-1)!.value, null);
});

test("without a BookFinder key the policy carries on as if it had found nothing", async () => {
  const repo = new FakeRepo();
  repo.add("v", { title: "Valuable", isbn13: "9781944183059" });
  await runPricingPass(deps(repo, fakeAppraiser({ v: { "terra61-medium": 120, "sol61-low": 90, "sol62-high": 100 } }), null));
  const state = readCascade(repo.entries.get("v")!.sourceSummary)!;
  assert.equal(state.status, "done");
  const bookfinder = state.steps.find((step) => step.tier === "bookfinder")!;
  assert.equal(bookfinder.value, null);
  assert.equal(bookfinder.note, "BookFinder is not configured");
  assert.ok(state.steps.some((step) => step.tier === "sol62-high" && step.value === 100), "the appraiser asked with it still is");
  assert.equal(state.verdict!.kind, "set_aside");
});

test("an outage is not an answer: the book backs off and is asked again later", async () => {
  const repo = new FakeRepo();
  repo.add("x", { title: "Flaky", publicationYear: 1984 });
  let clock = new Date(NOW).getTime();
  const at = (appraiser: Appraiser): PricerDeps => ({ ...deps(repo, appraiser, null), now: () => new Date(clock) });
  const calls: string[] = [];
  const down = fakeAppraiser({ x: { "terra61-medium": new Error("HTTP 503") } }, calls);

  const first = await runPricingPass(at(down));
  assert.equal(first.failures, 1);
  assert.equal(first.finished, 0);
  assert.equal(repo.entries.get("x")!.priceCheckedAt, null);
  // Sol 6.1, asked alongside, answered and is kept; the failed call is not an answer.
  assert.deepEqual(readCascade(repo.entries.get("x")!.sourceSummary)!.steps.map((s) => s.tier), ["sol61-low"]);

  // Ten seconds later the book is still backing off: nothing is asked.
  clock += 10_000;
  assert.equal((await runPricingPass(at(down))).books, 0);
  assert.equal(calls.length, 2);

  // After the back-off the provider has recovered, and the book is priced normally.
  clock += retryDelayMs(1);
  await runPricingPass(at(fakeAppraiser({ x: { "terra61-medium": 3 } }, calls)));
  const state = readCascade(repo.entries.get("x")!.sourceSummary)!;
  assert.equal(state.status, "done");
  assert.equal(state.segment, "modern");
  assert.equal(state.steps.find((s) => s.tier === "terra61-medium")!.value, 3);
});

test("a source that keeps failing is given up on, and the others still price the book", async () => {
  const repo = new FakeRepo();
  repo.add("y", { title: "Unlucky", publicationYear: 1984 });
  let clock = new Date(NOW).getTime();
  const broken = fakeAppraiser({ y: { "terra61-medium": new Error("HTTP 503"), "sol61-low": 6 } });
  for (let i = 1; i <= MAX_FAILURES; i += 1) {
    await runPricingPass({ ...deps(repo, broken, null), now: () => new Date(clock) });
    clock += retryDelayMs(i) + 1;
  }
  const state = readCascade(repo.entries.get("y")!.sourceSummary)!;
  assert.equal(state.steps.find((s) => s.tier === "terra61-medium")!.value, null);
  assert.equal(state.steps.find((s) => s.tier === "sol61-low")!.value, 6);
  assert.equal(state.status, "done");
  assert.ok(repo.entries.get("y")!.price !== null);
});

test("a book no source could value gets no price: it is left for a person", async () => {
  const repo = new FakeRepo();
  repo.add("z", { title: "Unreachable", publicationYear: 1911 });
  let clock = new Date(NOW).getTime();
  const dead = fakeAppraiser({ z: { "terra61-medium": new Error("down"), "sol61-low": new Error("down"), "sol62-high": new Error("down") } });
  for (let i = 0; i < 40 && repo.entries.get("z")!.priceCheckedAt === null; i += 1) {
    await runPricingPass({ ...deps(repo, dead, null), now: () => new Date(clock) });
    clock += retryDelayMs(MAX_FAILURES) + 1;
  }
  const entry = repo.entries.get("z")!;
  const state = readCascade(entry.sourceSummary)!;
  assert.equal(state.status, "unpriced");
  assert.equal(state.verdict, null);
  assert.equal(entry.price, null);
  assert.equal(entry.priceSource, "second_look:unpriced");
  assert.ok(entry.priceCheckedAt !== null);
  // The same holds when the appraisers answer without a figure.
  const repo2 = new FakeRepo();
  repo2.add("w", { title: "Unknown to everyone", publicationYear: 1984 });
  await runPricingPass(deps(repo2, fakeAppraiser({ w: {} }), null));
  assert.equal(readCascade(repo2.entries.get("w")!.sourceSummary)!.status, "unpriced");
  assert.equal(repo2.entries.get("w")!.price, null);
});

test("a book is not priced before it is identified", async () => {
  const repo = new FakeRepo();
  const review = repo.add("review", { title: "Unsure", reviewRequired: true });
  const extracting = repo.add("extracting", { title: null, status: "extracting" });
  const enriching = repo.add("enriching", { title: "Half read" }, false);
  assert.equal(needsPricing(review, repo.jobs.get("review")!), false);
  assert.equal(needsPricing(extracting, repo.jobs.get("extracting")!), false);
  assert.equal(needsPricing(enriching, repo.jobs.get("enriching")!), false);
  const calls: string[] = [];
  const pass = await runPricingPass(deps(repo, fakeAppraiser({}, calls), null));
  assert.equal(pass.books, 0);
  assert.equal(calls.length, 0);
});

test("the segment comes from the catalogued fields: ISBN, then year", async () => {
  const repo = new FakeRepo();
  repo.add("old", { title: "Λεξικόν Λατινοελληνικόν", publicationYear: 1854 });
  repo.add("isbn10", { title: "Chinese calligraphy", isbn10: "0-8348-1526-5", publicationYear: 1930 });
  await runPricingPass(deps(repo, fakeAppraiser({ old: { "terra61-medium": 3 }, isbn10: { "terra61-medium": 3 } }), null));
  assert.equal(readCascade(repo.entries.get("old")!.sourceSummary)!.segment, "old");
  assert.equal(readCascade(repo.entries.get("isbn10")!.sourceSummary)!.segment, "isbn");
});

test("the sources are asked in the benchmark's words", () => {
  const entry: Entry = { ...createEntryFromBundle("b", "e", NOW, "fopal"), title: "The Rise of Civilization in East Asia", subtitle: "The Archaeology of China, Korea and Japan", authorDisplay: "Gina L. Barnes", publicationYear: 1999, isbn13: "978-0-500-27974-8", lccn: "93-60205" };
  const book = describeBook(entry);
  assert.equal(book.isbn, "9780500279748");
  assert.equal(book.title, "The Rise of Civilization in East Asia: The Archaeology of China, Korea and Japan");
  const prompt = buildAppraisalPrompt(book);
  assert.match(prompt, /^You are an expert book appraiser with access to web search\./);
  assert.match(prompt, /Year: 1999\nAuthor: Gina L\. Barnes\nTitle: The Rise of Civilization in East Asia: The Archaeology of China, Korea and Japan\nISBN: 9780500279748\nLCCN: 93-60205\n/);
  assert.equal(bookfinderUrl(book), "https://www.bookfinder.com/isbn/9780500279748/");
  // The publisher, when the book has one, is the one line the benchmark did not have: after the title.
  assert.doesNotMatch(prompt, /Publisher:/);
  const published: Entry = { ...entry, publisher: "  Thames and\n Hudson " };
  assert.match(buildAppraisalPrompt(describeBook(published)), /\nTitle: The Rise of Civilization in East Asia: The Archaeology of China, Korea and Japan\nPublisher: Thames and Hudson\nISBN: 9780500279748\n/);
  // BookFinder is not told the publisher.
  assert.equal(buildBookfinderTask([describeBook(published)]), buildBookfinderTask([book]));
  // A book with no publisher is described as it was before the line existed; one with a publisher is a different description.
  assert.equal(toldAbout(entry), JSON.stringify([book.title, "Gina L. Barnes", 1999, "9780500279748", "93-60205", false]));
  assert.notEqual(toldAbout(published), toldAbout(entry));
  assert.notEqual(toldAbout({ ...published, publisher: "Thames & Hudson" }), toldAbout(published));
  const old = describeBook({ ...entry, isbn13: null, title: "Rembrandt", subtitle: null, authorDisplay: "Émile Verhaeren", publicationYear: 1912 });
  assert.match(bookfinderUrl(old), /^https:\/\/www\.bookfinder\.com\/search\/\?author=.*publicationMinYear=1912&publicationMaxYear=1912$/);
  assert.match(buildBookfinderTask([old]), /GOODSHIP: the lowest price PLUS SHIPPING among copies in Good or better condition/);
});

test("BookFinder's answer lines are read into three figures", () => {
  const parsed = parseBookfinderOutput(
    ["1. $6.94 | $4.50 | $8.49", "**2. $16.06 | $105.00 | $105.00**", "RESULT 3. $4.40 | NONE | NONE", "4. NOT FOUND", "5. BLOCKED"].join("\n"),
    6
  );
  assert.deepEqual(parsed[0], { status: "priced", cheapest: 6.94, item: 4.5, delivered: 8.49, line: "1. $6.94 | $4.50 | $8.49" });
  assert.equal(parsed[1]!.delivered, 105);
  assert.equal(parsed[2]!.status, "no_good_copy");
  assert.equal(parsed[3]!.status, "not_found");
  assert.equal(parsed[4]!.status, "blocked");
  assert.equal(parsed[5], null);
});

test("a book photographed while another waits on BookFinder is priced without waiting behind it", async () => {
  const repo = new FakeRepo();
  repo.add("slow", { title: "Valuable", isbn13: "9781944183059" });
  let release: () => void = () => undefined;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  const bookfinder: Bookfinder = {
    async probe() { return { ok: true as const }; },
    async lookupBatch(entries: Entry[]) {
      await gate; // BookFinder is still running
      return new Map(entries.map((e) => [e.id, { status: "not_found" as const, delivered: null, item: null, cheapest: null, cost: 0.07, seconds: 300, line: null, error: null }]));
    }
  };
  const calls: string[] = [];
  const appraiser = fakeAppraiser({ slow: { "terra61-medium": 120, "sol61-low": 90, "sol62-high": 100 }, quick: { "terra61-medium": 3 } }, calls);
  const inFlight = new Set<string>();
  const first = runPricingPass(deps(repo, appraiser, bookfinder), inFlight);
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(readCascade(repo.entries.get("slow")!.sourceSummary)!.status, "waiting");
  // Sol 6.2 high, in the same step as BookFinder, was asked while BookFinder runs, and its answer is kept.
  assert.ok(calls.includes("slow:sol62-high"));
  assert.ok(readCascade(repo.entries.get("slow")!.sourceSummary)!.steps.some((s) => s.tier === "sol62-high" && s.value === 100));

  // A second book arrives; a second pass prices it while the first is still waiting.
  repo.add("quick", { title: "Cheap", publicationYear: 1984 });
  const second = await runPricingPass(deps(repo, appraiser, bookfinder), inFlight);
  assert.equal(second.books, 1);
  assert.equal(readCascade(repo.entries.get("quick")!.sourceSummary)!.status, "done");
  assert.equal(readCascade(repo.entries.get("slow")!.sourceSummary)!.status, "waiting");

  release();
  await first;
  assert.equal(readCascade(repo.entries.get("slow")!.sourceSummary)!.status, "done");
});
