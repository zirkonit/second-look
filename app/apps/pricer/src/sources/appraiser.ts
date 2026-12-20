/**
 * The three language-model appraisers: one prompt, three models and efforts
 * (the policy file names them). The prompt, the JSON schema and the call are
 * the ones the policy's benchmark used (`bench/run_bench.py`), because the
 * policy's bias corrections are only right for the figures this prompt
 * produces. Change the wording and the policy has to be refitted.
 *
 * One line is not the benchmark's: "Publisher: ...", after the title, when
 * the book's publisher is known. The first book list had no publisher, so
 * the benchmark could not name one. Thirty books run with and without the
 * line (`bench/publisher_test.py`) gave figures 0.98 ± 0.02 times as large
 * with it, so the corrections stand as fitted.
 */
import type { Entry } from "../../../../packages/shared/src/domain/types.ts";
import type { PolicyTier } from "../../../../packages/policy/src/policy.ts";
import { describeBook, type Appraisal, type Appraiser, type BookDescription } from "./types.ts";

const OPENAI_URL = "https://api.openai.com/v1/responses";
const POLL_MS = 5_000;
const DEADLINE_MS = 30 * 60_000;

/** Dollars per million tokens: [input, cached input, output], short and long context. */
const PRICES: Record<string, { short: [number, number, number]; long: [number, number, number] }> = {
  "gpt-6.1-terra": { short: [1.0, 0.05, 5.0], long: [2.0, 0.1, 7.5] },
  "gpt-6.1-sol": { short: [2.0, 0.1, 10.0], long: [4.0, 0.2, 15.0] },
  "gpt-6.2-sol": { short: [2.0, 0.1, 10.0], long: [4.0, 0.2, 15.0] }
};
const LONG_CONTEXT = 272_000;
const SEARCH_FEE = 0.01;

const SCHEMA = {
  type: "object",
  properties: {
    estimatedPriceUSD: { type: "number", description: "Single best estimate of fair market value in USD for the book itself, excluding shipping" },
    confidencePercent: { type: "integer", description: "Your confidence in this estimate, 0-100" },
    reasoning: { type: "string", description: "Brief reasoning including any market data found (2-5 sentences)" },
    sourcesFound: { type: "array", items: { type: "string" }, description: "URLs or source descriptions of comparable sales/listings found during web search" }
  },
  required: ["estimatedPriceUSD", "confidencePercent", "reasoning", "sourcesFound"],
  additionalProperties: false
};

function describe(book: BookDescription): string {
  const lines = [`Year: ${book.year ?? "unknown"}`];
  if (book.author) lines.push(`Author: ${book.author}`);
  lines.push(`Title: ${book.title}`);
  if (book.publisher) lines.push(`Publisher: ${book.publisher}`);
  if (book.isbn) lines.push(`ISBN: ${book.isbn}`);
  if (book.lccn) lines.push(`LCCN: ${book.lccn}`);
  // The benchmark's own line for its eight signed books.
  if (book.signed) lines.push("Notes: Signed copy");
  return lines.join("\n");
}

export function buildAppraisalPrompt(book: BookDescription): string {
  return `You are an expert book appraiser with access to web search. Search for actual comparable sales, current listings, and auction records for this book to ground your estimate in real market data.

${describe(book)}

Search AbeBooks, BookFinder, auction house records, VIALIBRI, and other antiquarian book sources to find actual asking prices or past sale prices for this title or comparable editions. Then provide your single best fair market value estimate in USD for the book itself, excluding shipping (assuming good condition for its age — no major damage, all pages present).

Include the specific market data you found in your reasoning.`;
}

type Json = Record<string, unknown>;

