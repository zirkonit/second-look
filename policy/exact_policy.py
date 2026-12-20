# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy>=1.26"]
# ///
"""The policy refit to predict a book's value itself, on every book with a figure.

The policy in the app is paid for FOPAL's price: half the value in whole
dollars below $30, the value itself from $30. Here the target is the value at
every price, loss |estimate - V| in dollars, and the fit uses every book any
source has been asked about:

  the panel           250 books, every candidate source (em_cascade.load)
  the rehearsal run   100 books drawn from the next 500 and priced by the
                      policy on December 3, 2026: the appraisers the policy
                      chose to ask, a BookFinder lookup for every unsigned
                      book (the live agent, bu-4.0-mini), the books.csv price
  the expert's prices 56 of those 100: the lowest asking price with shipping
                      that she found by hand, as one more annotator

Sources on the 100 books were asked adaptively. Which were asked depended only
on figures already seen, so the missing ones are ignorable for a likelihood
fit (missing at random); EM uses what is there.

Policies compared, each solved for the same four sources:

  A   FOPAL prices, 250 books          the policy in the app, refit here
  A2  FOPAL prices, 350 books          new data, old target
  B   exact prices, 250 books          new target, old data
  C   exact prices, 350 books          new target, new data; BookFinder at the
                                       benchmark agent's cost and answer rate
  D   exact prices, 350 books          as C, BookFinder at the live agent's
                                       cost and answer rate

Scoring is 10-fold cross-validation on the panel, the only books on which
every source ran: a policy's parameters come from the other folds (plus the
100 books for the 350-book fits), the held-out book is replayed through its
recorded figures, and the policy is scored against the posterior from every
source under the same fold's fit on the same books (250 or 350). The two fits
differ by a few percent on the scale of value itself, so a policy is compared
only with another fit on the same books.

    uv run exact_policy.py              # exact/report.md, exact/policy_exact*.json
    uv run exact_policy.py --no-hand    # without the expert's prices
"""

from __future__ import annotations

import argparse
import csv
import json
import math
import os
import sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass, replace
from datetime import datetime, timezone
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import em_cascade as E

HERE = Path(__file__).resolve().parent
RUN = E.BENCH / "raw" / "next500-random100"
STUDY = HERE.parent / "study"
OUT = HERE / "exact"
MENU = [E.BF_TIER, "sol61-low", "terra61-medium", "sol62-high"]
LLM = [n for n in MENU if n != E.BF_TIER]
HAND = "n_hand"  # the expert's lowest asking price with shipping, found by hand
MODELS = {
    "terra61-medium": {"model": "gpt-6.1-terra", "effort": "medium"},
    "sol61-low": {"model": "gpt-6.1-sol", "effort": "low"},
    "sol62-high": {"model": "gpt-6.2-sol", "effort": "high"},
}
BANDS = [(0, 10), (10, 30), (30, 100), (100, 1e9)]


@dataclass(frozen=True)
class Variant:
    key: str
    label: str
    rule: str  # fopal | exact
    data: str  # 250 | 350
    bf: str    # bench | live: whose BookFinder cost and answer rate the plan assumes


VARIANTS = [
    Variant("A", "FOPAL prices, 250 books (the policy in the app)", "fopal", "250", "bench"),
    Variant("A2", "FOPAL prices, 350 books", "fopal", "350", "bench"),
    Variant("B", "exact prices, 250 books", "exact", "250", "bench"),
    Variant("C", "exact prices, 350 books", "exact", "350", "bench"),
    Variant("D", "exact prices, 350 books, BookFinder as the live agent", "exact", "350", "live"),
]


# ---------------------------------------------------------------------------
# Data
# ---------------------------------------------------------------------------


def jsonl(path: Path) -> list[dict]:
    return [json.loads(ln) for ln in path.read_text().splitlines() if ln.strip()]


