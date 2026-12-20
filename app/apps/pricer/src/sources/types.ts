import type { Entry } from "../../../../packages/shared/src/domain/types.ts";
import type { PolicyTier } from "../../../../packages/policy/src/policy.ts";

/** How a book is described to every source: the same words the policy's benchmark used. */
export interface BookDescription {
  title: string;
  author: string;
  year: number | null;
  /** As printed in the book, or null. The appraisers are told it; BookFinder is not. */
  publisher: string | null;
  /** Digits (and X) only, or null. */
  isbn: string | null;
  lccn: string | null;
  /** Signed by its author, on a volunteer's word. */
  signed: boolean;
}

export function describeBook(entry: Entry): BookDescription {
  const title = [entry.title, entry.subtitle].filter((part) => part && part.trim()).join(": ");
  const isbn = (entry.isbn13 ?? entry.isbn10 ?? "").replace(/[^0-9Xx]/g, "");
  return {
    title,
    author: entry.authorDisplay ?? entry.authors.join(", "),
    year: entry.publicationYear,
    publisher: entry.publisher?.replace(/\s+/g, " ").trim() || null,
    isbn: isbn || null,
    lccn: entry.lccn,
    signed: entry.signed === true
  };
}

/** One appraiser's answer. `estimate` is null when it answered without a usable figure. */
export interface Appraisal {
  estimate: number | null;
  confidencePercent: number | null;
  reasoning: string;
  sources: string[];
  /** API dollars, from the usage the provider reported. */
  cost: number;
  seconds: number;
  searches: number;
}

/**
 * A language-model appraiser with web search. Throws when the provider could
 * not be reached or the run did not finish: that is an outage, not an answer,
 * and the cascade must not treat it as one.
 */
export interface Appraiser {
  appraise(entry: Entry, tier: PolicyTier): Promise<Appraisal>;
}

/** BookFinder's answer for one book. */
export interface BookfinderLookup {
  /**
   * "priced": a Good-or-better copy with a delivered price.
   * "no_good_copy": listed, but only below Good.
   * "not_found": no listing matches.
   * "failed": the agent never got to look (blocked, timed out, cut short).
   */
  status: "priced" | "no_good_copy" | "not_found" | "failed";
  /** Cheapest Good-or-better copy delivered to the US: the figure the policy uses. */
  delivered: number | null;
  /** Lowest Good-or-better listing price without shipping. */
  item: number | null;
  /** Cheapest used copy in any condition, delivered. */
  cheapest: number | null;
  /** This book's share of the batch's cost. */
  cost: number;
  seconds: number;
  line: string | null;
  error: string | null;
}

export interface Bookfinder {
  /** One browser-agent run for up to a handful of books. Never throws: failures come back per book. */
  lookupBatch(entries: Entry[]): Promise<Map<string, BookfinderLookup>>;
  /** Check the API key before the loop starts. */
  probe(): Promise<{ ok: true } | { ok: false; reason: string }>;
}
