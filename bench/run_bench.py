# /// script
# requires-python = ">=3.11"
# dependencies = ["anthropic>=1.0", "requests>=2.31"]
# ///
"""Cost benchmark: every sampled book through every appraisal tier.

Each tier is one model at one reasoning effort, given web search and the
same appraisal prompt (`build_prompt` below). The prompt sees only the catalogue fields: never the
price from books.csv, its band or its weight.

    uv run run_bench.py --books b01 --configs all        # pilot
    uv run run_bench.py --books all --configs all        # resumes; skips done pairs
    uv run run_bench.py --report                          # cost table from results.jsonl

OpenAI tiers run in background mode and are polled, so xhigh/max runs that
take many minutes never hold an HTTP connection open. Claude tiers stream
through the Anthropic SDK and resume `pause_turn` up to MAX_CONTINUATIONS.

Costs are computed from the token usage each API reports and the list
prices below (fetched 2026-11-17), plus web-search fees. Raw responses are
kept under raw/ so every figure can be re-derived.
"""

from __future__ import annotations

import argparse
import csv
import json
import os
import sys
import threading
import time
import traceback
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

import requests

HERE = Path(__file__).resolve().parent
SAMPLE = HERE / "sample.csv"
RESULTS = HERE / "results.jsonl"
RAW = HERE / "raw"

# ---------------------------------------------------------------------------
# Tiers, in the order they were first run
# ---------------------------------------------------------------------------


@dataclass(frozen=True)
class Tier:
    key: str
    provider: str  # "openai" | "anthropic"
    model: str
    effort: str


TIERS = [
    Tier("luna6-low", "openai", "gpt-6-luna", "low"),
    Tier("luna6-medium", "openai", "gpt-6-luna", "medium"),
    Tier("haiku55-low", "anthropic", "claude-haiku-5-5", "low"),
    Tier("terra61-low", "openai", "gpt-6.1-terra", "low"),
    Tier("sol61-low", "openai", "gpt-6.1-sol", "low"),
    Tier("terra61-medium", "openai", "gpt-6.1-terra", "medium"),
    Tier("sol62-low", "openai", "gpt-6.2-sol", "low"),
    Tier("terra61-high", "openai", "gpt-6.1-terra", "high"),
    Tier("sol61-medium", "openai", "gpt-6.1-sol", "medium"),
    Tier("sol62-medium", "openai", "gpt-6.2-sol", "medium"),
    Tier("sol62-high", "openai", "gpt-6.2-sol", "high"),
    Tier("sol62-xhigh", "openai", "gpt-6.2-sol", "xhigh"),
    Tier("sol62-max", "openai", "gpt-6.2-sol", "max"),
    Tier("astra62-high", "openai", "gpt-6.2-astra", "high"),
    Tier("astra62-xhigh", "openai", "gpt-6.2-astra", "xhigh"),
    Tier("astra62-max", "openai", "gpt-6.2-astra", "max"),
    Tier("fable52-high", "anthropic", "claude-fable-5-2", "high"),
    Tier("fable52-xhigh", "anthropic", "claude-fable-5-2", "xhigh"),
    Tier("fable52-max", "anthropic", "claude-fable-5-2", "max"),
    # Round 2 (30-book panel): cheaper Claude tiers.
    Tier("haiku55-medium", "anthropic", "claude-haiku-5-5", "medium"),
    Tier("haiku55-high", "anthropic", "claude-haiku-5-5", "high"),
    Tier("haiku55-xhigh", "anthropic", "claude-haiku-5-5", "xhigh"),
    Tier("sonnet55-low", "anthropic", "claude-sonnet-5-5", "low"),
]
TIER_BY_KEY = {t.key: t for t in TIERS}

# ---------------------------------------------------------------------------
# List prices, USD per million tokens (fetched 2026-11-17)
#   OpenAI:    https://developers.openai.com/api/docs/pricing  (standard tier;
#              "long" applies when a request's input exceeds 272K tokens)
#   Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
#              (Haiku 5.5 "long" applies to prompts over 100K tokens)
# ---------------------------------------------------------------------------

OPENAI_PRICES = {  # model: (short, long), each (input, cached input, output)
    "gpt-6-luna": ((0.10, 0.01, 0.50), (0.20, 0.02, 0.75)),
    "gpt-6.1-terra": ((1.00, 0.05, 5.00), (2.00, 0.10, 7.50)),
    "gpt-6.1-sol": ((2.00, 0.10, 10.00), (4.00, 0.20, 15.00)),
    "gpt-6.2-sol": ((2.00, 0.10, 10.00), (4.00, 0.20, 15.00)),
    "gpt-6.2-astra": ((8.00, 0.40, 40.00), (16.00, 0.80, 60.00)),
}
OPENAI_LONG_CONTEXT = 272_000
OPENAI_SEARCH_FEE = 0.01  # $10 per 1k web_search calls; content tokens billed at model rates