def load_all(hand: bool = True) -> tuple[E.Data, list[str], list[str]]:
    """The panel and the 100 rehearsal books in one Data. Returns it with the
    panel's ids and the new books' ids."""
    d = E.load()
    panel = list(d.books)
    rows = {r["book_id"]: r for r in csv.DictReader((E.BENCH / "sample_next500.csv").open(encoding="utf-8"))}
    new, signed = [], set()
    for r in jsonl(RUN / "policy.results.jsonl"):
        b, s = r["book_id"], rows[r["book_id"]]
        isbn = bool(s["isbn"]) and not s["isbn_note"].endswith("fails")
        year = int(s["year"]) if s["year"].isdigit() else None
        g = "isbn" if isbn else ("modern" if year is None or year >= 1950 else "old")
        assert g == r["segment"], (b, g, r["segment"])
        new.append(b)
        d.books.append(b)
        d.title[b] = s["title"]
        d.seg[b] = g
        d.eligible[b] = isbn or year is None or year >= 1950
        d.band[b] = (s["band"], float(s["band_size"]))
        d.obs[(b, "reference")] = float(s["price"])
        if r["signed"]:
            signed.add(b)
        for a in r["asked"]:
            if a.get("skipped"):
                continue
            if a["source"] == E.BF_TIER:
                d.cost[(b, E.BF_TIER)] = float(a["cost"])
                if a.get("value"):
                    d.ceiling[b] = float(a["value"])
            else:
                assert a["source"] in d.llm_tiers, a["source"]
                d.cost[(b, a["source"])] = float(a["cost"])
                if a.get("value") and a["value"] > 0:
                    d.obs[(b, a["source"])] = float(a["value"])
    # The lookups made beside the policy for the books on which it had not
    # asked BookFinder. A signed copy has no ceiling in a listing of ordinary
    # copies (the app does not ask), so those three lookups are left out.
    for r in jsonl(RUN / "bookfinder.results.jsonl"):
        b = r["book_id"]
        if b in signed:
            continue
        assert (b, E.BF_TIER) not in d.cost, b
        d.cost[(b, E.BF_TIER)] = float(r["cost"])
        if r["status"] == "priced" and r.get("delivered"):
            d.ceiling[b] = float(r["delivered"])
    if hand:
        for r in csv.DictReader((HERE.parent / "comparison-by-shelf.csv").open(encoding="utf-8")):
            if r["bookfinder"] == "no bookfinder" and r["expert price"]:
                d.obs[(r["book_id"], HAND)] = float(r["expert price"])
        for r in csv.DictReader((STUDY / "e_session_44.csv").open(encoding="utf-8")):
            if r["n_hand_asking_price"]:
                d.obs[(r["book_id"], HAND)] = float(r["n_hand_asking_price"])
    # Both samples are stratified on the same segment x price-band strata, so
    # each book stands for its stratum's library books over the pooled count.
    d.weight = E.sub_weights(d, d.books)
    return d, panel, new


# ---------------------------------------------------------------------------
# Policies
# ---------------------------------------------------------------------------


def bookfinder_plan(dv: E.Data, f: E.Fit, books: list[str]) -> tuple[float, dict[str, float]]:
    """BookFinder's mean cost a book and its chance of a genuine ceiling by
    segment, from the lookups one agent made (the books given)."""
    cs = [(dv.cost[(b, E.BF_TIER)], dv.weight[b]) for b in books if (b, E.BF_TIER) in dv.cost]
    return sum(c * w for c, w in cs) / sum(w for _, w in cs), E.class_hits(dv, f, books)


def build(v: Variant, dv: E.Data, f: E.Fit, train: list[str], panel: set[str]):
    """The variant's policy for each segment: (policies, priors, tiers, hits)."""
    pri = {g: E.class_prior(dv, f, train, g) for g in E.SEGS}
    agent = [b for b in train if (b in panel) == (v.bf == "bench")]
    bf_cost, hits = bookfinder_plan(dv, f, agent)
    cands = E.candidates(dv, f, train, 0.0)
    for g in E.SEGS:
        cands[g][E.BF_TIER] = replace(cands[g][E.BF_TIER], cost=bf_cost)
    E.set_rule(v.rule)
    pols = {g: E.solve(E.with_hit(E.tiers_for(cands[g], MENU), hits[g]), pri[g][1], f.rho) for g in E.SEGS}
    return pols, pri, cands, hits


