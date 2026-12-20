/**
 * Price a list of books, or one book, with the learned policy: the same
 * cascade, policy file, prompts and sources as the app, on books given as
 * catalogue fields instead of photographs.
 *
 *   node --experimental-strip-types --env-file-if-exists=.env scripts/price-books.ts books.csv
 *   node --experimental-strip-types --env-file-if-exists=.env scripts/price-books.ts \
 *        --title "The Egyptians" --author "Cyril Aldred" --year 1984 --lccn 83-50637
 *
 * The list is a CSV with a `title` column and any of `book_id`, `author`,
 * `year`, `publisher`, `isbn`, `lccn`, `signed`. No other column is read.
 *
 *   --only b251,b252     only these ids
 *   --limit N            only the first N books
 *   --out FILE           where the results go (default: <list>.results.jsonl)
 *   --data DIR           where the run keeps its state (default: .data/lists/<list name>)
 *   --chunk N            books started together (default 30)
 *   --budget DOLLARS     stop starting new books once this much is spent
 *   --no-bookfinder      run without BookFinder (the policy then treats it as finding nothing)
 *   --bookfinder-only    do not run the policy: look every book up on BookFinder
 *   --parallel N         with --bookfinder-only: browser-agent runs at a time (default 2)
 *   --bookfinder-model M the Browser Use model that reads BookFinder. The default is the
 *                        benchmark's (minimax-m3), which the policy's BookFinder figures were
 *                        fitted on. Pass another only when Browser Use will not run that one.
 *   --dry-run            no calls and no keys: show what the sources would be told
 *
 * A run that is stopped can be started again with the same command: books
 * with a verdict are not asked about again, and a book that was half-way
 * resumes from the answers it already has.
 *
 * Keys: OPENAI_API_KEY (the appraisers) and BROWSER_USE_API_KEY (BookFinder),
 * from the environment or from .env.
 *
 * Every result line says how BookFinder was run (`bookfinder_agent`): the
 * model, or "off". A run's state directory remembers it, and the run will not
 * be continued under another setting.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SqliteStore } from "../packages/db/src/sqlite-store.ts";
import { loadPolicy, segmentOf } from "../packages/policy/src/policy.ts";
import {
  entryFor, lookupBooks, priceBooks, readBooks, type BookfinderResult, type BookResult, type ListedBook
} from "../apps/pricer/src/batch.ts";
import { buildAppraisalPrompt, createOpenAiAppraiser } from "../apps/pricer/src/sources/appraiser.ts";
import { BOOKFINDER_MODEL, bookfinderUrl, createBookfinder, modelAvailable } from "../apps/pricer/src/sources/bookfinder.ts";
import { describeBook } from "../apps/pricer/src/sources/types.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FLAGS = new Set(["--no-bookfinder", "--bookfinder-only", "--dry-run", "--signed", "--help"]);

function parseArgs(argv: string[]): { list: string | null; opt: Record<string, string>; flag: Set<string> } {
  const opt: Record<string, string> = {};
  const flag = new Set<string>();
  let list: string | null = null;
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i]!;
    if (FLAGS.has(a)) flag.add(a);
    else if (a.startsWith("--")) {
      const value = argv[i + 1];
      if (value === undefined) throw new Error(`${a} needs a value`);
      opt[a.slice(2)] = value;
      i += 1;
    } else if (list === null) list = a;
    else throw new Error(`unexpected argument '${a}'`);
  }
  return { list, opt, flag };
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const { list, opt, flag } = parseArgs(process.argv.slice(2));
if (flag.has("--help") || (!list && !opt["title"])) {
  console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0]!.replace(/^\/\*\*\n?/, "").replace(/^ \* ?/gm, ""));
  process.exit(list || opt["title"] ? 0 : 1);
}

// ---- the books -------------------------------------------------------------

let books: ListedBook[];
let name: string;
if (list) {
  const path = resolve(list);
  if (!existsSync(path)) fail(`No such list: ${path}`);
  books = readBooks(readFileSync(path, "utf8"));
  name = basename(path).replace(/\.csv$/i, "");
} else {
  const header = ["book_id", "title", "author", "year", "publisher", "isbn", "lccn", "signed"];
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const row = [opt["id"] ?? "book", opt["title"]!, opt["author"] ?? "", opt["year"] ?? "", opt["publisher"] ?? "", opt["isbn"] ?? "",
    opt["lccn"] ?? "", flag.has("--signed") ? "yes" : ""];
  books = readBooks(`${header.join(",")}\n${row.map(cell).join(",")}\n`);
  name = "one-book";
}
if (opt["only"]) {
  const only = new Set(opt["only"].split(",").map((s) => s.trim()));
  books = books.filter((book) => only.has(book.id));
}
if (opt["limit"]) books = books.slice(0, Number(opt["limit"]));
if (books.length === 0) fail("No books to price.");

const policy = loadPolicy();
const nowIso = () => new Date().toISOString();
const agentModel = opt["bookfinder-model"] ?? BOOKFINDER_MODEL;

/** A BookFinder agent that is known to be runnable, or an explanation and exit. */
async function readyBookfinder(apiKey: string) {
  const bookfinder = createBookfinder({ apiKey, model: agentModel as never });
  const probe = await bookfinder.probe();
  if (!probe.ok) fail(`Browser Use refused the key: ${probe.reason}`);
  const model = await modelAvailable({ apiKey, model: agentModel });
  if (!model.ok) {
    fail(
      `Browser Use will not run the BookFinder agent on '${agentModel}': ${model.reason}\n` +
        (agentModel === BOOKFINDER_MODEL
          ? "That is the default: the model the benchmark's BookFinder figures came from.\n" +
            "Pass the model you were told to use with --bookfinder-model. Do not pick one yourself."
          : "Stop and report this. Do not pick another model yourself.")
    );
  }
  if (agentModel !== BOOKFINDER_MODEL) {
    console.warn(
      `[bookfinder] WARNING: running the agent on '${agentModel}', not the benchmark's '${BOOKFINDER_MODEL}'. ` +
        "Its figures are not the ones the policy was fitted on."
    );
  }
  return bookfinder;
}

