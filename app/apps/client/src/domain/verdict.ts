/**
 * Where a book stands, in a volunteer's terms: being read, waiting for a
 * person, being priced (and by whom), or priced, with the price to pencil in
 * or the instruction to set the book aside.
 */
import type { Entry } from "../../../../packages/shared/src/domain/types.ts";
import { readCascade, SOURCE_LABELS, type CascadeState } from "../../../../packages/policy/src/state.ts";

export type Standing =
  | { kind: "reading" }
  | { kind: "review" }
  | { kind: "queued" }
  | { kind: "asking"; source: string; asked: number }
  | { kind: "waiting"; source: string; asked: number }
  | { kind: "shelf"; price: number; state: CascadeState }
  | { kind: "set_aside"; price: number; state: CascadeState }
  | { kind: "unpriced"; state: CascadeState }
  | { kind: "failed" };

export function dollars(value: number): string {
  if (value >= 10 || Number.isInteger(value)) return `$${Math.round(value)}`;
  return `$${value.toFixed(2)}`;
}

export function cents(value: number): string {
  return value >= 1 ? `$${value.toFixed(2)}` : `${Math.round(value * 100)}¢`;
}

export function sourceLabel(tier: string): string {
  return SOURCE_LABELS[tier] ?? tier;
}

export function standingOf(entry: Pick<Entry, "status" | "reviewRequired" | "title" | "sourceSummary"> | null | undefined): Standing {
  if (!entry || entry.status === "created" || entry.status === "extracting") return { kind: "reading" };
  if (entry.status === "failed") return { kind: "failed" };
  // The pages have been read. A book the reader was unsure of, or found no
  // title for, waits for a person: without a title it is never priced.
  if (entry.reviewRequired || entry.title === null) return { kind: "review" };
  const state = readCascade(entry.sourceSummary);
  if (!state) return { kind: "queued" };
  if (state.status === "done" && state.verdict) {
    return { kind: state.verdict.kind, price: state.verdict.price, state };
  }
  if (state.status === "unpriced") return { kind: "unpriced", state };
  const source = sourceLabel(state.pending ?? "");
  return state.status === "waiting"
    ? { kind: "waiting", source, asked: state.steps.length }
    : { kind: "asking", source, asked: state.steps.length };
}

/** What to call a book that has no title: still being read, or read without one. */
export function untitled(standing: Standing): string {
  return standing.kind === "review" ? "No title could be read" : "Reading the pages…";
}

/** The short label on a feed row. */
export function standingBadge(standing: Standing): { text: string; tone: "price" | "aside" | "busy" | "review" | "failed" | "idle" } {
  switch (standing.kind) {
    case "shelf": return { text: dollars(standing.price), tone: "price" };
    case "set_aside": return { text: `set aside ${dollars(standing.price)}`, tone: "aside" };
    case "asking": return { text: "pricing", tone: "busy" };
    case "waiting": return { text: "bookfinder", tone: "busy" };
    case "unpriced": return { text: "price by hand", tone: "review" };
    case "review": return { text: "review", tone: "review" };
    case "failed": return { text: "failed", tone: "failed" };
    case "queued": return { text: "queued", tone: "idle" };
    case "reading": return { text: "reading", tone: "busy" };
  }
}