def spend(v: Variant, dv: E.Data, pol: E.Policy, b: str, path: list[str]) -> tuple[float, int]:
    """What a replayed path cost, and how many of its appraiser calls bought
    nothing because that appraiser never ran on the book."""
    plan = {t.name: t.cost for t in pol.tiers}
    spent, blank = 0.0, 0
    for step in path:
        name = step.split(" ")[0]
        if name == E.BF_TIER and v.bf == "live":
            spent += plan[name]
        else:
            spent += dv.cost.get((b, name), plan[name])
        blank += name != E.BF_TIER and step.endswith("(none)")
    return spent, blank


def losses(val: float, ref: np.ndarray) -> tuple[float, float, float]:
    """Against a referee's posterior: dollars off the value, dollars off
    FOPAL's price, and log error."""
    v = np.exp(E.GRID)
    return (float(ref @ np.abs(val - v)),
            float(ref @ np.abs(E.price(val, "fopal") - E.price(v, "fopal"))),
            float(ref @ np.abs(math.log(val) - E.GRID)))


def fold(args):
    test, hand = args
    d250 = E.load()
    d350, panel, new = load_all(hand)
    pset, held, o = set(panel), set(test), E.Opts()
    train250 = [b for b in panel if b not in held]
    train350 = train250 + new
    ctx = {"250": (d250, E.em(d250, train250, o), train250), "350": (d350, E.em(d350, train350, o), train350)}
    built = {v.key: build(v, *ctx[v.data], pset) for v in VARIANTS}
    E.set_rule("exact")  # replays return the value estimate; each loss names its own rule
    f350 = ctx["350"][1]
    pri350 = {g: E.class_prior(d350, f350, train350, g) for g in E.SEGS}
    f250 = ctx["250"][1]
    pri250 = {g: E.class_prior(d250, f250, train250, g) for g in E.SEGS}
    out = []
    for b in test:
        g = d350.seg[b]
        ref = E.posterior(b, d350, f350, list(f350.sources), *pri350[g])
        own = E.posterior(b, d250, f250, list(f250.sources), *pri250[g])  # the 250-book fit's referee
        for v in VARIANTS:
            dv, f, _ = ctx[v.data]
            pols, pri, _, _ = built[v.key]
            val, _, path, _ = E.replay(b, dv, f, pols[g], pri[g][0])
            spent, blank = spend(v, dv, pols[g], b, path)
            out.append((b, v.key, val, spent, tuple(path), blank, losses(val, ref), losses(val, own),
                        E.median(ref)))
    return out


# ---------------------------------------------------------------------------
# Report
# ---------------------------------------------------------------------------


def wmean(xs, ws) -> float:
    xs, ws = np.asarray(xs, float), np.asarray(ws, float)
    return float(xs @ ws / ws.sum())


def paired(diff, ws) -> tuple[float, float]:
    diff, ws = np.asarray(diff, float), np.asarray(ws, float)
    m = float(ws @ diff / ws.sum())
    return m, float(np.sqrt((ws**2) @ (diff - m) ** 2) / ws.sum())


def cents(x: float) -> str:
    return f"{100 * x:.1f}¢"