// ---- dry run: what would be said, and to whom first ---------------------------

if (flag.has("--dry-run")) {
  console.log(`${books.length} book(s). Policy '${policy.file.name}' of ${policy.file.generated}, fitted on ${policy.file.fittedOn} books.\n`);
  for (const book of books.slice(0, 5)) {
    const described = describeBook(entryFor(book, nowIso()));
    const segment = segmentOf({ isbn: described.isbn, year: described.year });
    const first = policy.next(segment, []);
    console.log(`${book.id}: segment ${segment}; first asked: ${first.action === "ask" ? first.tiers.map((t) => t.name).join(" + ") : "nothing"}`);
    console.log(`  BookFinder page: ${bookfinderUrl(described)}`);
    console.log(buildAppraisalPrompt(described).split("\n\n")[1]!.replace(/^/gm, "  | "));
  }
  if (books.length > 5) console.log(`\n... and ${books.length - 5} more.`);
  process.exit(0);
}

// ---- BookFinder alone ---------------------------------------------------------

if (flag.has("--bookfinder-only")) {
  const key = process.env.BROWSER_USE_API_KEY;
  if (!key) fail("BROWSER_USE_API_KEY is not set.");
  const out = resolve(opt["out"] ?? (list ? `${resolve(list).replace(/\.csv$/i, "")}.bookfinder.jsonl` : "one-book.bookfinder.jsonl"));
  const have = new Set<string>();
  if (existsSync(out)) {
    for (const line of readFileSync(out, "utf8").split("\n").filter(Boolean)) {
      const r = JSON.parse(line) as BookfinderResult;
      if (r.status !== "failed") have.add(r.book_id); // a failed lookup is asked again
    }
  }
  const todo = books.filter((book) => !have.has(book.id));
  console.log(`[bookfinder] ${books.length} book(s), ${have.size} already answered in ${out}, ${todo.length} to look up`);
  const bookfinder = await readyBookfinder(key);
  let spent = 0;
  const results = await lookupBooks(bookfinder, todo, {
    parallel: opt["parallel"] ? Number(opt["parallel"]) : 2,
    onResult(r) {
      spent += r.cost;
      appendFileSync(out, JSON.stringify({ ...r, bookfinder_agent: agentModel }) + "\n");
      console.log(`${r.book_id} ${r.status}${r.delivered !== null ? ` $${r.delivered.toFixed(2)} delivered` : ""}${r.error ? ` (${r.error})` : ""}  ${r.title.slice(0, 50)}`);
    }
  });
  const count = (s: string) => results.filter((r) => r.status === s).length;
  console.log(
    `[bookfinder] done: ${count("priced")} priced, ${count("no_good_copy")} with no good copy, ${count("not_found")} not found, ` +
      `${count("failed")} failed; $${spent.toFixed(2)} spent. Results: ${out}`
  );
  process.exit(0);
}

