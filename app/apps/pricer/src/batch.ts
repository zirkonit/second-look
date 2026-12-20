/**
 * Price books that arrive as catalogue fields and not as photographs: a
 * benchmark draw, a spreadsheet, one book typed on a command line.
 *
 * Nothing here decides anything. A listed book is put into the store as if
 * its pages had already been read, and the same cascade that serves the app
 * (cascade.ts) prices it with the same policy file, prompts and sources. The
 * store keeps every answer as it arrives, so a run that is stopped picks up
 * where it left off.
 *
 * `scripts/price-books.ts` is the command line for this module.
 */
import { createEntryFromBundle } from "../../../packages/shared/src/domain/merge.ts";
import type { Entry, JobRun } from "../../../packages/shared/src/domain/types.ts";
import { readCascade } from "../../../packages/policy/src/state.ts";
import { runPricingPass, type PricerDeps, type PricerRepository } from "./cascade.ts";
import { bookfinderUrl } from "./sources/bookfinder.ts";
import { describeBook, type Bookfinder, type BookfinderLookup } from "./sources/types.ts";

/** One book of a list: everything a source may be told about it, and nothing else. */
export interface ListedBook {
  id: string;
  title: string;
  author: string;
  year: number | null;
  publisher: string | null;
  /** Digits (and X), 10 or 13 of them, or null. */
  isbn: string | null;
  lccn: string | null;
  signed: boolean;
}

/** The store, as far as a list run needs it. `SqliteStore` is one; tests use it on a scratch directory. */
export interface ListStore extends PricerRepository {
  updateJobState(jobId: string, state: JobRun["state"], lastError: string | null, nowIso: string): Promise<JobRun>;
}

