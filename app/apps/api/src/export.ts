/**
 * The record of what was priced: one row per book, with the verdict and what
 * each source said. This is what a section manager downloads as CSV, what the
 * Google Sheet mirrors (apps/sheets), and what an expert's audit is compared
 * against.
 */
import type { Entry } from "../../../packages/shared/src/domain/types.ts";
import { readCascade } from "../../../packages/policy/src/state.ts";

const SOURCES = ["terra61-medium", "sol61-low", "sol62-high", "bookfinder"] as const;

export const COLUMNS = [
  "added", "title", "author", "year", "publisher", "isbn", "lccn", "signed", "segment",
  "verdict", "price", "value", "value_low", "value_high",
  ...SOURCES, "api_cost", "entry_id"
] as const;

export type RecordValue = string | number | null;

/** One book's row, in the order of `COLUMNS`. Numbers are rounded to cents. */
export function entryRecord(entry: Entry): RecordValue[] {
  const cascade = readCascade(entry.sourceSummary);
  const verdict = cascade?.verdict ?? null;
  const said = (tier: string): string | number | null => {
    const step = cascade?.steps.find((s) => s.tier === tier);
    return step ? step.value ?? (step.skipped ? "not asked" : "nothing") : null;
  };
  const values: Array<string | number | null | undefined> = [
    entry.createdAt.slice(0, 10),
    [entry.title, entry.subtitle].filter(Boolean).join(": "),
    entry.authorDisplay ?? entry.authors.join(", "),
    entry.publicationYear,
    entry.publisher,
    entry.isbn13 ?? entry.isbn10,
    entry.lccn,
    entry.signed ? "yes" : "",
    cascade?.segment,
    verdict
      ? (verdict.kind === "set_aside" ? "set aside" : "shelf")
      : cascade?.status === "unpriced" ? "unpriced" : entry.reviewRequired ? "needs review" : "pending",
    verdict?.price,
    verdict?.value,
    verdict?.low,
    verdict?.high,
    ...SOURCES.map(said),
    verdict?.apiCost,
    entry.id
  ];
  return values.map((value) => {
    if (value === undefined || value === null || value === "") return null;
    return typeof value === "number" ? Math.round(value * 100) / 100 : value;
  });
}

/** Oldest book first. */
export function byArrival(entries: Entry[]): Entry[] {
  return [...entries].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

function cell(value: RecordValue): string {
  if (value === null) return "";
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function entriesToCsv(entries: Entry[]): string {
  const rows = [COLUMNS.join(",")];
  for (const entry of byArrival(entries)) {
    rows.push(entryRecord(entry).map(cell).join(","));
  }
  return rows.join("\n") + "\n";
}