ANTHROPIC_PRICES = {  # model: (short, long), each (input, 5m cache write, cache read, output)
    "claude-haiku-5-5": ((0.10, 0.125, 0.01, 0.50), (0.50, 0.625, 0.05, 2.50)),
    "claude-fable-5-2": ((8.00, 10.00, 0.20, 40.00), (8.00, 10.00, 0.20, 40.00)),
    "claude-sonnet-5-5": ((2.00, 2.50, 0.10, 10.00), (2.00, 2.50, 0.10, 10.00)),
}
HAIKU_LONG_CONTEXT = 100_000
ANTHROPIC_SEARCH_FEE = 0.01  # $10 per 1k searches; web fetch has no fee

# ---------------------------------------------------------------------------
# The appraisal prompt
# ---------------------------------------------------------------------------

SCHEMA = {
    "type": "object",
    "properties": {
        "estimatedPriceUSD": {"type": "number", "description": "Single best estimate of fair market value in USD for the book itself, excluding shipping"},
        "confidencePercent": {"type": "integer", "description": "Your confidence in this estimate, 0-100"},
        "reasoning": {"type": "string", "description": "Brief reasoning including any market data found (2-5 sentences)"},
        "sourcesFound": {"type": "array", "items": {"type": "string"}, "description": "URLs or source descriptions of comparable sales/listings found during web search"},
    },
    "required": ["estimatedPriceUSD", "confidencePercent", "reasoning", "sourcesFound"],
    "additionalProperties": False,
}

# Only these sample.csv columns may reach a model.
PROMPT_FIELDS = ("title", "author", "year", "isbn", "isbn_note", "lccn", "asin", "signed", "numbered")


def describe(book: dict) -> str:
    lines = [f"Year: {book['year'] or 'unknown'}"]
    if book["author"]:
        lines.append(f"Author: {book['author']}")
    lines.append(f"Title: {book['title']}")
    if book["isbn"] and not book["isbn_note"].endswith("fails"):
        lines.append(f"ISBN: {book['isbn']}")
    if book["lccn"]:
        lines.append(f"LCCN: {book['lccn']}")
    if book["asin"]:
        lines.append(f"ASIN: {book['asin']}")
    if book["signed"].strip().upper() == "TRUE":
        lines.append("Notes: Signed copy")
    if book["numbered"]:
        lines.append(f"Numbered copy: {book['numbered']}")
    return "\n".join(lines)


def build_prompt(book: dict) -> str:
    safe = {k: book[k] for k in PROMPT_FIELDS}
    return f"""You are an expert book appraiser with access to web search. Search for actual comparable sales, current listings, and auction records for this book to ground your estimate in real market data.

{describe(safe)}

Search AbeBooks, BookFinder, auction house records, VIALIBRI, and other antiquarian book sources to find actual asking prices or past sale prices for this title or comparable editions. Then provide your single best fair market value estimate in USD for the book itself, excluding shipping (assuming good condition for its age — no major damage, all pages present).

Include the specific market data you found in your reasoning."""


# ---------------------------------------------------------------------------
# OpenAI: Responses API, background mode
# ---------------------------------------------------------------------------

OPENAI_URL = "https://api.openai.com/v1/responses"
OPENAI_DEADLINE_S = 60 * 60


def _openai_headers() -> dict:
    return {"Authorization": f"Bearer {os.environ['OPENAI_API_KEY']}", "Content-Type": "application/json"}


def _openai_call(method: str, url: str, tries: int = 8, **kw) -> requests.Response:
    """One HTTP call, retried on 429/5xx and on dropped connections.

    A dropped connection while polling must never lose a background job:
    the job keeps running (and billing) on OpenAI's side whether or not we
    are still watching it."""
    for attempt in range(tries):
        try:
            r = requests.request(method, url, headers=_openai_headers(), **kw)
        except (requests.ConnectionError, requests.Timeout):
            time.sleep(min(5 * 2**attempt, 120))
            continue
        if r.status_code == 429 or r.status_code >= 500:
            time.sleep(min(15 * 2**attempt, 120))
            continue
        r.raise_for_status()
        return r
    raise RuntimeError(f"{method} {url} failed after {tries} tries")


