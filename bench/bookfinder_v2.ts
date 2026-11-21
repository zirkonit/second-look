/**
 * BookFinder v2: the BookFinder agent with a third figure, the cheapest
 * Good-or-better copy INCLUDING shipping to the US. That figure is a ceiling
 * on value -- nobody should pay more than a Good+ copy delivered -- whereas
 * round 1's Good+ figure left shipping out and its TOTAL figure can be a
 * Poor copy.
 *
 * The prompt, URLs and parsing follow round 1's agent (bookfinder_agent.ts);
 * the differences are the third figure, the destination note, and that
 * every book in the panel is sent, including pre-1950 books without an ISBN.
 *
 *   node --experimental-strip-types --env-file=../app/.env bookfinder_v2.ts [ids] [--batch 5] [--parallel 3]
 *
 * Appends one line per book to results_bookfinder_v2.jsonl (tier
 * "bookfinder-v2"); each book is charged an equal share of its batch.
 */
import { readFileSync, appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Browser Use SDK is the app's copy: run `corepack pnpm install` in ../app first.
import { BrowserUse } from "../app/node_modules/browser-use-sdk/dist/v4.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const TIER = "bookfinder-v2";
const MODEL = "minimax-m3";
const TIMEOUT_MS = 20 * 60_000;

const argv = process.argv.slice(2);
const opt = (name: string, dflt: number) => {
  const i = argv.indexOf(name);
  return i >= 0 ? Number(argv[i + 1]) : dflt;
};
const BATCH = opt("--batch", 5);
const PARALLEL = opt("--parallel", 3);
const ONLY = argv[0] && !argv[0].startsWith("--") ? new Set(argv[0].split(",")) : null;

function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((f) => f !== ""));
  return body.map((r) => Object.fromEntries(head!.map((h, j) => [h, r[j] ?? ""])));
}

interface Book { id: string; title: string; author: string; year: number | null; isbn: string | null }

const books: Book[] = parseCsv(readFileSync(join(HERE, "sample.csv"), "utf8"))
  .filter((b) => !ONLY || ONLY.has(b.book_id!))
  .map((b) => ({
    id: b.book_id!,
    title: b.title!,
    author: b.author ?? "",
    year: /^\d{4}$/.test(b.year ?? "") ? Number(b.year) : null,
    isbn: b.isbn && !b.isbn_note!.endsWith("fails") ? b.isbn! : null,
  }));

// URLs exactly as round 1's agent builds them.
function url(b: Book): string {
  if (b.isbn) return `https://www.bookfinder.com/isbn/${b.isbn}/`;
  const p = new URLSearchParams({
    author: b.author, title: b.title, submit: "Search", new_used: "U", destination: "us",
    currency: "USD", mode: "basic", st: "sh", ac: "sl",
  });
  if (b.year != null) {
    p.set("publicationMinYear", String(b.year));
    p.set("publicationMaxYear", String(b.year));
  }
  return `https://www.bookfinder.com/search/?${p.toString()}`;
}

function line(b: Book, i: number): string {
  return `${i}. "${b.title}" by ${b.author || "unknown author"} (${b.year ?? "unknown year"}) → ${url(b)}`;
}

