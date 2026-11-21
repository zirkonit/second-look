"""Summarise results.jsonl: cost, time and search effort per tier.

The library-wide projection weights each book by its stratum weight from
sample.csv, so the over-sampled expensive tail counts only as much as it
occurs in books.csv. Writes report.md next to this file and prints it.
"""

from __future__ import annotations

import csv
import json
import math
import statistics as st
from pathlib import Path

HERE = Path(__file__).resolve().parent

# Tiers stopped on purpose; their finished runs still count as data.
DROPPED = {
    "fable52-max": "stopped after two books (b02 $16.63, b03 $11.46): about 94% of the cost "
                   "was re-read search and fetch input, and the estimates matched far cheaper tiers.",
}


def load() -> tuple[dict, dict]:
    books = {b["book_id"]: b for b in csv.DictReader((HERE / "sample.csv").open(encoding="utf-8"))}
    latest: dict[tuple[str, str], dict] = {}
    lines = [ln for p in sorted(HERE.glob("results*.jsonl")) for ln in p.read_text().splitlines()]
    for line in lines:
        rec = json.loads(line)
        key = (rec["book_id"], rec["tier"])
        # A completed run beats any earlier failure of the same pair.
        if key not in latest or rec.get("status") == "completed":
            latest[key] = rec
    return books, latest


def main() -> None:
    import run_bench

    books, latest = load()
    n_library = sum(float(b["weight"]) for b in books.values())
    lines = ["| tier | model | effort | done | mean $/book | median | max | weighted $/book | "
             f"projected $ for {n_library:.0f} books | mean min/book | searches/book | out tok/book |",
             "|---|---|---|---|---|---|---|---|---|---|---|---|"]
    agree = ["| tier | median abs log2(est/ref) | within 2x of ref |", "|---|---|---|"]
    # Tiers outside run_bench (BookFinder via Browser Use) lead the table.
    extra = {}
    for (_, k), r in latest.items():
        if k not in run_bench.TIER_BY_KEY:
            extra[k] = run_bench.Tier(k, r["provider"], r["model"], r["effort"])
    for t in [*extra.values(), *run_bench.TIERS]:
        recs = [r for (b, k), r in latest.items() if k == t.key]
        ok = [r for r in recs if r.get("status") == "completed" and r.get("cost") is not None]
        if not recs:
            continue
        # A BookFinder batch is billed whether or not a book gets priced, so
        # its cost per book counts the misses; LLM tiers count finished runs.
        billed = [r for r in recs if r.get("cost") is not None] if t.provider == "browser-use" else ok
        costs = [r["cost"] for r in billed]
        if ok:
            w = [float(books[r["book_id"]]["weight"]) for r in billed]
            wmean = sum(c * wi for c, wi in zip(costs, w)) / sum(w)
            mins = st.mean(r["wall_s"] for r in billed) / 60
            srch = st.mean(sum(v for v in r["searches"].values()) for r in billed)
            outt = st.mean(r["usage"]["output"] for r in billed)
            lines.append(f"| {t.key} | {t.model} | {t.effort} | {len(ok)}/{len(recs)} | "
                         f"{st.mean(costs):.4f} | {st.median(costs):.4f} | {max(costs):.4f} | "
                         f"{wmean:.4f} | {wmean * n_library:,.0f} | {mins:.1f} | {srch:.1f} | {outt:,.0f} |")
            ratios = []
            for r in ok:
                est = (r.get("estimate") or {}).get("estimatedPriceUSD")
                ref = float(books[r["book_id"]]["price"])
                if est and est > 0:
                    ratios.append(abs(math.log2(est / ref)))
            if ratios:
                agree.append(f"| {t.key} | {st.median(ratios):.2f} | "
                             f"{sum(x <= 1 for x in ratios)}/{len(ratios)} |")
        else:
            lines.append(f"| {t.key} | {t.model} | {t.effort} | 0/{len(recs)} | | | | | | | | |")

    # Every attempt was billed, not just the latest per pair; per-book
    # BookFinder records each carry a tenth of their batch.
    spend: dict[str, float] = {}
    for p in sorted(HERE.glob("results*.jsonl")):
        for ln in p.read_text().splitlines():
            r = json.loads(ln)
            spend[r["provider"]] = spend.get(r["provider"], 0.0) + (r.get("cost") or 0.0)
    failures = [r for r in latest.values()
                if r.get("status") != "completed" and r["tier"] not in DROPPED]
    out = ["# Appraisal-tier cost benchmark", "",
           f"{len(books)} books, stratified by price band; weights project to {n_library:.0f} books.",
           "Cost = tokens at list price + $0.01 per web search call (OpenAI: every web_search_call, "
           "including page opens; an upper bound).",
           "BookFinder rows: one Browser Use batch each, its totalCostUsd split evenly over the books "
           "in it, priced or not; `done` counts books priced. bookfinder-bu holds all ten books; "
           "bookfinder-bu-routed holds the seven a fixed routing would send to BookFinder (an ISBN or "
           "published after 1950). Minutes are batch wall time divided by batch size.",
           "", *lines, "",
           "## Agreement with the books.csv reference price (not ground truth)", "", *agree,
           "", "## Recorded spend (every attempt, including failures)", "",
           *[f"- {k}: ${v:,.2f}" for k, v in sorted(spend.items())],
           "- Not recorded: OpenAI jobs whose poll connection dropped before the "
           "pending-id fix, Claude runs cut off when the credit ran out, and four "
           "Fable xhigh runs abandoned when the process was stopped to drop Fable max.",
           "", "## Dropped tiers", "",
           *[f"- {k}: {v}" for k, v in DROPPED.items()]]
    if failures:
        out += ["", "## Unfinished runs", ""]
        out += [f"- {r['book_id']} {r['tier']}: {r['status']} {str(r.get('error'))[:200]}" for r in failures]
    text = "\n".join(out) + "\n"
    (HERE / "report.md").write_text(text)
    print(text)


if __name__ == "__main__":
    main()