def cv_tables(recs: dict[str, dict[str, tuple]], w: dict[str, float]) -> list[str]:
    """Columns 6 and 7 of a record are its losses against the 350-book fit's
    referee and the 250-book fit's. The two fits differ by a few percent on
    the scale of value itself, so a policy is compared with another fit on
    the same books, against that fit's referee."""
    books = sorted(recs["A"])
    ws = [w[b] for b in books]
    col = {"350": 6, "250": 7}
    L = ["| policy | off the value, $ | off FOPAL's price, $ | log error | API a book | calls a book | "
         "Terra | Sol 6.1 | Sol 6.2 high | BookFinder | paid, no figure |",
         "|---|---|---|---|---|---|---|---|---|---|---|"]
    for v in VARIANTS:
        r, c = recs[v.key], col[v.data]
        share = lambda n: 100 * wmean([any(s.split(" ")[0] == n for s in r[b][4]) for b in books], ws)
        L.append(f"| **{v.key}** {v.label} | {wmean([r[b][c][0] for b in books], ws):.2f} | "
                 f"{wmean([r[b][c][1] for b in books], ws):.2f} | {wmean([r[b][c][2] for b in books], ws):.3f} | "
                 f"{cents(wmean([r[b][3] for b in books], ws))} | {wmean([len(r[b][4]) for b in books], ws):.2f} | "
                 f"{share('terra61-medium'):.0f}% | {share('sol61-low'):.0f}% | {share('sol62-high'):.0f}% | "
                 f"{share(E.BF_TIER):.0f}% | {sum(1 for b in books if r[b][5])} |")
    L += ["", "Each policy is scored against the referee of its own fit (250 or 350 books).", "",
          "Paired differences, per book, with standard errors (negative is better):", "",
          "| comparison | what changes | off the value | API | off the value + API | off FOPAL's price + API |",
          "|---|---|---|---|---|---|"]
    for a, b_, what in (("A", "B", "the target, on 250 books"), ("A2", "C", "the target, on 350 books"),
                        ("C", "D", "BookFinder's cost and answer rate")):
        c = col[next(v.data for v in VARIANTS if v.key == a)]
        ra, rb = recs[a], recs[b_]
        cells = [paired([rb[x][c][0] - ra[x][c][0] for x in books], ws),
                 paired([rb[x][3] - ra[x][3] for x in books], ws),
                 paired([rb[x][c][0] + rb[x][3] - ra[x][c][0] - ra[x][3] for x in books], ws),
                 paired([rb[x][c][1] + rb[x][3] - ra[x][c][1] - ra[x][3] for x in books], ws)]
        L.append(f"| {b_} − {a} | {what} | " + " | ".join(f"{m:+.2f} ± {se:.2f}" for m, se in cells) + " |")
    L += ["", "The other referee, for the size of the scale effect (dollars off the value): "
          + ", ".join(f"{v.key} {wmean([recs[v.key][b][col['250' if v.data == '350' else '350']][0] for b in books], ws):.2f}"
                      for v in VARIANTS) + "."]
    same = [v for v in VARIANTS if v.data == "350"]
    L += ["", "By the referee's value for the book, dollars off the value and API cost a book (350-book fits):", "",
          "| referee's value | books | " + " | ".join(f"{v.key} off | {v.key} API" for v in same) + " |",
          "|---|---|" + "---|---|" * len(same)]
    for lo, hi in BANDS:
        grp = [b for b in books if lo <= recs["A"][b][8] < hi]
        if not grp:
            continue
        gw = [w[b] for b in grp]
        L.append(f"| {E.dollars(lo)}–{'' if hi > 1e8 else E.dollars(hi)} | {len(grp)} | " + " | ".join(
            f"{wmean([recs[v.key][b][6][0] for b in grp], gw):.2f} | {cents(wmean([recs[v.key][b][3] for b in grp], gw))}"
            for v in same) + " |")
    blank = [b for b in books if any(recs[v.key][b][5] for v in VARIANTS)]
    L += ["", f"On {len(blank)} books a policy asked Sol 6.2 high where it never ran (round 4 ran it only above "
          "a $20 trigger); the replay charges the call and learns nothing from it."]
    return L


