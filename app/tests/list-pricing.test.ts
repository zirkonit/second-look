import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SqliteStore } from "../packages/db/src/sqlite-store.ts";
import type { Entry } from "../packages/shared/src/domain/types.ts";
import { loadPolicy, type PolicyTier } from "../packages/policy/src/policy.ts";
import { addBooks, lookupBooks, priceBooks, readBooks, type BookfinderResult } from "../apps/pricer/src/batch.ts";
import { buildAppraisalPrompt } from "../apps/pricer/src/sources/appraiser.ts";
import { describeBook, type Appraisal, type Appraiser, type Bookfinder, type BookfinderLookup } from "../apps/pricer/src/sources/types.ts";

const policy = loadPolicy();

const LIST = [
  "book_id,row,band,weight,price,title,author,year,isbn,isbn_note,lccn,signed",
  'b1,18,isbn $0–5,6.2,4.39,"Naked Lunch, a novel",William S. Burroughs,1992,978-0-8021-2207-0,,,FALSE',
  "b2,93,isbn $20–50,3.1,31.50,An Elementary Introduction to the Wolfram Language,Stephen Wolfram,2015,9781944183059,,,",
  "b3,95,isbn $50–100,1.4,61.20,Giving,Bill Clinton,2007,9780307266743,,,TRUE",
  "b4,400,pre-1950 $20–50,2.2,22.00,Rembrandt,Émile Verhaeren,1912,123456789,ISBN-9 fails,12-34567,no"
].join("\n");

function fakeAppraiser(table: Record<string, Record<string, number>>, calls: string[]): Appraiser {
  return {
    async appraise(entry: Entry, tier: PolicyTier): Promise<Appraisal> {
      calls.push(`${entry.id}:${tier.name}`);
      assert.doesNotMatch(buildAppraisalPrompt(describeBook(entry)), /4\.39|31\.50|61\.20|22\.00/, "a reference price reached a prompt");
      return { estimate: table[entry.id]?.[tier.name] ?? null, confidencePercent: 70, reasoning: "", sources: [], cost: tier.cost, seconds: 1, searches: 1 };
    }
  };
}

function fakeBookfinder(table: Record<string, Partial<BookfinderLookup>>, batches: string[][]): Bookfinder {
  return {
    async probe() { return { ok: true as const }; },
    async lookupBatch(entries: Entry[]) {
      batches.push(entries.map((e) => e.id));
      return new Map(entries.map((e) => [e.id, {
        status: "not_found", delivered: null, item: null, cheapest: null, cost: 0.07, seconds: 60, line: null, error: null, ...table[e.id]
      } as BookfinderLookup]));
    }
  };
}

test("a list is read for what a source may be told, and nothing else", () => {
  const books = readBooks(LIST);
  assert.deepEqual(books[0], { id: "b1", title: "Naked Lunch, a novel", author: "William S. Burroughs", year: 1992, publisher: null, isbn: "9780802122070", lccn: null, signed: false });
  assert.equal(books[2]!.signed, true);
  // An ISBN the benchmark marked as failing its check digit is no ISBN.
  assert.deepEqual(books[3], { id: "b4", title: "Rembrandt", author: "Émile Verhaeren", year: 1912, publisher: null, isbn: null, lccn: "12-34567", signed: false });
  assert.equal(JSON.stringify(books).includes("4.39"), false);
  assert.throws(() => readBooks("book_id,title\nx,A\nx,B"), /appears twice/);
  assert.throws(() => readBooks("book_id,author\nx,A"), /no title/);
  // Without ids, rows are named by their line.
  assert.deepEqual(readBooks("Title,Year\nA,1999\nB,").map((b) => [b.id, b.year]), [["row-2", 1999], ["row-3", null]]);
});