// ---- the policy -----------------------------------------------------------------

const openaiKey = process.env.OPENAI_API_KEY;
if (!openaiKey) fail("OPENAI_API_KEY is not set: the appraisers are the policy's first calls.");
const browserUseKey = process.env.BROWSER_USE_API_KEY;
if (!browserUseKey && !flag.has("--no-bookfinder")) {
  fail("BROWSER_USE_API_KEY is not set. The policy asks BookFinder about roughly one book in eight; pass --no-bookfinder to run without it.");
}
const bookfinder = browserUseKey && !flag.has("--no-bookfinder") ? await readyBookfinder(browserUseKey) : null;
const bookfinderAgent = bookfinder ? agentModel : "off";

const dataDir = resolve(opt["data"] ?? resolve(ROOT, ".data/lists", name));
mkdirSync(dataDir, { recursive: true });
// One run, one way of asking BookFinder: answers gathered under two settings must not be mixed.
const runFile = resolve(dataDir, "run.json");
if (existsSync(runFile)) {
  const earlier = JSON.parse(readFileSync(runFile, "utf8")) as { bookfinder_agent: string };
  if (earlier.bookfinder_agent !== bookfinderAgent) {
    fail(
      `This run was started with BookFinder '${earlier.bookfinder_agent}' and would now continue with '${bookfinderAgent}'.\n` +
        `Use the same setting, or another --data directory for a separate run (state: ${dataDir}).`
    );
  }
} else {
  writeFileSync(runFile, JSON.stringify({ bookfinder_agent: bookfinderAgent, policy: policy.file.generated, started: nowIso() }, null, 1) + "\n");
}
const store = new SqliteStore(resolve(dataDir, "second-look.sqlite"));
const out = resolve(opt["out"] ?? (list ? `${resolve(list).replace(/\.csv$/i, "")}.results.jsonl` : resolve(dataDir, "results.jsonl")));

console.log(
  `[list] ${books.length} book(s). Policy '${policy.file.name}' of ${policy.file.generated}. ` +
    `State in ${dataDir}; results in ${out}.` + (bookfinder ? "" : " BookFinder is OFF.")
);

function write(results: BookResult[]): void {
  writeFileSync(out, results.filter((r) => r.verdict !== "pending")
    .map((r) => JSON.stringify({ ...r, bookfinder_agent: bookfinderAgent })).join("\n") + "\n");
}

const summary = await priceBooks(
  store,
  { policy, appraiser: createOpenAiAppraiser({ apiKey: openaiKey }), bookfinder },
  books,
  {
    chunk: opt["chunk"] ? Number(opt["chunk"]) : 30,
    budget: opt["budget"] ? Number(opt["budget"]) : null,
    onProgress: write
  }
);

const results = readFileSync(out, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line) as BookResult);
const count = (v: string) => results.filter((r) => r.verdict === v).length;
console.log(
  `[list] ${summary.settled} of ${summary.books} settled: ${count("shelf")} shelved, ${count("set_aside")} set aside, ` +
    `${count("unpriced")} unpriced; $${summary.spent.toFixed(2)} spent` +
    (summary.settled ? ` ($${(summary.spent / summary.settled).toFixed(3)} a book)` : "") +
    (summary.stoppedForBudget ? "; stopped at the budget" : "") + `. Results: ${out}`
);
if (books.length === 1 && results[0]) console.log(JSON.stringify(results[0], null, 2));
process.exit(0);
