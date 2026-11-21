/**
 * BookFinder tier, round 1: the agent in bookfinder_agent.ts on the benchmark
 * sample, all ten books in one batch.
 *
 *   node --experimental-strip-types --env-file=../app/.env bookfinder_bench.ts
 *
 * The agent returns prices but not cost, so after the batch this looks the
 * run up by its task text (all ten titles) and reads its totalCostUsd and
 * tokens, plus the browser-session and proxy charges. A batch's cost cannot
 * be split by book; each book is charged an equal tenth.
 *
 * Appends one line per book to results_bookfinder.jsonl in the record shape
 * run_bench.py writes, so report.py treats it as one more tier.
 */
import { readFileSync, appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Browser Use SDK is the app's copy: run `corepack pnpm install` in ../app first.
import { BrowserUse } from "../app/node_modules/browser-use-sdk/dist/v4.js";
import { createBookfinderBrowserUseProvider } from "./bookfinder_agent.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
// Optional args: a comma list of book ids, and a tier key for this batch.
//   ... bookfinder_bench.ts b01,b02,b03 bookfinder-bu-routed
const ONLY = process.argv[2] ? new Set(process.argv[2].split(",")) : null;
const TIER = process.argv[3] ?? "bookfinder-bu";
const MODEL = "minimax-m3"; // the agent's default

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

const books = parseCsv(readFileSync(join(HERE, "sample.csv"), "utf8")).filter(
  (b) => !ONLY || ONLY.has(b.book_id!)
);

// The same catalogue fields the LLM tiers see; nothing from the price columns.
const entries = books.map((b) => {
  const isbn = b.isbn && !b.isbn_note!.endsWith("fails") ? b.isbn! : null;
  const year = /^\d{4}$/.test(b.year ?? "") ? Number(b.year) : null;
  return {
    id: b.book_id!,
    title: b.title!,
    authors: b.author ? [b.author] : [],
    authorDisplay: b.author || null,
    isbn13: isbn && isbn.length === 13 ? isbn : null,
    isbn10: isbn && isbn.length === 10 ? isbn : null,
    publicationYear: year,
    publisher: null,
  };
});

const apiKey = process.env.BROWSER_USE_API_KEY;
if (!apiKey) throw new Error("BROWSER_USE_API_KEY not set (pass --env-file)");

const provider = createBookfinderBrowserUseProvider({ apiKey });
const client = new BrowserUse({ apiKey });

const probe = await provider.probe();
if (!probe.ok) throw new Error(`Browser Use probe failed: ${probe.reason}`);

const started = new Date();
const t0 = Date.now();
console.log(`[bookfinder] batch of ${entries.length} started ${started.toISOString()}`);
const results = await provider.priceBatch(entries);
const wallS = (Date.now() - t0) / 1000;

// Find our run: created after we started, task naming every title.
const listing = await client.runs.list({ limit: 25 });
const items: any[] = (listing as any).items ?? (listing as any).runs ?? (listing as any).data ?? [];
const run = items.find(
  (r) => new Date(r.createdAt) >= new Date(t0 - 5_000) && entries.every((e) => r.task?.includes(e.title))
);
let runCost: number | null = null, sessionCost = 0, detail: any = null, session: any = null;
if (run) {
  detail = await client.runs.get(run.id);
  runCost = Number(detail.totalCostUsd);
  try {
    session = await client.sessions.get(detail.sessionId);
    sessionCost = Number(session.browserCost ?? 0) + Number(session.proxyCost ?? 0);
  } catch (err) {
    console.warn(`[bookfinder] session lookup failed: ${err}`);
  }
} else {
  console.warn(`[bookfinder] could not find the run in runs.list; listing keys: ${Object.keys(listing as any)}`);
}

mkdirSync(join(HERE, "raw", TIER), { recursive: true });
writeFileSync(join(HERE, "raw", TIER, "batch.json"),
  JSON.stringify({ started, wallS, results, run: detail, session }, null, 1));

const total = runCost === null ? null : runCost + sessionCost;
const perBook = total === null ? null : total / entries.length;
for (const r of results) {
  const raw = r.result?.rawResult ?? {};
  const totalUSD = r.result?.amount ?? null;
  const goodUSD = typeof raw.goodItemPrice === "number" ? raw.goodItemPrice : null;
  const rec = {
    book_id: r.entryId,
    tier: TIER,
    provider: "browser-use",
    model: MODEL,
    effort: "-",
    started: started.toISOString(),
    status: r.infrastructureFailure ? "error" : "completed",
    error: r.error ?? null,
    response_id: detail?.id ?? null,
    wall_s: Math.round((wallS / entries.length) * 10) / 10,
    batch_wall_s: Math.round(wallS),
    usage: {
      input: detail ? Math.round(detail.totalInputTokens / entries.length) : null,
      output: detail ? Math.round(detail.totalOutputTokens / entries.length) : 0,
      batch_input: detail?.totalInputTokens ?? null,
      batch_output: detail?.totalOutputTokens ?? null,
    },
    searches: {},
    cost_tokens: runCost === null ? null : runCost / entries.length,
    cost_search: sessionCost / entries.length,
    cost: perBook,
    batch_cost: total,
    // Comparable to the LLM tiers' fair value excluding shipping: the cheapest
    // Good-or-better listing; the cheapest total with shipping is kept too.
    estimate: totalUSD === null ? null : { estimatedPriceUSD: goodUSD ?? totalUSD, totalUSD, goodUSD, line: raw.line ?? null },
  };
  appendFileSync(join(HERE, "results_bookfinder.jsonl"), JSON.stringify(rec) + "\n");
  console.log(`${rec.book_id} ${rec.status} ${r.error ?? ""} total=${totalUSD ?? "-"} good=${goodUSD ?? "-"}`);
}
console.log(`[bookfinder] wall ${wallS.toFixed(0)}s, run $${runCost}, session $${sessionCost.toFixed(4)}, per book $${perBook?.toFixed(4)}`);