def parameters(d250, f250, d350, f350, panel, new) -> list[str]:
    L = ["| segment | fit | prior median | prior spread | " + " | ".join(f"{t} bias, spread" for t in LLM)
         + " | asks above, listings below, mismatch |", "|---|---|---|---|" + "---|" * len(LLM) + "---|"]
    for g in E.SEGS:
        for name, d, f in (("250", d250, f250), ("350", d350, f350)):
            m0, t2 = E.class_prior(d, f, d.books, g)
            L.append(f"| {E.SEG_SHORT[g]} | {name} | {E.dollars(math.exp(m0))} | {math.sqrt(t2):.2f} | " + " | ".join(
                f"×{math.exp(E.bias_of(f, t, g)):.2f}, {math.sqrt(E.var_of(f, t, g)):.3f}" for t in LLM)
                + f" | {f.sc_g.get(g, f.sc):.2f}, {f.sd_g.get(g, f.sd):.2f}, {f.pi_g.get(g, f.pi_bad):.2f} |")
    n = Counter(d350.seg[b] for b in new)
    L += ["", f"The 100 new books: {n['isbn']} with an ISBN, {n['modern']} modern without one, {n['old']} before 1950. "
          + ", ".join(f"{t} on {sum(1 for b in new if (b, t) in d350.obs)}" for t in LLM)
          + f"; a BookFinder lookup on {sum(1 for b in new if (b, E.BF_TIER) in d350.cost)}, "
          f"a delivered price on {sum(1 for b in new if b in d350.ceiling)}."]
    if HAND in f350.mu:
        L += ["", f"The expert's price by hand ({f350.n[HAND]} books) reads ×{math.exp(f350.mu[HAND]):.2f} the value "
              f"with a log spread of {math.sqrt(f350.s2[HAND]):.2f}; the books.csv price reads "
              f"×{math.exp(f350.mu['reference']):.2f} with {math.sqrt(f350.s2['reference']):.2f}."]
    return L


def bookfinder_agents(d: E.Data, f: E.Fit, panel: list[str], new: list[str]) -> list[str]:
    """The two BookFinder agents side by side: answer rate, cost, and how far
    the delivered price sits from the value the other sources give."""
    noc = [s for s in f.sources if s != E.CEIL]
    L = ["| agent | segment | lookups | delivered price | cost a lookup | median price ÷ value | log spread |",
         "|---|---|---|---|---|---|---|"]
    for name, books in (("benchmark", panel), ("live (bu-4.0-mini)", new)):
        for g in E.SEGS + ("all",):
            ran = [b for b in books if (b, E.BF_TIER) in d.cost and g in (d.seg[b], "all")]
            got = [b for b in ran if b in d.ceiling]
            gaps = [math.log(d.ceiling[b]) - float(E.posterior(b, d, f, noc, *E.class_prior(d, f, d.books, d.seg[b])) @ E.GRID)
                    for b in got]
            L.append(f"| {name} | {E.SEG_SHORT.get(g, 'all')} | {len(ran)} | {len(got)} ({100 * len(got) / max(len(ran), 1):.0f}%) | "
                     f"{cents(float(np.mean([d.cost[(b, E.BF_TIER)] for b in ran])))} | "
                     f"×{math.exp(float(np.median(gaps))):.2f} | {float(np.std(gaps)):.2f} |")
    both = [b for b in new if b in d.ceiling and (b, HAND) in d.obs]
    if len(both) >= 5:
        m = {b: float(E.posterior(b, d, f, [s for s in noc if s != HAND], *E.class_prior(d, f, d.books, d.seg[b])) @ E.GRID)
             for b in both}
        r = float(np.corrcoef([math.log(d.ceiling[b]) - m[b] for b in both],
                              [math.log(d.obs[(b, HAND)]) - m[b] for b in both])[0, 1])
        L += ["", f"On the {len(both)} books with both a delivered price and the expert's price by hand, their "
              f"misses of the appraisers' value correlate at {r:.2f}. The model treats the two as independent"
              + (", which this supports." if abs(r) < 0.3 else
                 ", so on those books it counts some of the same evidence twice (compare `--no-hand`).")]
    return L


