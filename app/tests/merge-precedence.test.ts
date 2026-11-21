import test from "node:test";
import assert from "node:assert/strict";
import { createEntryFromBundle, mergeEntry } from "../packages/shared/src/domain/merge.ts";

// Merge precedence: manual > printed_page > identifier_enrichment > heuristic > none

test("manual override cannot be overwritten by printed_page source", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const manual = mergeEntry(
    entry,
    { title: "Correct Title", manualLocks: ["title"] },
    { source: "manual", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  const attempted = mergeEntry(
    manual,
    { title: "Overwritten Title" },
    { source: "printed_page", nowIso: "2025-01-01T00:02:00.000Z" }
  ).entry;

  assert.equal(attempted.title, "Correct Title");
  assert.equal(attempted.manualLocks.includes("title"), true);
});

test("printed_page source beats heuristic source", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const heuristic = mergeEntry(
    entry,
    { publisher: "Guessed Publisher" },
    { source: "heuristic", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  const printed = mergeEntry(
    heuristic,
    { publisher: "Real Publisher" },
    { source: "printed_page", nowIso: "2025-01-01T00:02:00.000Z" }
  ).entry;

  assert.equal(printed.publisher, "Real Publisher");
});

test("heuristic source cannot overwrite printed_page field", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const printed = mergeEntry(
    entry,
    { isbn13: "9780198501909" },
    { source: "printed_page", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  const heuristic = mergeEntry(
    printed,
    { isbn13: "9781111111111" },
    { source: "heuristic", nowIso: "2025-01-01T00:02:00.000Z" }
  ).entry;

  assert.equal(heuristic.isbn13, "9780198501909");
});

test("identifier_enrichment can fill null fields but not overwrite printed_page", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const printed = mergeEntry(
    entry,
    { title: "Known Title" },
    { source: "printed_page", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  const enriched = mergeEntry(
    printed,
    { title: "External Title", oclc: "12345678" },
    { source: "identifier_enrichment", nowIso: "2025-01-01T00:02:00.000Z" }
  ).entry;

  assert.equal(enriched.title, "Known Title"); // not overwritten
  assert.equal(enriched.oclc, "12345678"); // was null, now filled
});

test("stale inputVersion causes merge to be discarded for non-manual sources", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const v2 = mergeEntry(
    entry,
    { title: "Updated" },
    { source: "manual", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  assert.equal(v2.version, 2);

  const staleResult = mergeEntry(
    v2,
    { publisher: "Stale Publisher" },
    { source: "printed_page", nowIso: "2025-01-01T00:02:00.000Z", inputVersion: 1 }
  );

  assert.equal(staleResult.stale, true);
  assert.equal(staleResult.entry.publisher, null);
});

test("manual source ignores stale inputVersion check", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const v2 = mergeEntry(
    entry,
    { title: "First" },
    { source: "manual", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  const manualResult = mergeEntry(
    v2,
    { title: "Manual Override" },
    { source: "manual", nowIso: "2025-01-01T00:02:00.000Z", inputVersion: 1 }
  );

  assert.equal(manualResult.stale, false);
  assert.equal(manualResult.entry.title, "Manual Override");
});

test("re-submitting existing manual locks without field changes does not bump version", () => {
  const entry = createEntryFromBundle("b1", "e1", "2025-01-01T00:00:00.000Z");
  const locked = mergeEntry(
    entry,
    { publisher: "Insel-Verlag", manualLocks: ["publisher"] },
    { source: "manual", nowIso: "2025-01-01T00:01:00.000Z" }
  ).entry;

  const repeated = mergeEntry(
    locked,
    { manualLocks: ["publisher"] },
    { source: "manual", nowIso: "2025-01-01T00:02:00.000Z" }
  );

  assert.equal(repeated.entry.version, locked.version);
  assert.deepEqual(repeated.entry.manualLocks, ["publisher"]);
});