function prompt(batch: Book[]): string {
  const n = batch.length;
  return `For ${n === 1 ? "this book" : `each of these ${n} books`} on BookFinder.com, find THREE prices in USD, for delivery to the United States (Palo Alto, CA 94301, if a destination or ZIP code is asked):
TOTAL: the cheapest USED copy in any condition, price plus shipping.
GOOD: the lowest listing price EXCLUDING shipping among copies in Good or better condition.
GOODSHIP: the lowest price PLUS SHIPPING among copies in Good or better condition. This can be a different copy from GOOD, because a cheap copy can carry expensive shipping.

${batch.map((b, i) => line(b, i + 1)).join("\n")}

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

const FIG = String.raw`(?:\$?([\d,.]+)|NONE)`;
const LINE = new RegExp(String.raw`^(\d+)\.\s*\$?([\d,.]+)\s*\|\s*${FIG}\s*\|\s*${FIG}`, "i");
const num = (s: string | undefined) => (s === undefined ? null : Number(s.replace(/,/g, "")));

function parse(text: string, batch: Book[]) {
  const out = new Map<number, { total: number | null; good: number | null; goodShip: number | null; status: string; line: string }>();
  for (const raw of text.split("\n")) {
    const l = raw.trim().replace(/\*\*/g, "").replace(/^RESULT\s+/i, ""); // agents sometimes bold their answers
    const m = l.match(LINE);
    if (m) {
      out.set(Number(m[1]), { total: num(m[2]), good: num(m[3]), goodShip: num(m[4]), status: "completed", line: l });
      continue;
    }
    const s = l.match(/^(\d+)\.\s*(NOT FOUND|BLOCKED|N\/A)/i);
    if (s) out.set(Number(s[1]), { total: null, good: null, goodShip: null, status: s[2]!.toUpperCase() === "BLOCKED" ? "blocked" : "not_found", line: l });
  }
  return batch.map((_, i) => out.get(i + 1) ?? null);
}

async function salvage(client: any, runId: string): Promise<string> {
  // RESULT lines echoed before a cut-off; scan serialised events (as round 1's agent does).
  const lines = new Map<number, string>();
  let after: number | undefined;
  for (let page = 0; page < 60; page++) {
    const res = await client.runs.events(runId, after === undefined ? {} : { after });
    for (const ev of res.events ?? []) {
      const s = JSON.stringify(ev.data ?? {});
      for (const m of s.matchAll(/RESULT\s+(\d+)\.\s*([^"\\]+?)(?=\\n|"|$)/g)) lines.set(Number(m[1]), `${m[1]}. ${m[2]}`);
    }
    if (!res.hasMore || res.nextAfter == null) break;
    after = res.nextAfter;
  }
  return [...lines.entries()].sort(([a], [b]) => a - b).map(([, l]) => l).join("\n");
}

const apiKey = process.env.BROWSER_USE_API_KEY;
if (!apiKey) throw new Error("BROWSER_USE_API_KEY not set (pass --env-file)");
const client = new BrowserUse({ apiKey });
mkdirSync(join(HERE, "raw", TIER), { recursive: true });

async function runBatch(batch: Book[], k: number) {
  const t0 = Date.now();
  const created = await client.runs.create({ task: prompt(batch), model: MODEL, browserSettings: { proxyCountryCode: "us" } });
  let text = "", status = "completed", error: string | null = null;
  try {
    const run = await client.runs.waitForCompletion(created.id, { timeout: TIMEOUT_MS });
    if (run.status !== "completed") throw new Error(`run ${run.status}${run.error ? `: ${run.error}` : ""}`);
    text = run.result ?? "";
  } catch (err) {
    error = err instanceof Error ? err.message : String(err);
    status = "cut_short";
    try { await client.runs.cancel(created.id); } catch { /* best effort */ }
    text = await salvage(client, created.id);
  }
  const wall = (Date.now() - t0) / 1000;
  const detail = await client.runs.get(created.id);
  const cost = Number(detail.totalCostUsd);
  writeFileSync(join(HERE, "raw", TIER, `batch_${batch[0]!.id}-${batch[batch.length - 1]!.id}.json`), JSON.stringify({ books: batch.map((b) => b.id), wall, status, error, text, run: detail }, null, 1));
  const parsed = parse(text, batch);
  batch.forEach((b, i) => {
    const p = parsed[i];
    const rec = {
      book_id: b.id, tier: TIER, provider: "browser-use", model: MODEL, effort: "-",
      started: new Date(t0).toISOString(),
      status: p ? p.status : status === "cut_short" ? "error" : "unparsed",
      error: p ? null : error ?? "no line for this book",
      response_id: created.id,
      wall_s: Math.round((wall / batch.length) * 10) / 10, batch_wall_s: Math.round(wall),
      usage: { input: Math.round(detail.totalInputTokens / batch.length), output: Math.round(detail.totalOutputTokens / batch.length) },
      searches: {}, cost_tokens: cost / batch.length, cost_search: 0, cost: cost / batch.length, batch_cost: cost,
      estimate: p && p.status === "completed"
        ? { estimatedPriceUSD: p.goodShip ?? p.total, totalUSD: p.total, goodUSD: p.good, goodShipUSD: p.goodShip, line: p.line }
        : null,
    };
    appendFileSync(join(HERE, "results_bookfinder_v2.jsonl"), JSON.stringify(rec) + "\n");
    console.log(`${b.id} ${rec.status} ${p?.line ?? error ?? ""}`);
  });
  console.log(`[batch ${k}] ${status} in ${wall.toFixed(0)}s, $${cost.toFixed(4)}`);
}

const batches: Book[][] = [];
for (let i = 0; i < books.length; i += BATCH) batches.push(books.slice(i, i + BATCH));
console.log(`${books.length} books in ${batches.length} batches of ≤${BATCH}, ${PARALLEL} at a time`);
let next = 0;
await Promise.all(Array.from({ length: Math.min(PARALLEL, batches.length) }, async () => {
  while (next < batches.length) {
    const k = next++;
    try { await runBatch(batches[k]!, k); } catch (err) { console.error(`[batch ${k}] failed: ${err}`); }
  }
}));
