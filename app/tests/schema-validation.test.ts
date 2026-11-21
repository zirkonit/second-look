import test from "node:test";
import assert from "node:assert/strict";
import { extractionResultSchema } from "../packages/shared/src/schema/entry.ts";

// What the page reader returns is validated before anything is merged.

test("extractionResultSchema accepts valid extraction output", () => {
  const valid = {
    title: "A History of Libraries",
    subtitle: null,
    authors: ["Ada Example"],
    publisher: "Oxford University Press",
    publicationYear: 1999,
    isbn13: "9780198501909",
    isbn10: null,
    issn: null,
    lccn: "98024361",
    oclc: null,
    edition: "First edition",
    notes: null,
    confidenceByField: { title: 0.95, isbn13: 0.99 },
    evidenceByField: {
      title: [{ imageIndex: 0, snippet: "A HISTORY OF LIBRARIES" }]
    },
    overallConfidence: 0.92
  };

  const result = extractionResultSchema.safeParse(valid);
  assert.equal(result.success, true);
});

test("extractionResultSchema rejects missing required fields", () => {
  const missing = { title: "Something" };
  const result = extractionResultSchema.safeParse(missing);
  assert.equal(result.success, false);
});

test("extractionResultSchema rejects overallConfidence out of range", () => {
  const invalid = {
    title: null,
    subtitle: null,
    authors: [],
    publisher: null,
    publicationYear: null,
    isbn13: null,
    isbn10: null,
    issn: null,
    lccn: null,
    oclc: null,
    edition: null,
    notes: null,
    confidenceByField: {},
    evidenceByField: {},
    overallConfidence: 1.5
  };

  const result = extractionResultSchema.safeParse(invalid);
  assert.equal(result.success, false);
});