def run_openai(tier: Tier, prompt: str, on_created=None, resume_id: str | None = None) -> dict:
    body = {
        "model": tier.model,
        "reasoning": {"effort": tier.effort},
        "tools": [{"type": "web_search"}],
        "input": prompt,
        "text": {"format": {"type": "json_schema", "name": "price_estimate", "strict": True, "schema": SCHEMA}},
        "background": True,
        "store": True,
    }
    t0 = time.time()
    if resume_id:
        # A job an earlier process created and lost track of: collect it
        # rather than paying for the same appraisal twice.
        resp = _openai_call("GET", f"{OPENAI_URL}/{resume_id}", timeout=60).json()
    else:
        resp = _openai_call("POST", OPENAI_URL, tries=4, json=body, timeout=120).json()
        if on_created:
            on_created(resp["id"])
    rid = resp["id"]
    while resp.get("status") in ("queued", "in_progress"):
        if time.time() - t0 > OPENAI_DEADLINE_S:
            _openai_call("POST", f"{OPENAI_URL}/{rid}/cancel", timeout=60)
            raise TimeoutError(f"{rid} still {resp.get('status')} after {OPENAI_DEADLINE_S}s; cancelled")
        time.sleep(5)
        resp = _openai_call("GET", f"{OPENAI_URL}/{rid}", timeout=60).json()
    # For a resumed job, time runs from the job's own creation.
    wall = (resp.get("completed_at") or time.time()) - resp["created_at"] if resume_id else time.time() - t0

    text = None
    searches = {"search": 0, "open_page": 0, "find_in_page": 0, "other": 0}
    for item in resp.get("output") or []:
        if item.get("type") == "web_search_call":
            kind = (item.get("action") or {}).get("type", "other")
            searches[kind if kind in searches else "other"] += 1
        if item.get("type") == "message":
            for c in item.get("content") or []:
                if c.get("type") == "output_text":
                    text = c.get("text")

    u = resp.get("usage") or {}
    inp = u.get("input_tokens", 0)
    cached = (u.get("input_tokens_details") or {}).get("cached_tokens", 0)
    out = u.get("output_tokens", 0)
    reasoning = (u.get("output_tokens_details") or {}).get("reasoning_tokens", 0)
    short, long_ = OPENAI_PRICES[tier.model]
    p_in, p_cached, p_out = long_ if inp > OPENAI_LONG_CONTEXT else short
    token_cost = ((inp - cached) * p_in + cached * p_cached + out * p_out) / 1e6
    calls = sum(searches.values())
    return {
        "status": resp.get("status"),
        "error": resp.get("error") or resp.get("incomplete_details"),
        "response_id": rid,
        "wall_s": round(wall, 1),
        "server_s": (resp.get("completed_at") or 0) - (resp.get("created_at") or 0) or None,
        "usage": {"input": inp, "cached_input": cached, "output": out, "reasoning": reasoning},
        "searches": searches,
        "cost_tokens": token_cost,
        # Billed per web_search call. Whether page opens count as calls is
        # not spelled out, so the headline counts every call (an upper
        # bound) and cost_search_only keeps the lower bound.
        "cost_search": calls * OPENAI_SEARCH_FEE,
        "cost_search_only": searches["search"] * OPENAI_SEARCH_FEE,
        "cost": token_cost + calls * OPENAI_SEARCH_FEE,
        "text": text,
        "raw": resp,
    }


# ---------------------------------------------------------------------------
# Anthropic: Messages API, streamed, pause_turn resumed
# ---------------------------------------------------------------------------

MAX_CONTINUATIONS = 10
_anthropic_client = None
_anthropic_lock = threading.Lock()


def _client():
    global _anthropic_client
    with _anthropic_lock:
        if _anthropic_client is None:
            import anthropic

            _anthropic_client = anthropic.Anthropic(max_retries=4, timeout=60 * 60)
        return _anthropic_client


def _claude_tools(model: str) -> list[dict]:
    # The dynamic-filtering versions need Fable/Opus/Sonnet; Haiku 5.5 takes the basic ones.
    if model.startswith("claude-haiku"):
        return [{"type": "web_search_20250305", "name": "web_search"},
                {"type": "web_fetch_20250910", "name": "web_fetch"}]
    return [{"type": "web_search_20260209", "name": "web_search"},
            {"type": "web_fetch_20260209", "name": "web_fetch"}]


