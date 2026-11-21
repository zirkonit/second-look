/**
 * The benchmark's first BookFinder agent (round 1): a Browser Use agent that
 * opens each book's BookFinder page and reports two figures, TOTAL (the
 * cheapest used copy with shipping) and GOOD (the lowest Good-or-better
 * listing price without shipping). `bookfinder_bench.ts` runs it.
 *
 * Round 2 replaced it with `bookfinder_v2.ts`, which adds the figure the
 * policy uses: the cheapest Good-or-better copy delivered to the US.
 *
 * The Browser Use SDK is the app's copy: run `corepack pnpm install` in
 * ../app first.
 */
import { BrowserUse } from "../app/node_modules/browser-use-sdk/dist/v4.js";

/** The catalogue fields the agent is given for one book. */
export interface Entry {
  id: string;
  title: string | null;
  authors: string[];
  authorDisplay: string | null;
  isbn13: string | null;
  isbn10: string | null;
  publicationYear: number | null;
  publisher: string | null;
}

export interface PriceResult {
  /** TOTAL: the cheapest used copy, shipping included. */
  amount: number | null;
  currency: string;
  source: string;
  checkedAt: string;
  /** `line` (the agent's answer line), `batchSize`, and `goodItemPrice` (GOOD, or null). */
  rawResult: Record<string, unknown>;
}

export interface BatchPriceResult {
  entryId: string;
  result: PriceResult | null;
  error?: string;
  /**
   * True when `result` is null because the agent never got to look (a run
   * timeout, an outage) and not because BookFinder has no listing.
   */
  infrastructureFailure?: boolean;
}

export type ProbeResult = { ok: true } | { ok: false; reason: string };

export interface BookfinderProvider {
  priceBatch(entries: Entry[]): Promise<BatchPriceResult[]>;
  /** Check the API key against a metadata-only endpoint: no browser session, no cost. */
  probe(): Promise<ProbeResult>;
  readonly disabled: boolean;
}

export interface BookfinderConfig {
  apiKey: string;
  /** Optional Browser Use v4 workspace. Omit to use the account's default. */
  workspaceId?: string;
  /** Maximum consecutive batch failures before auto-disabling (default 5). */
  maxConsecutiveFailures?: number;
  /** Browser Use v4 agent model. Default "minimax-m3" (the API default). */
  model?: string;
  /** Per-run wall-clock cap in ms (default 15 min). Completed runs land between ~160 s and ~550 s. */
  timeoutMs?: number;
}

function buildIsbnUrl(isbn: string): string {
  return `https://www.bookfinder.com/isbn/${isbn}/`;
}

function buildSearchUrl(entry: Entry): string {
  const params = new URLSearchParams({
    author: entry.authorDisplay ?? entry.authors.join(", "),
    title: entry.title ?? "",
    submit: "Search",
    new_used: "U",
    destination: "us",
    currency: "USD",
    mode: "basic",
    st: "sh",
    ac: "sl",
  });
  if (entry.publicationYear != null) {
    const yr = String(entry.publicationYear);
    params.set("publicationMinYear", yr);
    params.set("publicationMaxYear", yr);
  }
  return `https://www.bookfinder.com/search/?${params.toString()}`;
}

function bookLine(entry: Entry, index: number): string {
  const isbn = entry.isbn13 ?? entry.isbn10;
  const author = entry.authorDisplay ?? entry.authors.join(", ");
  const year = entry.publicationYear ?? "unknown year";
  if (isbn) {
    return `${index}. "${entry.title}" by ${author} (${year}) → ${buildIsbnUrl(isbn)}`;
  }
  const publisher = entry.publisher ? `, ${entry.publisher}` : "";
  return `${index}. "${entry.title}" by ${author} (${year}${publisher}) → ${buildSearchUrl(entry)}`;
}