export function parseCsv(text: string): Array<Record<string, string>> {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const source = text.replace(/^﻿/, "");
  for (let i = 0; i < source.length; i += 1) {
    const c = source[i]!;
    if (quoted) {
      if (c === '"' && source[i + 1] === '"') { field += '"'; i += 1; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && source[i + 1] === "\n") i += 1;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((f) => f.trim() !== ""));
  if (!head) return [];
  const names = head.map((h) => h.trim().toLowerCase());
  return body.map((r) => Object.fromEntries(names.map((h, j) => [h, (r[j] ?? "").trim()])));
}

/**
 * The books of a CSV. Only these columns are read: `book_id` (or `id`),
 * `title`, `author`, `year`, `isbn`, `lccn`, `signed`. Every other column is
 * dropped here, so a reference price, a band or a weight that sits in the
 * same file can never reach a prompt.
 */
export function readBooks(text: string): ListedBook[] {
  const seen = new Set<string>();
  return parseCsv(text).map((row, index) => {
    const id = row["book_id"] || row["id"] || `row-${index + 2}`;
    if (seen.has(id)) throw new Error(`book id '${id}' appears twice in the list`);
    seen.add(id);
    if (!row["title"]) throw new Error(`book '${id}' has no title`);
    if ((row["isbn_note"] ?? "").endsWith("fails")) row["isbn"] = ""; // the benchmark's mark for a bad check digit
    const isbn = (row["isbn"] ?? "").replace(/[^0-9Xx]/g, "").toUpperCase();
    return {
      id,
      title: row["title"],
      author: row["author"] ?? "",
      year: /^\d{4}$/.test(row["year"] ?? "") ? Number(row["year"]) : null,
      publisher: (row["publisher"] ?? "").trim() || null,
      isbn: isbn.length === 10 || isbn.length === 13 ? isbn : null,
      lccn: row["lccn"] || null,
      signed: /^(true|yes|y|1|signed)$/i.test(row["signed"] ?? "")
    };
  });
}

/** A listed book as an entry whose pages have been read and looked up: ready for the pricer. */
export function entryFor(book: ListedBook, nowIso: string): Entry {
  return {
    ...createEntryFromBundle(`list-${book.id}`, book.id, nowIso),
    status: "enriching",
    title: book.title,
    authors: book.author ? [book.author] : [],
    authorDisplay: book.author || null,
    publicationYear: book.year,
    publisher: book.publisher,
    isbn13: book.isbn?.length === 13 ? book.isbn : null,
    isbn10: book.isbn?.length === 10 ? book.isbn : null,
    lccn: book.lccn,
    signed: book.signed
  };
}

/** Put the books that are not yet in the store into it, marked as identified. Returns how many were new. */
export async function addBooks(store: ListStore, books: ListedBook[], nowIso: string): Promise<number> {
  let added = 0;
  for (const book of books) {
    if (await store.getEntry(book.id)) continue;
    const entry = await store.saveEntry(entryFor(book, nowIso));
    // The pricer waits for the catalogue lookup to finish: a listed book has nothing to look up.
    await store.enqueueJob(entry.id, "identifier_enrich", entry.version, "book-list");
    for (const job of await store.listJobRuns(entry.id)) {
      if (job.jobType === "identifier_enrich") await store.updateJobState(job.id, "done", null, nowIso);
    }
    added += 1;
  }
  return added;
}

export interface BookResult {
  book_id: string;
  title: string | null;
  author: string | null;
  year: number | null;
  isbn: string | null;
  lccn: string | null;
  signed: boolean;
  segment: string | null;
  /** "shelf": pencil in `price`. "set_aside": worth $30 or more. "unpriced": no source returned a figure. */
  verdict: "shelf" | "set_aside" | "unpriced" | "pending";
  price: number | null;
  value: number | null;
  value_low: number | null;
  value_high: number | null;
  p_set_aside: number | null;
  /** Probability that BookFinder's listing is a different book; null if it returned none. */
  bookfinder_mismatch: number | null;
  api_cost: number;
  /** From the first call to the verdict. */
  seconds: number | null;
  asked: Array<{ source: string; value: number | null; cost: number | null; seconds: number | null; skipped: boolean; note: string | null }>;
  /** Calls that failed for infrastructure reasons, per source. Four means the source was given up on. */
  failures: Record<string, number>;
  policy: string | null;
  finished_at: string | null;
}

export function resultOf(entry: Entry): BookResult {
  const state = readCascade(entry.sourceSummary);
  const verdict = state?.verdict ?? null;
  const book = describeBook(entry);
  const settled = entry.priceCheckedAt !== null;
  return {
    book_id: entry.id,
    title: entry.title,
    author: book.author || null,
    year: book.year,
    isbn: book.isbn,
    lccn: book.lccn,
    signed: book.signed,
    segment: state?.segment ?? null,
    verdict: verdict ? verdict.kind : settled && state?.status === "unpriced" ? "unpriced" : "pending",
    price: verdict?.price ?? null,
    value: verdict ? Math.round(verdict.value * 100) / 100 : null,
    value_low: verdict ? Math.round(verdict.low * 100) / 100 : null,
    value_high: verdict ? Math.round(verdict.high * 100) / 100 : null,
    p_set_aside: verdict?.pSetAside ?? null,
    bookfinder_mismatch: verdict?.mismatch ?? null,
    api_cost: Math.round((state?.steps ?? []).reduce((sum, step) => sum + (step.cost ?? 0), 0) * 10000) / 10000,
    seconds: verdict && state ? Math.round((Date.parse(verdict.finishedAt) - Date.parse(state.startedAt)) / 1000) : null,
    asked: (state?.steps ?? []).map((step) => ({
      source: step.tier, value: step.value, cost: step.cost, seconds: step.seconds,
      skipped: step.skipped === true, note: step.note
    })),
    failures: state?.failures ?? {},
    policy: state?.policy ?? null,
    finished_at: verdict?.finishedAt ?? (settled ? entry.priceCheckedAt : null)
  };
}

export interface ListRunOptions {
  /** Books started together. Money already spent is checked against the budget between chunks. */
  chunk?: number;
  /** Stop starting new books once this many API dollars have been spent on the list. */
  budget?: number | null;
  /** Called after every pricing pass with the results so far, settled or not. */
  onProgress?: (results: BookResult[]) => void | Promise<void>;
  log?: (line: string) => void;
  sleep?: (ms: number) => Promise<void>;
}

export interface ListRunSummary {
  books: number;
  settled: number;
  spent: number;
  stoppedForBudget: boolean;
}

/**
 * Run the policy on every listed book: in chunks, each chunk until all of its
 * books have a verdict (or none can be had), waiting out failed calls as the
 * app's pricer does.
 */
export async function priceBooks(
  store: ListStore,
  deps: Omit<PricerDeps, "repository">,
  books: ListedBook[],
  options: ListRunOptions = {}
): Promise<ListRunSummary> {
  const chunkSize = Math.max(1, options.chunk ?? 30);
  const log = options.log ?? ((line: string) => console.log(line));
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((done) => setTimeout(done, ms)));
  const now = deps.now ?? (() => new Date());
  const ids = new Set(books.map((book) => book.id));
  const pricer: PricerDeps = { ...deps, repository: store };

  async function results(): Promise<BookResult[]> {
    const byId = new Map((await store.listEntries()).filter((e) => ids.has(e.id)).map((e) => [e.id, e]));
    return books.flatMap((book) => (byId.has(book.id) ? [resultOf(byId.get(book.id)!)] : []));
  }
  const spent = (rs: BookResult[]) => rs.reduce((sum, r) => sum + r.api_cost, 0);

  let stoppedForBudget = false;
  for (let start = 0; start < books.length; start += chunkSize) {
    const soFar = await results();
    if (options.budget != null && spent(soFar) >= options.budget) {
      stoppedForBudget = true;
      log(`[list] budget of $${options.budget} reached at $${spent(soFar).toFixed(2)}: not starting more books`);
      break;
    }
    const chunk = books.slice(start, start + chunkSize);
    await addBooks(store, chunk, now().toISOString());
    for (;;) {
      const pass = await runPricingPass(pricer);
      const rs = await results();
      await options.onProgress?.(rs);
      const open = (await Promise.all(chunk.map((book) => store.getEntry(book.id))))
        .filter((entry): entry is Entry => entry !== null && entry.priceCheckedAt === null);
      if (open.length === 0) break;
      if (pass.books === 0) {
        // Every open book is waiting out a failed call. Sleep until the first of them may be tried again.
        const waits = open.map((entry) => Date.parse(readCascade(entry.sourceSummary)?.retryAfter ?? "") - now().getTime());
        const wait = Math.max(1000, Math.min(...waits.filter((ms) => Number.isFinite(ms)), 5 * 60_000));
        log(`[list] ${open.length} book(s) waiting after a failed call; trying again in ${Math.ceil(wait / 1000)} s`);
        await sleep(wait);
      }
    }
    const done = await results();
    log(
      `[list] ${Math.min(start + chunkSize, books.length)} of ${books.length} books started, ` +
        `${done.filter((r) => r.verdict !== "pending").length} settled, $${spent(done).toFixed(2)} spent`
    );
  }
  const final = await results();
  await options.onProgress?.(final);
  return {
    books: books.length,
    settled: final.filter((r) => r.verdict !== "pending").length,
    spent: spent(final),
    stoppedForBudget
  };
}