test("a list is priced by the app's own cascade, and a second run asks nothing again", async () => {
  const store = new SqliteStore(join(mkdtempSync(join(tmpdir(), "second-look-list-")), "second-look.sqlite"));
  const books = readBooks(LIST).slice(0, 3);
  const calls: string[] = [];
  const batches: string[][] = [];
  const appraiser = fakeAppraiser({
    b1: { "terra61-medium": 5, "sol61-low": 5 },
    b2: { "terra61-medium": 120, "sol61-low": 90, "sol62-high": 100 },
    b3: { "terra61-medium": 75, "sol61-low": 80, "sol62-high": 70 }
  }, calls);
  const bookfinder = fakeBookfinder({ b2: { status: "priced", delivered: 4.17, item: 1.35, cheapest: 4.17 } }, batches);
  let progress: Awaited<ReturnType<typeof readResults>> = [];
  function readResults(rs: import("../apps/pricer/src/batch.ts").BookResult[]) { return rs; }

  const summary = await priceBooks(store, { policy, appraiser, bookfinder, log: () => undefined }, books, {
    chunk: 2, log: () => undefined, onProgress: (rs) => { progress = readResults(rs); }
  });
  assert.deepEqual({ books: summary.books, settled: summary.settled, stopped: summary.stoppedForBudget }, { books: 3, settled: 3, stopped: false });

  const [cheap, valuable, signed] = progress;
  assert.equal(cheap!.verdict, "shelf");
  assert.equal(cheap!.price, 2);
  assert.deepEqual(cheap!.asked.map((a) => a.source), ["terra61-medium", "sol61-low"]);
  assert.equal(cheap!.segment, "isbn");
  assert.equal(valuable!.verdict, "set_aside");
  assert.deepEqual(valuable!.asked.map((a) => a.source), ["terra61-medium", "sol61-low", "sol62-high", "bookfinder"]);
  assert.ok(valuable!.bookfinder_mismatch! > 0.95);
  // The signed copy: BookFinder was due, and was not asked.
  assert.equal(signed!.verdict, "set_aside");
  assert.equal(signed!.asked.find((a) => a.source === "bookfinder")!.skipped, true);
  assert.deepEqual(batches, [["b2"]]);
  assert.ok(Math.abs(summary.spent - progress.reduce((sum, r) => sum + r.api_cost, 0)) < 1e-9);

  // Started again with the same list: everything is settled, so no source is called.
  const before = calls.length;
  const again = await priceBooks(store, { policy, appraiser, bookfinder, log: () => undefined }, books, { log: () => undefined });
  assert.equal(again.settled, 3);
  assert.equal(calls.length, before);
  assert.equal(batches.length, 1);
  // Adding a book already in the store adds nothing.
  assert.equal(await addBooks(store, books, new Date().toISOString()), 0);
});

test("a budget stops new books from being started, not books in progress", async () => {
  const store = new SqliteStore(join(mkdtempSync(join(tmpdir(), "second-look-list-")), "second-look.sqlite"));
  const books = readBooks("book_id,title,isbn\n" + ["a", "b", "c", "d"].map((id) => `${id},Book ${id},9780802122070`).join("\n"));
  const calls: string[] = [];
  const figures = { "terra61-medium": 5, "sol61-low": 5 };
  const appraiser = fakeAppraiser({ a: figures, b: figures, c: figures, d: figures }, calls);
  const summary = await priceBooks(store, { policy, appraiser, bookfinder: null, log: () => undefined }, books, {
    chunk: 2, budget: 0.15, log: () => undefined
  });
  // The first two books cost about 11 cents each: the budget is passed after the first chunk.
  assert.equal(summary.stoppedForBudget, true);
  assert.equal(summary.settled, 2);
  assert.deepEqual([...new Set(calls.map((c) => c.split(":")[0]))], ["a", "b"]);
});

test("BookFinder alone: five books to a run, a failed run is tried again, an answer is not", async () => {
  const books = readBooks("book_id,title,author,year,isbn\n" + Array.from({ length: 7 }, (_, i) =>
    `k${i + 1},Book ${i + 1},Author,${i === 6 ? 1912 : ""},${i === 6 ? "" : "9780802122070"}`).join("\n"));
  const batches: string[][] = [];
  let firstTry = true;
  const bookfinder: Bookfinder = {
    async probe() { return { ok: true as const }; },
    async lookupBatch(entries: Entry[]) {
      batches.push(entries.map((e) => e.id));
      const out = new Map<string, BookfinderLookup>();
      for (const e of entries) {
        const base = { item: null, cheapest: null, cost: 0.05, seconds: 40, line: null, error: null };
        if (e.id === "k2") out.set(e.id, { ...base, status: "not_found", delivered: null });
        else if (e.id === "k3" && firstTry) out.set(e.id, { ...base, status: "failed", delivered: null, error: "run timed out" });
        else out.set(e.id, { ...base, status: "priced", delivered: 8.49, item: 4.5, cheapest: 6.94 });
      }
      if (entries.some((e) => e.id === "k3")) firstTry = false;
      return out;
    }
  };
  const seen: BookfinderResult[] = [];
  const results = await lookupBooks(bookfinder, books, { parallel: 1, onResult: (r) => { seen.push(r); } });
  assert.deepEqual(batches, [["k1", "k2", "k3", "k4", "k5"], ["k6", "k7"], ["k3"]]);
  assert.equal(results.length, 7);
  assert.equal(seen.length, 7, "one line per book");
  const k3 = results.find((r) => r.book_id === "k3")!;
  assert.deepEqual([k3.status, k3.delivered, k3.attempts], ["priced", 8.49, 2]);
  assert.equal(results.find((r) => r.book_id === "k2")!.attempts, 1, "not found is an answer");
  assert.equal(results.find((r) => r.book_id === "k1")!.url, "https://www.bookfinder.com/isbn/9780802122070/");
  assert.match(results.find((r) => r.book_id === "k7")!.url, /^https:\/\/www\.bookfinder\.com\/search\/\?author=Author&title=Book\+7.*publicationMinYear=1912/);
});