function buildBatchPrompt(entries: Entry[]): string {
  const lines = entries.map((e, i) => bookLine(e, i + 1)).join("\n");
  const count = entries.length;

  return `For ${count === 1 ? "this book" : `each of these ${count} books`} on BookFinder.com, find TWO prices: TOTAL, the cheapest USED copy in USD including shipping; and GOOD, the lowest listing price in USD EXCLUDING shipping among copies in Good or better condition.

${lines}

BROWSER NOTES — read before your first navigation:
- bookfinder.com never fires a page load event. Its ad and affiliate connections stay open, so \`Page.loadEventFired\` (and any "networkidle" equivalent) NEVER arrives and waiting on one burns your entire timeout for nothing. Do not wait on load events. After \`session.Page.navigate\`, poll instead: check \`document.readyState === "complete"\` or that the results container exists, every 250ms for at most 5s, then just read the page. The content is almost always there immediately.
- If a page shows "Too many Requests", you are rate limited: wait 30 seconds ONCE, then move on to the NEXT book. Never retry the same page in a loop.

RECORD EACH ANSWER AS YOU GET IT. The moment you know a book's price, run this shell command before doing anything else:

    echo "RESULT N. $TOTAL | $GOOD"

for example \`echo "RESULT 3. $6.94 | $4.50"\`, \`echo "RESULT 3. $6.94 | NONE"\`, or \`echo "RESULT 3. NOT FOUND"\`. These lines are how a partial batch is recovered if the run is cut short, so a book you priced but never echoed is lost work. Never revisit a book you have already recorded, and never re-verify an answer you already echoed — when every book has a RESULT line, output the final list immediately and stop.

For each book:
1. Go to the provided BookFinder URL.
2. TOTAL — find the lowest total price (price + shipping) for a USED copy in any acceptable condition.
3. If a NEW copy is cheaper than the cheapest USED copy, report that as the TOTAL instead.
4. GOOD — on the same results, find the lowest listing price EXCLUDING shipping among copies in Good or better condition (New, Like New, Fine, Very Good, Good). Copies marked Acceptable, Fair or Poor never count for this figure. If no copy qualifies, report NONE for it.
5. EDITION MATCHING — each book line shows the year and (when known) the publisher in parens, e.g. (2003, Harry N. Abrams, Incorporated). The search URL already filters by year when known; if BookFinder shows off-year listings anyway, skip them. When a publisher is given, only count listings whose edition publisher matches the requested one. Match on the distinctive word, case-insensitive — "Abrams" matches "Harry N. Abrams, Incorporated"; "Penguin" matches "Penguin Classics" or "Penguin Random House"; "Knopf" matches "Alfred A. Knopf"; "Norton" matches "W. W. Norton & Company". If a listing has no visible publisher, you may include it. If no listings match the requested publisher at all, report NOT FOUND for that book — do not fall back to a different publisher's edition. Both figures obey this rule.
6. Report both prices in USD.

IMPORTANT: If BookFinder blocks you or shows a CAPTCHA, STOP IMMEDIATELY. Do NOT try alternative sites. Just report which books you could not look up.

Return your results as a numbered list matching the numbers above. Format each line as:
N. $TOTAL | $GOOD
or
N. $TOTAL | NONE
or
N. NOT FOUND
or
N. BLOCKED`;
}

/** Source tag on every BookFinder result. */
export const BOOKFINDER_SOURCE = "bookfinder_browser_use";

/**
 * Parse the BrowserUse plain-text output into per-entry results.
 * Expected format: numbered lines like "1. $5.99 | $3.50", "1. $5.99 | NONE"
 * or "3. NOT FOUND". A single-figure line "1. $5.99" is accepted too (its
 * Good-or-better figure is then unknown).
 */