def export(v: Variant, dv: E.Data, f: E.Fit, built, path: Path) -> None:
    pols, pri, _, hits = built
    segments = {}
    for g in E.SEGS:
        pol = pols[g]
        segments[g] = {
            "name": E.SEG_NAME[g],
            "prior": {"m0": pri[g][0], "t2": pri[g][1]},
            "tiers": [{"name": t.name, "kind": "bookfinder" if t.name == E.BF_TIER else "llm",
                       "mu": t.mu, "s2": t.s2, "cost": t.cost, "hit": t.hit, **MODELS.get(t.name, {})}
                      for t in pol.tiers],
            "ceiling": {"sc": f.sc_g.get(g, f.sc), "sd": f.sd_g.get(g, f.sd), "piBad": f.pi_g.get(g, f.pi_bad)},
            "hitBit": pol.HIT,
            "actions": {str(mask): [int(a) for a in acts] for mask, acts in sorted(pol.action.items())},
        }
    policy = {
        "name": "second-look-exact",
        "generated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "fittedOn": len(dv.books),
        "menu": MENU,
        "priceRule": "exact",   # the price is the value itself; the app's policy.json has no such field
        "threshold": E.THRESHOLD,  # still the line between the shelf and the set-aside pile
        "bookfinderAgent": "bu-4.0-mini" if v.bf == "live" else "benchmark",
        "badDensity": E.BAD_DENSITY,
        "grid": {"lo": float(E.GRID[0]), "hi": float(E.GRID[-1]), "n": len(E.GRID)},
        "meanGrid": {"lo": float(E.M[0]), "hi": float(E.M[-1]), "n": len(E.M)},
        "segments": segments,
    }
    path.write_text(json.dumps(policy, separators=(",", ":")) + "\n")
    # The Python replay of every book under this policy, for parity.ts: the
    # app's own policy code must walk the same path to the same value.
    E.set_rule("exact")
    books = []
    for b in dv.books:
        g = dv.seg[b]
        val, _, steps, _ = E.replay(b, dv, f, pols[g], pri[g][0])
        books.append({"id": b, "segment": g, "figures": {n: dv.obs.get((b, n)) for n in LLM},
                      "ceiling": dv.ceiling.get(b), "path": steps, "value": val})
    path.with_suffix(".fixtures.json").write_text(
        json.dumps({"policyGenerated": policy["generated"], "books": books}, indent=0) + "\n")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--no-hand", action="store_true", help="leave the expert's prices out of the fit")
    ap.add_argument("--folds", type=int, default=10)
    ap.add_argument("--workers", type=int, default=min(8, os.cpu_count() or 4))
    ap.add_argument("--out", default=str(OUT))
    args = ap.parse_args()
    hand = not args.no_hand
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    d250 = E.load()
    d350, panel, new = load_all(hand)
    pset, o = set(panel), E.Opts()
    order = sorted(panel, key=lambda b: (d250.seg[b], d250.obs[(b, "reference")]))  # as em_cascade --folds
    groups = [order[i::args.folds] for i in range(args.folds)]
    with ProcessPoolExecutor(args.workers) as ex:
        jobs = ex.map(fold, [(grp, hand) for grp in groups])
        f250, f350 = E.em(d250, panel, o), E.em(d350, d350.books, o)
        rows = [r for grp in jobs for r in grp]
    recs: dict[str, dict[str, tuple]] = defaultdict(dict)
    for r in rows:
        recs[r[1]][r[0]] = r

    (out / ("cv_records.json" if hand else "cv_records_no_hand.json")).write_text(json.dumps(
        [{"book": r[0], "policy": r[1], "value": r[2], "api": r[3], "path": list(r[4]), "paid_no_figure": r[5],
          "loss_350": dict(zip(("value", "fopal", "log"), r[6])), "loss_250": dict(zip(("value", "fopal", "log"), r[7])),
          "referee_median": r[8]} for r in rows], indent=0) + "\n")

    full = {"250": (d250, f250, panel), "350": (d350, f350, list(d350.books))}
    built = {v.key: build(v, *full[v.data], pset) for v in VARIANTS}
    w = d250.weight
    books = sorted(recs["A"])
    ws = [w[b] for b in books]

    L = [f"# The policy refit for exact prices, on {len(d350.books)} books", "",
         "Target: the book's value itself at every price, loss |estimate − V| in dollars, in place of FOPAL's price "
         "(half the value in whole dollars below $30, the value from $30). Data: the 250-book panel, the 100 books "
         "of the December 3 rehearsal run"
         + (", and the expert's 56 prices by hand as one more annotator." if hand else " (the expert's prices left out).")
         + " The $30 line stays in the exported file as the line between the shelf and the set-aside pile; it no "
           "longer enters the price or the loss."
         + f" Averages weight the panel to the {sum(w.values()):.0f}-book library.", "",
         "## Cross-validation on the panel", "",
         f"{args.folds} folds; each policy fit without the held-out books and replayed on their recorded figures; "
         "the referee is the posterior from every source, with parameters from the same folds.", ""]
    L += cv_tables(recs, w)
    own = wmean([recs["A"][b][7][1] for b in books], ws)
    L += ["", f"Check of the harness: A scored on FOPAL's price loses ${own:.2f} a book and spends "
          f"{cents(wmean([recs['A'][b][3] for b in books], ws))}; `../report.md` has $1.28 and 14.1¢ for the same policy."]

    L += ["", "## What the fit learned from the new books", ""] + parameters(d250, f250, d350, f350, panel, new)
    L += ["", "## BookFinder's two agents", "",
          "The panel's lookups came from the benchmark's browser agent, the 100 new books' from the live one. "
          "The fit pools their delivered prices as one source; cost and answer rate are the agent's own.", ""]
    L += bookfinder_agents(d350, f350, panel, new)

    L += ["", "## What each source is worth", "",
          "Expected error plus API cost a book in the fitted model, with the four sources and with one removed "
          "(the policy solved again each time).", "",
          "| policy | all four | " + " | ".join(f"without {n}" for n in MENU) + " |", "|---|---|" + "---|" * len(MENU)]
    for v in VARIANTS:
        dv, f, train = full[v.data]
        _, pri, cands, hits = built[v.key]
        E.set_rule(v.rule)
        cw = E.class_weights(dv, train)
        val = lambda names: E.menu_value(names, cands, pri, cw, f.rho, hits)
        L.append(f"| **{v.key}** | {val(MENU):.2f} | "
                 + " | ".join(f"{val([x for x in MENU if x != n]) - val(MENU):+.2f}" for n in MENU) + " |")

    L += ["", "## The policies, read off simulated books", ""]
    for v in VARIANTS:
        if v.key in ("A2", "B"):
            continue
        dv, f, train = full[v.data]
        _, pri, cands, hits = built[v.key]
        E.set_rule(v.rule)
        L += [f"### {v.key}: {v.label}", "",
              "Planned cost a call: " + ", ".join(f"{t.name} {cents(t.cost)}" for t in E.tiers_for(cands["isbn"], MENU)) + "."]
        L += ["#" + ln if ln.startswith("###") else ln for ln in E.describe(dv, MENU, cands, pri, f.rho, hits)]
        L.append("")

    for v in VARIANTS:
        if v.rule == "exact" and v.data == "350":
            name = "policy_exact.json" if v.bf == "bench" else "policy_exact_live_bookfinder.json"
            if not hand:
                continue
            export(v, *full[v.data][:2], built[v.key], out / name)
            L.append(f"Policy {v.key} written to `{out.name}/{name}` (the app's policy.json layout, plus `priceRule`).")
    text = "\n".join(L) + "\n"
    (out / ("report.md" if hand else "report_no_hand.md")).write_text(text)
    print(text)


if __name__ == "__main__":
    main()
