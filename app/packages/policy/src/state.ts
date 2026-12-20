/**
 * What the pricer records on an entry while and after it prices it
 * (`entry.sourceSummary.cascade`). The client reads this to show how far a
 * book has gone and what each source said. Types only: safe to import from
 * the browser.
 */
export type SegmentId = "isbn" | "modern" | "old";

/** One source asked about one book. */
export interface CascadeStep {
  /** Source name in the policy file, e.g. "terra61-medium" or "bookfinder". */
  tier: string;
  /** Dollars the source said; null when it was asked and returned nothing usable. */
  value: number | null;
  /** What it cost to ask, in API dollars (null when the provider reported none). */
  cost: number | null;
  /** Seconds the call took. */
  seconds: number | null;
  /** The source's own words: an appraiser's reasoning, BookFinder's result line, or why nothing came back. */
  note: string | null;
  /** Listings or sales the source cited. */
  sources: string[];
  /**
   * True when the source was deliberately not asked (BookFinder, for a signed
   * copy). To the policy that is the same as an answer with no figure in it.
   */
  skipped?: boolean;
  at: string;
}

export interface CascadeVerdict {
  kind: "shelf" | "set_aside";
  /** Dollars to write in the book: the shelf price, or the value when it is set aside. */
  price: number;
  /** Posterior median of the value. */
  value: number;
  low: number;
  high: number;
  pSetAside: number;
  /** Probability that BookFinder's listing is a different book; null if it returned none. */
  mismatch: number | null;
  /** API dollars spent on this book. */
  apiCost: number;
  finishedAt: string;
}

export interface CascadeState {
  /** `generated` stamp of the policy file that made the decisions. */
  policy: string;
  segment: SegmentId;
  /**
   * What the sources were told about the book (title, author, year,
   * publisher, ISBN, LCCN, signed), as one string. If a volunteer changes any of it while the
   * book is being priced, the answers so far are about a different book and
   * the pricer starts again.
   */
  book: string;
  startedAt: string;
  /**
   * "asking": a call is in flight or due. "waiting": queued for the next
   * BookFinder batch. "done": a verdict was reached. "unpriced": every source
   * that was asked returned nothing, so there is no figure to price from and
   * a person has to decide.
   */
  status: "asking" | "waiting" | "done" | "unpriced";
  /** The source being asked or waited for, while not done. */
  pending: string | null;
  steps: CascadeStep[];
  /** Calls that failed for infrastructure reasons, per source; a source is given up on after a few. */
  failures: Record<string, number>;
  /** After a failed call the book is left alone until this time, so an outage is waited out, not burnt through. */
  retryAfter?: string | null;
  verdict: CascadeVerdict | null;
}

/** How each source is shown to a volunteer. */
export const SOURCE_LABELS: Record<string, string> = {
  "terra61-medium": "Terra 6.1",
  "sol61-low": "Sol 6.1",
  "sol62-high": "Sol 6.2",
  bookfinder: "BookFinder"
};

export function readCascade(sourceSummary: Record<string, unknown> | null | undefined): CascadeState | null {
  const raw = sourceSummary?.["cascade"];
  if (!raw || typeof raw !== "object") return null;
  const state = raw as Partial<CascadeState>;
  return Array.isArray(state.steps) && typeof state.segment === "string" ? (state as CascadeState) : null;
}