export function parseBatchOutput(output: string, entries: Entry[]): BatchPriceResult[] {
  const nowIso = new Date().toISOString();
  const results: BatchPriceResult[] = entries.map((e) => ({
    entryId: e.id,
    result: null,
    error: "no_match_in_output",
  }));

  for (const rawLine of output.split("\n")) {
    // Salvaged progress lines arrive as "RESULT 3. $6.94"; the final answer
    // list arrives as "3. $6.94". Accept either.
    const line = rawLine.trim().replace(/^RESULT\s+/i, "");
    const match = line.match(/^(\d+)\.\s*\$?([\d,.]+)(?:\s*\|\s*(?:\$?([\d,.]+)|NONE))?/i);
    if (match) {
      const idx = parseInt(match[1]!, 10) - 1;
      if (idx >= 0 && idx < entries.length) {
        const amount = parseFloat(match[2]!.replace(/,/g, ""));
        const good = match[3] === undefined ? NaN : parseFloat(match[3].replace(/,/g, ""));
        if (!isNaN(amount)) {
          results[idx] = {
            entryId: entries[idx]!.id,
            result: {
              amount,
              currency: "USD",
              source: BOOKFINDER_SOURCE,
              checkedAt: nowIso,
              rawResult: {
                line: line.trim(),
                batchSize: entries.length,
                goodItemPrice: isNaN(good) ? null : good,
              },
            },
          };
          continue;
        }
      }
    }

    // Check for NOT FOUND / BLOCKED
    const statusMatch = line.match(/^(\d+)\.\s*(NOT FOUND|BLOCKED|N\/A)/i);
    if (statusMatch) {
      const idx = parseInt(statusMatch[1]!, 10) - 1;
      const status = statusMatch[2]!.toUpperCase();
      if (idx >= 0 && idx < entries.length) {
        results[idx] = {
          entryId: entries[idx]!.id,
          result: null,
          error: status === "BLOCKED" ? "blocked" : "not_found",
        };
      }
    }
  }

  return results;
}

/** Safety bound on event pages walked while salvaging (~50 events per page). */
const SALVAGE_MAX_PAGES = 60;

/**
 * The slice of the Browser Use client that salvage needs. Declared structurally
 * so tests can drive it with a plain stub instead of a live SDK instance.
 */
export interface RunEventsReader {
  runs: {
    events(
      runId: string,
      params?: { after?: number }
    ): Promise<{
      events?: Array<{ data?: unknown }> | undefined;
      nextAfter?: number | null | undefined;
      hasMore?: boolean | undefined;
    }>;
  };
}

/**
 * Mine a cut-short run's event stream for the `RESULT N. $PRICE` lines the
 * prompt asks the agent to echo as it finishes each book.
 *
 * A run that hits the wall has usually priced several books already, but the
 * agent emits its answer text only once, at the very end, so a cancelled
 * run's summary carries nothing. Without this the whole batch is billed and
 * discarded.
 *
 * Matching is anchored on the RESULT marker: BookFinder pages are wall-to-wall
 * dollar amounts, so a bare "N. $X" pattern would harvest listing prices off
 * whatever page text happens to be in the trace.
 */
export async function salvageProgressLines(
  client: RunEventsReader,
  runId: string
): Promise<string[]> {
  const lines = new Map<number, string>();
  let after: number | undefined;

  for (let page = 0; page < SALVAGE_MAX_PAGES; page++) {
    const res = await client.runs.events(runId, after === undefined ? {} : { after });
    for (const event of res.events ?? []) {
      // The marker can surface either as the agent's shell command or as that
      // command's output, so scan the serialised event rather than guessing at
      // the part shape.
      const serialised = JSON.stringify(event.data ?? {});
      for (const m of serialised.matchAll(
        /RESULT\s+(\d+)\.\s*(\$?[\d,.]+(?:\s*\|\s*(?:\$?[\d,.]+|NONE))?|NOT FOUND|BLOCKED|N\/A)/gi
      )) {
        const index = Number.parseInt(m[1]!, 10);
        // Last write wins: a re-checked book echoes its final answer later.
        lines.set(index, `${index}. ${m[2]!.toUpperCase() === "N/A" ? "NOT FOUND" : m[2]!}`);
      }
    }
    if (!res.hasMore || res.nextAfter == null) break;
    after = res.nextAfter;
  }

  return [...lines.entries()].sort(([a], [b]) => a - b).map(([, line]) => line);
}

