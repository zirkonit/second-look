import assert from "node:assert/strict";
import test from "node:test";
import { entriesToCsv } from "../apps/api/src/export.ts";
import { createEntryFromBundle } from "../packages/shared/src/domain/merge.ts";
import type { CascadeState } from "../packages/policy/src/state.ts";

test("the export has one row per book, with the verdict and what each source said", () => {
  const priced = createEntryFromBundle("b1", "e1", "2026-11-20T10:00:00.000Z");
  priced.title = "Rembrandt";
  priced.authorDisplay = "Verhaeren, Émile";
  priced.publicationYear = 1912;
  const cascade: CascadeState = {
    policy: "p", segment: "old", book: "", startedAt: priced.createdAt, status: "done", pending: null, failures: {},
    steps: [
      { tier: "terra61-medium", value: 25, cost: 0.05, seconds: 20, note: null, sources: [], at: priced.createdAt },
      { tier: "sol61-low", value: 20, cost: 0.06, seconds: 20, note: null, sources: [], at: priced.createdAt },
      { tier: "bookfinder", value: null, cost: 0.07, seconds: 300, note: null, sources: [], at: priced.createdAt }
    ],
    verdict: { kind: "shelf", price: 8, value: 16.4, low: 13, high: 20.5, pSetAside: 0.01, mismatch: null, apiCost: 0.18, finishedAt: priced.createdAt }
  };
  priced.sourceSummary = { cascade };
  const waiting = createEntryFromBundle("b2", "e2", "2026-11-20T09:00:00.000Z");
  waiting.title = "Unread, \"quoted\"";
  waiting.reviewRequired = true;

  const lines = entriesToCsv([priced, waiting]).trimEnd().split("\n");
  assert.equal(lines.length, 3);
  assert.match(lines[0]!, /^added,title,author,year,publisher,isbn,lccn,signed,segment,verdict,price,value/);
  // Oldest first; quotes and commas are escaped.
  assert.match(lines[1]!, /^2026-11-20,"Unread, ""quoted""",,,,,,,,needs review,/);
  assert.equal(lines[2], '2026-11-20,Rembrandt,"Verhaeren, Émile",1912,,,,,old,shelf,8,16.4,13,20.5,25,20,,nothing,0.18,e1');
});

test("the export says which copies are signed, and that BookFinder was not asked about them", () => {
  const entry = createEntryFromBundle("b1", "e1", "2026-11-20T10:00:00.000Z");
  entry.title = "Giving";
  entry.signed = true;
  const cascade: CascadeState = {
    policy: "p", segment: "isbn", book: "", startedAt: entry.createdAt, status: "done", pending: null, failures: {},
    steps: [
      { tier: "terra61-medium", value: 75, cost: 0.05, seconds: 20, note: null, sources: [], at: entry.createdAt },
      { tier: "bookfinder", value: null, cost: null, seconds: null, note: "Not asked", sources: [], skipped: true, at: entry.createdAt }
    ],
    verdict: { kind: "set_aside", price: 61, value: 61.2, low: 50, high: 75, pSetAside: 0.99, mismatch: null, apiCost: 0.05, finishedAt: entry.createdAt }
  };
  entry.sourceSummary = { cascade };
  const row = entriesToCsv([entry]).trimEnd().split("\n")[1]!;
  assert.equal(row, "2026-11-20,Giving,,,,,,yes,isbn,set aside,61,61.2,50,75,75,,,not asked,0.05,e1");
});

test("pricing a book again clears the price and what the sources said, and nothing else", async () => {
  const { repriceEntryCore } = await import("../apps/api/src/core.ts");
  const { MemoryApiRepository } = await import("../apps/api/src/memory-repo.ts");
  const repository = new MemoryApiRepository();
  const entry = createEntryFromBundle("b1", "e1", "2026-11-20T10:00:00.000Z");
  entry.title = "Rembrandt";
  entry.price = 8;
  entry.priceSource = "second_look:shelf";
  entry.priceCheckedAt = "2026-11-20T10:05:00.000Z";
  entry.fieldSources = { title: "printed_page", price: "heuristic" };
  entry.sourceSummary = { extraction: { title: "Rembrandt" }, cascade: { segment: "old", steps: [] } };
  await repository.saveEntry(entry);

  const saved = await repriceEntryCore(repository, "e1", "2026-11-20T11:00:00.000Z");
  assert.equal(saved.price, null);
  assert.equal(saved.priceSource, null);
  assert.equal(saved.priceCheckedAt, null);
  assert.equal(saved.title, "Rembrandt");
  assert.deepEqual(saved.fieldSources, { title: "printed_page" });
  assert.deepEqual(Object.keys(saved.sourceSummary), ["extraction"]);
  assert.equal(saved.version, entry.version + 1);
});