async function call(apiKey: string, method: "GET" | "POST", url: string, body?: unknown, tries = 6): Promise<Json> {
  let last = "no attempt";
  for (let attempt = 0; attempt < tries; attempt += 1) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, Math.min(5_000 * 2 ** (attempt - 1), 60_000)));
    let res: Response;
    try {
      res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        ...(body === undefined ? {} : { body: JSON.stringify(body) })
      });
    } catch (err) {
      last = `fetch failed: ${err instanceof Error ? err.message : String(err)}`;
      continue;
    }
    if (res.status === 429 || res.status >= 500) {
      last = `HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`;
      continue;
    }
    if (!res.ok) throw new Error(`OpenAI ${res.status}: ${(await res.text()).slice(0, 400)}`);
    return (await res.json()) as Json;
  }
  throw new Error(`OpenAI ${method} failed after ${tries} tries (${last})`);
}

function cost(model: string, usage: Json, searches: number): number {
  const prices = PRICES[model];
  const input = Number(usage["input_tokens"] ?? 0);
  const cached = Number((usage["input_tokens_details"] as Json | undefined)?.["cached_tokens"] ?? 0);
  const output = Number(usage["output_tokens"] ?? 0);
  if (!prices) return searches * SEARCH_FEE;
  const [pIn, pCached, pOut] = input > LONG_CONTEXT ? prices.long : prices.short;
  return ((input - cached) * pIn + cached * pCached + output * pOut) / 1e6 + searches * SEARCH_FEE;
}

export function createOpenAiAppraiser(config: { apiKey: string }): Appraiser {
  return {
    async appraise(entry: Entry, tier: PolicyTier): Promise<Appraisal> {
      if (!tier.model || !tier.effort) throw new Error(`policy source '${tier.name}' names no model`);
      const started = Date.now();
      // Background mode: a high-effort run can take minutes, and a dropped
      // connection must not lose a run that is still billing.
      let resp = await call(config.apiKey, "POST", OPENAI_URL, {
        model: tier.model,
        reasoning: { effort: tier.effort },
        tools: [{ type: "web_search" }],
        input: buildAppraisalPrompt(describeBook(entry)),
        text: { format: { type: "json_schema", name: "price_estimate", strict: true, schema: SCHEMA } },
        background: true,
        store: true
      }, 4);
      const id = String(resp["id"]);
      while (resp["status"] === "queued" || resp["status"] === "in_progress") {
        if (Date.now() - started > DEADLINE_MS) {
          await call(config.apiKey, "POST", `${OPENAI_URL}/${id}/cancel`).catch(() => undefined);
          throw new Error(`appraisal ${id} still ${String(resp["status"])} after ${DEADLINE_MS / 60_000} minutes; cancelled`);
        }
        await new Promise((r) => setTimeout(r, POLL_MS));
        resp = await call(config.apiKey, "GET", `${OPENAI_URL}/${id}`);
      }
      if (resp["status"] !== "completed") {
        throw new Error(`appraisal ${id} ended ${String(resp["status"])}: ${JSON.stringify(resp["error"] ?? resp["incomplete_details"] ?? null)}`);
      }

      let text: string | null = null;
      let searches = 0;
      for (const item of (resp["output"] as Json[] | undefined) ?? []) {
        if (item["type"] === "web_search_call") searches += 1;
        if (item["type"] === "message") {
          for (const part of (item["content"] as Json[] | undefined) ?? []) {
            if (part["type"] === "output_text" && typeof part["text"] === "string") text = part["text"];
          }
        }
      }
      if (text === null) throw new Error(`appraisal ${id} returned no text`);
      const parsed = JSON.parse(text) as { estimatedPriceUSD?: unknown; confidencePercent?: unknown; reasoning?: unknown; sourcesFound?: unknown };
      const estimate = typeof parsed.estimatedPriceUSD === "number" && parsed.estimatedPriceUSD > 0 ? parsed.estimatedPriceUSD : null;
      return {
        estimate,
        confidencePercent: typeof parsed.confidencePercent === "number" ? parsed.confidencePercent : null,
        reasoning: typeof parsed.reasoning === "string" ? parsed.reasoning : "",
        sources: Array.isArray(parsed.sourcesFound) ? parsed.sourcesFound.filter((s): s is string => typeof s === "string") : [],
        cost: cost(tier.model, (resp["usage"] as Json | undefined) ?? {}, searches),
        seconds: (Date.now() - started) / 1000,
        searches
      };
    }
  };
}