def run_anthropic(tier: Tier, prompt: str) -> dict:
    client = _client()
    messages: list = [{"role": "user", "content": prompt}]
    # No server-side `fallbacks`: a refusal must show up as a refusal here,
    # not be silently re-run (and billed) on a different model.
    params = dict(
        model=tier.model,
        max_tokens=128_000,
        output_config={"effort": tier.effort, "format": {"type": "json_schema", "schema": SCHEMA}},
        tools=_claude_tools(tier.model),
    )
    short, long_ = ANTHROPIC_PRICES[tier.model]
    t0 = time.time()
    rounds, raws = [], []
    final = None
    for _ in range(MAX_CONTINUATIONS + 1):
        with client.messages.stream(messages=messages, **params) as stream:
            msg = stream.get_final_message()
        raws.append(msg.to_dict())
        u = msg.usage
        stu = getattr(u, "server_tool_use", None)
        rnd = {
            "input": u.input_tokens or 0,
            "cache_write": u.cache_creation_input_tokens or 0,
            "cache_read": u.cache_read_input_tokens or 0,
            "output": u.output_tokens or 0,
            "web_search": getattr(stu, "web_search_requests", 0) or 0 if stu else 0,
            "web_fetch": getattr(stu, "web_fetch_requests", 0) or 0 if stu else 0,
        }
        prompt_len = rnd["input"] + rnd["cache_write"] + rnd["cache_read"]
        long_ctx = tier.model.startswith("claude-haiku") and prompt_len > HAIKU_LONG_CONTEXT
        p_in, p_w, p_r, p_out = long_ if long_ctx else short
        rnd["long_context"] = long_ctx
        rnd["cost_tokens"] = (rnd["input"] * p_in + rnd["cache_write"] * p_w
                              + rnd["cache_read"] * p_r + rnd["output"] * p_out) / 1e6
        rounds.append(rnd)
        final = msg
        if msg.stop_reason != "pause_turn":
            break
        messages = [{"role": "user", "content": prompt}, {"role": "assistant", "content": msg.content}]
    wall = time.time() - t0

    text = None
    for block in final.content:
        if block.type == "text":
            text = block.text  # with output_config.format the last text block is the JSON
    tot = {k: sum(r[k] for r in rounds) for k in ("input", "cache_write", "cache_read", "output", "web_search", "web_fetch")}
    token_cost = sum(r["cost_tokens"] for r in rounds)
    search_cost = tot["web_search"] * ANTHROPIC_SEARCH_FEE
    status = {"end_turn": "completed", "refusal": "refused", "max_tokens": "incomplete",
              "pause_turn": "incomplete"}.get(final.stop_reason, final.stop_reason)
    return {
        "status": status,
        "error": None if status == "completed" else {"stop_reason": final.stop_reason,
                                                     "stop_details": getattr(final, "stop_details", None) and final.stop_details.to_dict()},
        "response_id": final.id,
        "wall_s": round(wall, 1),
        "server_s": None,
        "usage": tot | {"rounds": len(rounds), "long_context_rounds": sum(r["long_context"] for r in rounds)},
        "searches": {"search": tot["web_search"], "fetch": tot["web_fetch"]},
        "cost_tokens": token_cost,
        "cost_search": search_cost,
        "cost_search_only": search_cost,
        "cost": token_cost + search_cost,
        "text": text,
        "raw": raws,
    }


# ---------------------------------------------------------------------------
# Driver
# ---------------------------------------------------------------------------

_write_lock = threading.Lock()


def load_books() -> list[dict]:
    return list(csv.DictReader(SAMPLE.open(encoding="utf-8")))


def done_pairs() -> set[tuple[str, str]]:
    if not RESULTS.exists():
        return set()
    out = set()
    for line in RESULTS.read_text().splitlines():
        rec = json.loads(line)
        if rec.get("status") == "completed" and rec.get("estimate") is not None:
            out.add((rec["book_id"], rec["tier"]))
    return out


PENDING = HERE / "pending_openai.jsonl"  # every background job id, written the moment it exists


def _pending_id(book_id: str, tier_key: str) -> str | None:
    """The newest job for this pair that never made it into a results file."""
    if not PENDING.exists():
        return None
    recorded = set()
    for p in HERE.glob("results*.jsonl"):
        for line in p.read_text().splitlines():
            recorded.add(json.loads(line).get("response_id"))
    ids = [json.loads(l)["response_id"] for l in PENDING.read_text().splitlines()
           if json.loads(l)["book_id"] == book_id and json.loads(l)["tier"] == tier_key]
    ids = [i for i in ids if i not in recorded]
    return ids[-1] if ids else None