export function createBookfinderBrowserUseProvider(config: BookfinderConfig): BookfinderProvider {
  const client = new BrowserUse({ apiKey: config.apiKey });
  const maxConsecutiveFailures = config.maxConsecutiveFailures ?? 5;
  const model = config.model ?? "minimax-m3";
  const timeoutMs = config.timeoutMs ?? 900_000;
  let consecutiveFailures = 0;
  let _disabled = false;

  return {
    get disabled() {
      return _disabled;
    },

    async probe(): Promise<ProbeResult> {
      // runs.list is a pure metadata call — it exercises the same auth path
      // as run creation, but spawns no browser and bills nothing.
      try {
        await client.runs.list({ limit: 1 });
        return { ok: true };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        const status = (err as { statusCode?: number }).statusCode;
        return {
          ok: false,
          reason: status ? `${message} (status ${status})` : message,
        };
      }
    },

    async priceBatch(entries: Entry[]): Promise<BatchPriceResult[]> {
      if (_disabled) {
        return entries.map((e) => ({
          entryId: e.id,
          result: null,
          error: "provider_disabled",
          infrastructureFailure: true,
        }));
      }

      if (entries.length === 0) return [];

      const prompt = buildBatchPrompt(entries);
      const start = Date.now();
      let runId: string | null = null;

      try {
        const created = await client.runs.create({
          task: prompt,
          model,
          ...(config.workspaceId ? { workspaceId: config.workspaceId } : {}),
          browserSettings: { proxyCountryCode: "us" },
        });
        runId = created.id;

        const run = await client.runs.waitForCompletion(created.id, {
          timeout: timeoutMs,
        });

        if (run.status !== "completed") {
          throw new Error(`run ${run.status}${run.error ? `: ${run.error}` : ""}`);
        }

        consecutiveFailures = 0;
        const elapsed = ((Date.now() - start) / 1000).toFixed(1);
        console.log(
          `[bookfinder] batch of ${entries.length} completed in ${elapsed}s, cost=$${run.totalCostUsd} (${model})`
        );

        return parseBatchOutput(run.result ?? "", entries);
      } catch (err) {
        const elapsed = ((Date.now() - start) / 1000).toFixed(1);
        const message = err instanceof Error ? err.message : String(err);

        // waitForCompletion giving up does not stop the run — it keeps
        // driving a browser and billing until it finishes on its own. Cancel
        // it so a hung batch costs one timeout, not one runaway session.
        // Cancel before salvaging: the event stream outlives the run, so
        // there is no reason to keep paying while we read it.
        if (runId !== null) {
          try {
            await client.runs.cancel(runId);
            console.error(`[bookfinder] cancelled run ${runId}`);
          } catch {
            /* best-effort */
          }
        }

        let salvaged: BatchPriceResult[] | null = null;
        if (runId !== null) {
          try {
            const lines = await salvageProgressLines(client, runId);
            if (lines.length > 0) salvaged = parseBatchOutput(lines.join("\n"), entries);
          } catch (salvageErr) {
            const reason = salvageErr instanceof Error ? salvageErr.message : String(salvageErr);
            console.error(`[bookfinder] salvage failed for run ${runId}: ${reason}`);
          }
        }

        const recovered = salvaged?.filter((r) => r.result !== null).length ?? 0;
        if (salvaged && recovered > 0) {
          // Partial success. The provider is slow, not broken, so leave the
          // failure counter untouched — not advanced toward auto-disable, but
          // not reset either, since the batch never did complete.
          console.error(
            `[bookfinder] batch failed in ${elapsed}s, salvaged ${recovered}/${entries.length} (${consecutiveFailures}/${maxConsecutiveFailures}): ${message}`
          );
          return salvaged.map((r) =>
            r.result === null && r.error === "no_match_in_output"
              ? { ...r, error: message, infrastructureFailure: true }
              : r
          );
        }

        consecutiveFailures += 1;
        console.error(`[bookfinder] batch failed in ${elapsed}s (${consecutiveFailures}/${maxConsecutiveFailures}): ${message}`);

        if (consecutiveFailures >= maxConsecutiveFailures) {
          _disabled = true;
          console.error("[bookfinder] auto-disabled after repeated failures");
        }

        return entries.map((e) => ({
          entryId: e.id,
          result: null,
          error: message,
          infrastructureFailure: true,
        }));
      }
    },
  };
}
