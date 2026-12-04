/**
 * BookFinder, read by a browser agent (Browser Use). The figure the policy
 * uses is the cheapest copy in Good or better condition DELIVERED to the US:
 * a ceiling on what the book is worth, since nobody should pay more.
 *
 * The task text is the one the policy's benchmark used
 * (`bench/bookfinder_v2.ts`); the policy's gap model is fitted to the
 * figures this text produces.
 */
import { BrowserUse } from "browser-use-sdk/v4";
import type { RunCreateRequest } from "browser-use-sdk/v4";
import type { Entry } from "../../../../packages/shared/src/domain/types.ts";
import { describeBook, type BookDescription, type Bookfinder, type BookfinderLookup } from "./types.ts";

export interface BookfinderConfig {
  apiKey: string;
  workspaceId?: string;
  /** Browser Use agent model (the benchmark ran minimax-m3). */
  model?: RunCreateRequest["model"];
  /** Wall-clock cap per run, in ms (the benchmark allowed 20 minutes). */
  timeoutMs?: number;
}

export function bookfinderUrl(book: BookDescription): string {
  if (book.isbn) return `https://www.bookfinder.com/isbn/${book.isbn}/`;
  const params = new URLSearchParams({
    author: book.author, title: book.title, submit: "Search", new_used: "U", destination: "us",
    currency: "USD", mode: "basic", st: "sh", ac: "sl"
  });
  if (book.year !== null) {
    params.set("publicationMinYear", String(book.year));
    params.set("publicationMaxYear", String(book.year));
  }
  return `https://www.bookfinder.com/search/?${params.toString()}`;
}

function line(book: BookDescription, index: number): string {
  return `${index}. "${book.title}" by ${book.author || "unknown author"} (${book.year ?? "unknown year"}) → ${bookfinderUrl(book)}`;
}

export function buildBookfinderTask(books: BookDescription[]): string {
  const n = books.length;
  return `For ${n === 1 ? "this book" : `each of these ${n} books`} on BookFinder.com, find THREE prices in USD, for delivery to the United States (Palo Alto, CA 94301, if a destination or ZIP code is asked):
TOTAL: the cheapest USED copy in any condition, price plus shipping.
GOOD: the lowest listing price EXCLUDING shipping among copies in Good or better condition.
GOODSHIP: the lowest price PLUS SHIPPING among copies in Good or better condition. This can be a different copy from GOOD, because a cheap copy can carry expensive shipping.

${books.map((b, i) => line(b, i + 1)).join("\n")}

BROWSER NOTES — read before your first navigation:
- bookfinder.com never fires a page load event. Its ad and affiliate connections stay open, so \`Page.loadEventFired\` (and any "networkidle" equivalent) NEVER arrives and waiting on one burns your entire timeout for nothing. Do not wait on load events. After \`session.Page.navigate\`, poll instead: check \`document.readyState === "complete"\` or that the results container exists, every 250ms for at most 5s, then just read the page. The content is almost always there immediately.
- If a page shows "Too many Requests", you are rate limited: wait 30 seconds ONCE, then move on to the NEXT book. Never retry the same page in a loop.

RECORD EACH ANSWER AS YOU GET IT. The moment you know a book's prices, run this shell command before doing anything else:

    echo "RESULT N. $TOTAL | $GOOD | $GOODSHIP"

for example \`echo "RESULT 3. $6.94 | $4.50 | $8.49"\`, \`echo "RESULT 3. $6.94 | NONE | NONE"\`, or \`echo "RESULT 3. NOT FOUND"\`. These lines are how a partial batch is recovered if the run is cut short, so a book you priced but never echoed is lost work. Never revisit a book you have already recorded, and never re-verify an answer you already echoed — when every book has a RESULT line, output the final list immediately and stop.

For each book:
1. Go to the provided BookFinder URL.
2. TOTAL — the lowest price plus shipping for a USED copy in any acceptable condition. If a NEW copy is cheaper, report that instead.
3. GOOD — on the same results, the lowest listing price EXCLUDING shipping among copies in Good or better condition (New, Like New, Fine, Very Good, Good). Copies marked Acceptable, Fair or Poor never count. NONE if no copy qualifies.
4. GOODSHIP — among the same Good-or-better copies, the lowest price PLUS its shipping to the United States. NONE if no copy qualifies.
5. EDITION MATCHING — each book line shows the year in parens. The search URL already filters by year when known; if BookFinder shows off-year listings anyway, skip them. All three figures obey this rule. If no listing matches, report NOT FOUND.

IMPORTANT: If BookFinder blocks you or shows a CAPTCHA, STOP IMMEDIATELY. Do NOT try alternative sites. Just report which books you could not look up.

Return your results as a numbered list matching the numbers above. Format each line as:
N. $TOTAL | $GOOD | $GOODSHIP
or
N. $TOTAL | NONE | NONE
or
N. NOT FOUND
or
N. BLOCKED`;
}