def run_one(book: dict, tier: Tier) -> dict:
    prompt = build_prompt(book)
    started = datetime.now(timezone.utc).isoformat()

    def note_created(rid: str) -> None:
        with _write_lock:
            with PENDING.open("a", encoding="utf-8") as f:
                f.write(json.dumps({"book_id": book["book_id"], "tier": tier.key, "response_id": rid,
                                    "created": datetime.now(timezone.utc).isoformat()}) + "\n")

    try:
        if tier.provider == "openai":
            res = run_openai(tier, prompt, on_created=note_created,
                             resume_id=_pending_id(book["book_id"], tier.key))
        else:
            res = run_anthropic(tier, prompt)
    except Exception as e:  # recorded, not retried here; rerun resumes
        res = {"status": "error", "error": f"{type(e).__name__}: {e}", "raw": None,
               "trace": traceback.format_exc(limit=3), "cost": None, "text": None}
    estimate = None
    if res.get("text"):
        try:
            estimate = json.loads(res["text"])
        except json.JSONDecodeError:
            res["status"] = "unparsed"
    raw = res.pop("raw", None)
    if raw is not None:
        path = RAW / tier.key / f"{book['book_id']}.json"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(raw, ensure_ascii=False, indent=1, default=str))
    rec = {"book_id": book["book_id"], "tier": tier.key, "provider": tier.provider,
           "model": tier.model, "effort": tier.effort, "started": started,
           "prompt": prompt, **{k: v for k, v in res.items() if k != "text"}, "estimate": estimate}
    with _write_lock:
        with RESULTS.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec, ensure_ascii=False, default=str) + "\n")
    return rec


def select(spec: str, universe: list[str]) -> list[str]:
    if spec == "all":
        return universe
    picked = [s.strip() for s in spec.split(",") if s.strip()]
    unknown = [p for p in picked if p not in universe]
    if unknown:
        sys.exit(f"unknown: {unknown}; choose from {universe}")
    return picked


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--books", default="all")
    ap.add_argument("--configs", default="all")
    ap.add_argument("--openai-workers", type=int, default=12)
    ap.add_argument("--anthropic-workers", type=int, default=4)
    ap.add_argument("--report", action="store_true")
    ap.add_argument("--results", default="results.jsonl",
                    help="results file (one per concurrent process; the report reads results*.jsonl)")
    args = ap.parse_args()
    global RESULTS
    RESULTS = HERE / args.results
    if args.report:
        import report

        report.main()
        return

    # Keys may also live in bench/.env (KEY=value lines); the environment wins.
    env_file = HERE / ".env"
    if env_file.exists():
        for line in env_file.read_text().splitlines():
            k, sep, v = line.strip().partition("=")
            if sep and not k.startswith("#") and not os.environ.get(k.strip()):
                os.environ[k.strip()] = v.strip().strip('"').strip("'")

    books = load_books()
    book_ids = select(args.books, [b["book_id"] for b in books])
    tiers = [TIER_BY_KEY[k] for k in select(args.configs, [t.key for t in TIERS])]
    have_anthropic = bool(os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN"))
    if not have_anthropic and any(t.provider == "anthropic" for t in tiers):
        print("note: no ANTHROPIC_API_KEY / ANTHROPIC_AUTH_TOKEN; skipping Claude tiers", file=sys.stderr)
        tiers = [t for t in tiers if t.provider != "anthropic"]

    done = done_pairs()
    # Cheapest tiers first (TIERS runs roughly cheapest to costliest), so a
    # credit balance that runs out mid-run strands the max-effort tiers, not
    # the cheap ones.
    jobs = [(b, t) for t in tiers for b in books
            if b["book_id"] in book_ids and (b["book_id"], t.key) not in done]
    print(f"{len(jobs)} runs to do ({len(done)} already done)", flush=True)

    pools = {"openai": ThreadPoolExecutor(args.openai_workers),
             "anthropic": ThreadPoolExecutor(args.anthropic_workers)}
    futures = {pools[t.provider].submit(run_one, b, t): (b["book_id"], t.key) for b, t in jobs}
    total = 0.0
    for n, fut in enumerate(as_completed(futures), 1):
        rec = fut.result()
        cost = rec.get("cost")
        total += cost or 0
        est = (rec.get("estimate") or {}).get("estimatedPriceUSD")
        print(f"[{n}/{len(jobs)}] {rec['book_id']} {rec['tier']:<15} {rec['status']:<10} "
              f"{'$%.4f' % cost if cost is not None else '   n/a':>9}  {rec.get('wall_s', 0) or 0:>6.0f}s  "
              f"est={'$%.2f' % est if est is not None else '-'}   running total ${total:.2f}"
              + (f"   ERR {str(rec.get('error'))[:160]}" if rec["status"] not in ("completed",) else ""),
              flush=True)
    for p in pools.values():
        p.shutdown()


if __name__ == "__main__":
    main()
