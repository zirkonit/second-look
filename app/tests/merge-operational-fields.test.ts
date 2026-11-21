import test from "node:test";
import assert from "node:assert/strict";
import { createEntryFromBundle, mergeEntry } from "../packages/shared/src/domain/merge.ts";

test("operational status fields can advance across async pipeline stages", () => {
  const created = createEntryFromBundle("bundle-1", "entry-1", "2025-01-01T00:00:00.000Z");
  const extracting = mergeEntry(
    created,
    {
      status: "extracting",
      signed: true
    },
    { source: "manual", nowIso: "2025-01-01T00:00:01.000Z" }
  ).entry;

  const reviewRequired = mergeEntry(
    extracting,
    {
      status: "review_required",
      reviewRequired: true,
      parseConfidence: 0.4
    },
    { source: "printed_page", nowIso: "2025-01-01T00:00:02.000Z", inputVersion: extracting.version }
  ).entry;

  assert.equal(reviewRequired.status, "review_required");
  assert.equal(reviewRequired.reviewRequired, true);
  // What the volunteer said survives a reading of the pages that knows nothing of it.
  assert.equal(reviewRequired.signed, true);
  assert.equal(reviewRequired.fieldSources.signed, "manual");
});