export interface BookfinderResult {
  book_id: string;
  title: string;
  /** The page the agent was sent to. */
  url: string;
  status: BookfinderLookup["status"];
  /** Cheapest Good-or-better copy delivered to the US: the figure the policy uses. */
  delivered: number | null;
  /** Lowest Good-or-better listing price without shipping. */
  item: number | null;
  /** Cheapest used copy in any condition, delivered. */
  cheapest: number | null;
  cost: number;
  seconds: number;
  line: string | null;
  error: string | null;
  attempts: number;
  at: string;
}

/**
 * Look every listed book up on BookFinder, outside the policy: five books to
 * a browser-agent run, two runs at a time, as the benchmark ran it. A book
 * whose run failed (cut short, blocked) is tried again in a later round, up
 * to `attempts` times; "not found" and "no good copy" are answers and are not
 * retried.
 */
export async function lookupBooks(
  bookfinder: Bookfinder,
  books: ListedBook[],
  options: {
    batch?: number;
    parallel?: number;
    attempts?: number;
    onResult?: (result: BookfinderResult) => void | Promise<void>;
    now?: () => Date;
  } = {}
): Promise<BookfinderResult[]> {
  const batchSize = Math.max(1, options.batch ?? 5);
  const parallel = Math.max(1, options.parallel ?? 2);
  const maxAttempts = Math.max(1, options.attempts ?? 2);
  const now = options.now ?? (() => new Date());
  const final = new Map<string, BookfinderResult>();
  let open = books;
  for (let attempt = 1; attempt <= maxAttempts && open.length > 0; attempt += 1) {
    const batches: ListedBook[][] = [];
    for (let i = 0; i < open.length; i += batchSize) batches.push(open.slice(i, i + batchSize));
    const failed: ListedBook[] = [];
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(parallel, batches.length) }, async () => {
      while (next < batches.length) {
        const batch = batches[next]!;
        next += 1;
        const entries = batch.map((book) => entryFor(book, now().toISOString()));
        const answers = await bookfinder.lookupBatch(entries);
        for (const [i, book] of batch.entries()) {
          const a = answers.get(book.id);
          const result: BookfinderResult = {
            book_id: book.id,
            title: book.title,
            url: bookfinderUrl(describeBook(entries[i]!)),
            status: a?.status ?? "failed",
            delivered: a?.delivered ?? null,
            item: a?.item ?? null,
            cheapest: a?.cheapest ?? null,
            cost: Math.round((a?.cost ?? 0) * 10000) / 10000,
            seconds: Math.round(a?.seconds ?? 0),
            line: a?.line ?? null,
            error: a?.error ?? (a ? null : "no result for this book"),
            attempts: attempt,
            at: now().toISOString()
          };
          final.set(book.id, result);
          if (result.status === "failed" && attempt < maxAttempts) failed.push(book);
          else await options.onResult?.(result);
        }
      }
    }));
    open = failed;
  }
  return books.flatMap((book) => (final.has(book.id) ? [final.get(book.id)!] : []));
}
