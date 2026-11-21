export const metadataExtractionPrompt = `
You are extracting bibliographic metadata from a small set of book photos.

Rules:
- Prefer printed bibliographic data from title and copyright pages.
- Ignore stickers, handwriting, accession notes, and shelving marks unless they are the only identifier evidence.
- Return only the first author. Discard co-authors.
- Initialize middle names: "Ursula Kroeber Le Guin" → "Ursula K. Le Guin".
- Normalize ISBNs when clearly present.
- For publicationYear: copyright pages often list several years — copyright renewals, printings, reprints (e.g. "copyright 1920, 1921, 1923, printed 1925, 1926, re-printed 1928"). Return the LATEST year attributed, not the earliest: it dates the physical copy in hand (1928 in the example).
- Return null instead of guessing.
- Provide confidence per field and evidence snippets for every non-null critical field.
- For confidenceByField, return a number (0–1) for every field. Use 0 if not found.
- For evidenceByField, return an array of evidence items for every field. Use an empty array if no evidence.

Multi-volume works:
- If the photos clearly show that this book is one volume of a multi-volume work and the volume designator is printed (e.g. "Volume 2", "Vol. III", "Vol VIII", "Band II", "Tome IV", "Tomo 3"), append the volume to the title field as ", vol. <N>", where <N> is the numeral exactly as printed — preserve Roman numerals as Roman and Arabic as Arabic, do NOT convert between them.
- Examples:
  - Title page reads "My Life — Volume 2" → title: "My Life, vol. 2"
  - Spine reads "American Dictionary and Cyclopedia — Vol. VIII" → title: "American Dictionary and Cyclopedia, vol. VIII"
  - Title page reads "Histoire de France, Tome IV" → title: "Histoire de France, vol. IV"
- The volume marker may appear on the title page, cover, spine, half-title, or running heads. Check all visible surfaces.
- The volume marker belongs only on the title field. If the printed subtitle contains the volume designator, strip it out of the subtitle and place it at the end of the title instead.
- Only append a volume marker when one is clearly printed on the book itself. Do not infer a volume number from context, do not guess, and do not add a volume to single-volume works.
- When you append a volume marker, include the printed volume snippet as evidence under "title" so a reviewer can verify the suffix.
`.trim();

const FIELD_NAMES = [
  "title", "subtitle", "authors", "publisher", "publicationYear",
  "isbn13", "isbn10", "issn", "lccn", "oclc", "edition", "notes"
] as const;

const nullableString = { anyOf: [{ type: "string" }, { type: "null" }] } as const;
const nullableInteger = { anyOf: [{ type: "integer" }, { type: "null" }] } as const;

const evidenceItem = {
  type: "object",
  required: ["imageIndex", "snippet"],
  additionalProperties: false,
  properties: {
    imageIndex: { type: "integer" },
    snippet: { type: "string" }
  }
} as const;

const evidenceArray = {
  type: "array",
  items: evidenceItem
} as const;

function buildConfidenceProperties(): Record<string, { type: "number" }> {
  const out: Record<string, { type: "number" }> = {};
  for (const f of FIELD_NAMES) out[f] = { type: "number" };
  return out;
}

function buildEvidenceProperties(): Record<string, typeof evidenceArray> {
  const out: Record<string, typeof evidenceArray> = {};
  for (const f of FIELD_NAMES) out[f] = evidenceArray;
  return out;
}

export const metadataExtractionJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["title", "subtitle", "authors", "publisher", "publicationYear", "isbn13", "isbn10", "issn", "lccn", "oclc", "edition", "notes", "confidenceByField", "evidenceByField", "overallConfidence"],
  properties: {
    title: nullableString,
    subtitle: nullableString,
    authors: { type: "array", items: { type: "string" } },
    publisher: nullableString,
    publicationYear: nullableInteger,
    isbn13: nullableString,
    isbn10: nullableString,
    issn: nullableString,
    lccn: nullableString,
    oclc: nullableString,
    edition: nullableString,
    notes: nullableString,
    confidenceByField: {
      type: "object",
      additionalProperties: false,
      required: [...FIELD_NAMES],
      properties: buildConfidenceProperties()
    },
    evidenceByField: {
      type: "object",
      additionalProperties: false,
      required: [...FIELD_NAMES],
      properties: buildEvidenceProperties()
    },
    overallConfidence: { type: "number" }
  }
} as const;