const FIGURE = String.raw`(?:\$?([\d,.]+)|NONE)`;
const RESULT_LINE = new RegExp(String.raw`^(\d+)\.\s*\$?([\d,.]+)\s*\|\s*${FIGURE}\s*\|\s*${FIGURE}`, "i");
const toNumber = (s: string | undefined): number | null => {
  if (s === undefined) return null;
  const n = Number(s.replace(/,/g, "").replace(/\.$/, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};

export interface ParsedLine {
  status: "priced" | "no_good_copy" | "not_found" | "blocked";
  cheapest: number | null;
  item: number | null;
  delivered: number | null;
  line: string;
}

/** One entry per book, in order; null where the agent's text has no line for it. */
export function parseBookfinderOutput(text: string, count: number): Array<ParsedLine | null> {
  const found = new Map<number, ParsedLine>();
  for (const raw of text.split("\n")) {
    const l = raw.trim().replace(/\*\*/g, "").replace(/^RESULT\s+/i, ""); // agents sometimes bold their answers
    const m = l.match(RESULT_LINE);
    if (m) {
      const delivered = toNumber(m[4]);
      found.set(Number(m[1]), {
        status: delivered === null ? "no_good_copy" : "priced",
        cheapest: toNumber(m[2]), item: toNumber(m[3]), delivered, line: l
      });
      continue;
    }
    const s = l.match(/^(\d+)\.\s*(NOT FOUND|BLOCKED|N\/A)/i);
    if (s) {
      found.set(Number(s[1]), {
        status: s[2]!.toUpperCase() === "BLOCKED" ? "blocked" : "not_found",
        cheapest: null, item: null, delivered: null, line: l
      });
    }
  }
  return Array.from({ length: count }, (_, i) => found.get(i + 1) ?? null);
}

interface EventsReader {
  runs: {
    events(runId: string, query: { after?: number }): Promise<{ events?: Array<{ data?: unknown }>; hasMore?: boolean; nextAfter?: number | null }>;
  };
}

/** RESULT lines the agent echoed before a run was cut short. */
async function salvage(client: EventsReader, runId: string): Promise<string> {
  const lines = new Map<number, string>();
  let after: number | undefined;
  for (let page = 0; page < 60; page += 1) {
    const res = await client.runs.events(runId, after === undefined ? {} : { after });
    for (const event of res.events ?? []) {
      const serialised = JSON.stringify(event.data ?? {});
      for (const m of serialised.matchAll(/RESULT\s+(\d+)\.\s*([^"\\]+?)(?=\\n|"|$)/g)) {
        lines.set(Number(m[1]), `${m[1]}. ${m[2]}`);
      }
    }
    if (!res.hasMore || res.nextAfter == null) break;
    after = res.nextAfter;
  }
  return [...lines.entries()].sort(([a], [b]) => a - b).map(([, l]) => l).join("\n");
}

/** The browser agent's model in the benchmark. The policy's BookFinder model is fitted to its readings. */
export const BOOKFINDER_MODEL = "minimax-m3";

/**
 * Will Browser Use run an agent on this model for this account? The key can
 * be valid while the model is not offered, and then every lookup fails at
 * once. This asks for a run that does nothing and cancels it if it is
 * accepted; a refused run costs nothing.
 */
export async function modelAvailable(config: { apiKey: string; model?: string }): Promise<{ ok: true } | { ok: false; reason: string }> {
  const client = new BrowserUse({ apiKey: config.apiKey });
  try {
    const run = await client.runs.create({
      task: "Reply with the single word OK and stop. Do not open any page.",
      model: (config.model ?? BOOKFINDER_MODEL) as RunCreateRequest["model"]
    });
    await client.runs.cancel(run.id).catch(() => undefined);
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : String(err) };
  }
}

export function createBookfinder(config: BookfinderConfig): Bookfinder {
  const client = new BrowserUse({ apiKey: config.apiKey });
  const model = config.model ?? BOOKFINDER_MODEL;
  const timeoutMs = config.timeoutMs ?? 20 * 60_000;

  return {
    async probe() {
      try {
        await client.runs.list({ limit: 1 }); // metadata only: no browser, no charge
        return { ok: true };
      } catch (err) {
        return { ok: false, reason: err instanceof Error ? err.message : String(err) };
      }
    },

    async lookupBatch(entries: Entry[]): Promise<Map<string, BookfinderLookup>> {
      const out = new Map<string, BookfinderLookup>();
      if (entries.length === 0) return out;
      const started = Date.now();
      let runId: string | null = null;
      let text = "";
      let error: string | null = null;
      let batchCost = 0;
      try {
        const created = await client.runs.create({
          task: buildBookfinderTask(entries.map(describeBook)),
          model,
          ...(config.workspaceId ? { workspaceId: config.workspaceId } : {}),
          browserSettings: { proxyCountryCode: "us" }
        });
        runId = created.id;
        const run = await client.runs.waitForCompletion(created.id, { timeout: timeoutMs });
        if (run.status !== "completed") throw new Error(`run ${run.status}${run.error ? `: ${run.error}` : ""}`);
        text = run.result ?? "";
      } catch (err) {
        error = err instanceof Error ? err.message : String(err);
        if (runId !== null) {
          // Giving up on the wait does not stop the run: cancel it, then
          // recover whatever answers it had already echoed.
          await client.runs.cancel(runId).catch(() => undefined);
          text = await salvage(client as unknown as EventsReader, runId).catch(() => "");
        }
      }
      if (runId !== null) {
        const detail = await client.runs.get(runId).catch(() => null);
        batchCost = Number(detail?.totalCostUsd ?? 0) || 0;
      }
      const seconds = (Date.now() - started) / 1000;
      const parsed = parseBookfinderOutput(text, entries.length);
      entries.forEach((entry, i) => {
        const p = parsed[i] ?? null;
        const share = { cost: batchCost / entries.length, seconds: seconds / entries.length };
        if (p === null || p.status === "blocked") {
          out.set(entry.id, {
            status: "failed", delivered: null, item: null, cheapest: null, ...share,
            line: p?.line ?? null, error: error ?? (p ? "blocked" : "no line for this book")
          });
        } else {
          out.set(entry.id, {
            status: p.status, delivered: p.delivered, item: p.item, cheapest: p.cheapest, ...share,
            line: p.line, error: null
          });
        }
      });
      console.log(
        `[pricer:bookfinder] ${entries.length} book(s) in ${seconds.toFixed(0)}s, $${batchCost.toFixed(3)}` +
          (error ? ` (cut short: ${error})` : "")
      );
      return out;
    }
  };
}
