# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy>=1.26"]
# ///
"""The policy charged for time as well as money, with parallel calls allowed.

Objective per book: error + API cost + LAMBDA x seconds waited, LAMBDA =
0.1 cent a second ($3.60 an hour). The policy may ask several sources at
once. A batch S costs the sum of its API costs and the longest of its waits,

    cost(S) = sum_k c_k,     time(S) = E[max_k t_k],

while asking one after another costs both sums but lets the policy stop
after the first answer. The stopping problem of em_cascade.solve becomes
one over batches: in each state (sources asked, BookFinder hit or not,
posterior mean) the action is to stop or to ask a nonempty set of the
sources not yet asked. With four sources that is at most 15 batches a
state, so the backward induction stays exact. A batch's answers move the
posterior mean by a normal step of variance s2(before) - s2(after), as a
single call's do, so the continuation is the same Gaussian smoothing.

Waits come from the recorded timings: each appraiser's wall time on each
panel book (bench/results*.jsonl), BookFinder's per-task wall time for the
benchmark agent, and for the live agent the length of the batch a book
waited in (the December 3 run logs; the app looks books up five at a time).
E[max] over a batch is taken over the panel books on which every source in
it ran, so books that are slow for every source count as such; the live
agent's wait is drawn independently.

Variants, for each target (exact value; FOPAL's price), all fit on 350 books:

  cost   API cost only, one source at a time (the earlier policy)
  seq    API cost + time, one source at a time
  par    API cost + time, batches allowed
  live   as par, BookFinder at the live agent's cost, answer rate and wait

Scored by 10-fold cross-validation on the panel as in exact_policy.py; a
replayed book waits the recorded time of each source it asks (the longest
in a batch).

    uv run timed_policy.py            # timed/report.md, timed/policy_timed_*.json
    uv run timed_policy.py --app F-par   # put that policy into the app, with fixtures
"""

from __future__ import annotations

import argparse
import itertools
import json
import math
import os
import re
import sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass, field, replace
from datetime import datetime, timezone
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import em_cascade as E
import exact_policy as X

HERE = Path(__file__).resolve().parent
OUT = HERE / "timed"
LAMBDA = 0.001          # dollars a second: 0.1 cent
MENU = X.MENU
SHORT = {"terra61-medium": "Terra", "sol61-low": "Sol6.1", "sol62-high": "Sol6.2h", E.BF_TIER: "BF"}
MIN_JOINT = 20          # books needed for a segment's own E[max]; else the pooled panel's


@dataclass(frozen=True)
class Variant:
    key: str
    rule: str       # exact | fopal
    lam: float      # dollars a second
    parallel: bool
    bf: str         # bench | live

    @property
    def label(self) -> str:
        what = {"exact": "exact value", "fopal": "FOPAL's price"}[self.rule]
        how = ("API cost only, one at a time" if self.lam == 0 else
               "cost + time, " + ("batches allowed" if self.parallel else "one at a time"))
        return f"{what}: {how}" + (", live BookFinder" if self.bf == "live" else "")


VARIANTS = [
    Variant("E-cost", "exact", 0.0, False, "bench"),
    Variant("E-seq", "exact", LAMBDA, False, "bench"),
    Variant("E-par", "exact", LAMBDA, True, "bench"),
    Variant("E-live", "exact", LAMBDA, True, "live"),
    Variant("F-cost", "fopal", 0.0, False, "bench"),
    Variant("F-seq", "fopal", LAMBDA, False, "bench"),
    Variant("F-par", "fopal", LAMBDA, True, "bench"),
    Variant("F-live", "fopal", LAMBDA, True, "live"),
]


# ---------------------------------------------------------------------------
# Waits
# ---------------------------------------------------------------------------


def panel_times() -> dict[tuple[str, str], float]:
    """(book, source) -> seconds, the latest completed run as em_cascade.load keeps it."""
    latest: dict[tuple[str, str], dict] = {}
    for p in sorted(E.BENCH.glob("results*.jsonl")):
        for ln in p.read_text().splitlines():
            if not ln.strip():
                continue
            r = json.loads(ln)
            key = (r["book_id"], r["tier"])
            if key not in latest or r.get("status") == "completed":
                latest[key] = r
    out = {}
    for (b, t), r in latest.items():
        name = E.BF_TIER if t == "bookfinder-v2" else t
        if name in MENU and r.get("wall_s") is not None and (r.get("status") == "completed" or name == E.BF_TIER):
            out[(b, name)] = float(r["wall_s"])
    return out


def live_waits() -> list[float]:
    """How long each book waited for its live BookFinder batch: a batch of n
    books that took s seconds counts n waits of s."""
    out = []
    for p in sorted(X.RUN.glob("*.log")):
        for n, s in re.findall(r"\[pricer:bookfinder\] (\d+) book\(s\) in (\d+)s", p.read_text()):
            out += [float(s)] * int(n)
    return out


@dataclass
class Waits:
    times: dict[tuple[str, str], float]
    live: list[float]
    seg: dict[str, str]
    books: list[str]                       # panel books the waits are learned from
    bf: str = "bench"
    _cache: dict = field(default_factory=dict)

    def expected(self, names: tuple[str, ...], g: str) -> float:
        """E[max wait] of a batch, on the segment's books (or the panel's)."""
        key = (names, g, self.bf)
        if key not in self._cache:
            llm = [n for n in names if not (n == E.BF_TIER and self.bf == "live")]
            def rows(pool):
                return [max(self.times[(b, n)] for n in llm) if llm else 0.0
                        for b in pool if all((b, n) in self.times for n in llm)]
            r = rows([b for b in self.books if self.seg[b] == g])
            if len(r) < MIN_JOINT:
                r = rows(self.books)
            r = np.array(r)
            if E.BF_TIER in names and self.bf == "live":
                y = np.array(self.live)
                self._cache[key] = float(np.maximum(r[:, None], y[None, :]).mean())
            else:
                self._cache[key] = float(r.mean())
        return self._cache[key]

    def on_book(self, b: str, names: list[str], g: str) -> float:
        """The wait a replayed book sees for a batch: the longest recorded one;
        a source with no record on the book (or the live agent) waits its mean."""
        ts = []
        for n in names:
            if n == E.BF_TIER and self.bf == "live":
                ts.append(float(np.mean(self.live)))
            else:
                ts.append(self.times.get((b, n), self.expected((n,), g)))
        return max(ts)


# ---------------------------------------------------------------------------
# The stopping problem over batches
# ---------------------------------------------------------------------------


@dataclass
class BatchPolicy(E.Policy):
    """As em_cascade.Policy, but an action is a bitmask of sources asked
    together (0: stop)."""
    seconds: dict[int, float] = field(default_factory=dict)  # batch -> expected wait


def solve_batches(tiers: list[E.Tier], t2: float, rho: float, wait, lam: float, parallel: bool) -> BatchPolicy:
    pol = BatchPolicy(tiers, t2, rho)
    n = len(tiers)
    part = [j for j, t in enumerate(tiers) if t.hit < 1]
    assert len(part) <= 1
    p = part[0] if part else None
    masks = list(range(1 << n)) + ([m | pol.HIT for m in range(1 << n) if m >> p & 1] if part else [])
    for mask in sorted(masks, key=lambda m: -bin(m & (pol.HIT - 1)).count("1")):
        s2 = pol.s2(mask)
        best = E.stop_loss(math.sqrt(s2)).copy()
        act = np.zeros(len(E.M), dtype=int)
        free = [j for j in range(n) if not mask >> j & 1]
        sizes = range(1, len(free) + 1) if parallel else (1,)
        for r in sizes:
            for combo in itertools.combinations(free, r):
                S = sum(1 << j for j in combo)
                if S not in pol.seconds:
                    pol.seconds[S] = wait(tuple(tiers[j].name for j in combo))
                base = sum(tiers[j].cost for j in combo) + lam * pol.seconds[S]
                nxt = mask | S
                if p is not None and p in combo:
                    h = tiers[p].hit
                    got = nxt | pol.HIT
                    cont = (base + h * E.smooth(pol.value[got], math.sqrt(max(s2 - pol.s2(got), 0.0)))
                            + (1 - h) * E.smooth(pol.value[nxt], math.sqrt(max(s2 - pol.s2(nxt), 0.0))))
                else:
                    cont = base + E.smooth(pol.value[nxt], math.sqrt(max(s2 - pol.s2(nxt), 0.0)))
                better = cont < best - 1e-12
                best = np.where(better, cont, best)
                act[better] = S
        pol.value[mask], pol.action[mask] = best, act
    return pol


def replay(b: str, d: E.Data, f: E.Fit, pol: BatchPolicy, m0: float, waits: Waits, g: str, bf_cost: float | None):
    """One book through the batch policy on its recorded figures: the value
    estimate (posterior median), API $, seconds waited, and the path."""
    m, mask, spent, secs, path, used = m0, 0, 0.0, 0.0, [], []
    while True:
        S = int(pol.action[mask][E.idx(m)])
        if S == 0:
            break
        names = [t.name for j, t in enumerate(pol.tiers) if S >> j & 1]
        secs += waits.on_book(b, names, g)
        step = []
        for j, t in enumerate(pol.tiers):
            if not S >> j & 1:
                continue
            if t.name == E.BF_TIER and bf_cost is not None:
                spent += bf_cost
            else:
                spent += d.cost.get((b, t.name), t.cost)
            got = b in d.ceiling if t.name == E.BF_TIER else bool(d.obs.get((b, t.name)))
            if got:
                used.append(E.source(t.name))
                if t.hit < 1:
                    mask |= pol.HIT
            step.append(SHORT[t.name] + ("" if got else " (none)"))
        mask |= S
        m = float(E.posterior(b, d, f, used, m0, pol.t2) @ E.GRID)
        path.append(" + ".join(step))
    return E.median(E.posterior(b, d, f, used, m0, pol.t2)), spent, secs, path


def build(v: Variant, dv: E.Data, f: E.Fit, train: list[str], panel: set[str], times, live):
    pri = {g: E.class_prior(dv, f, train, g) for g in E.SEGS}
    agent = [b for b in train if (b in panel) == (v.bf == "bench")]
    bf_cost, hits = X.bookfinder_plan(dv, f, agent)
    cands = E.candidates(dv, f, train, 0.0)
    waits = Waits(times, live, dv.seg, [b for b in train if b in panel], v.bf)
    E.set_rule(v.rule)
    pols = {}
    for g in E.SEGS:
        cands[g][E.BF_TIER] = replace(cands[g][E.BF_TIER], cost=bf_cost)
        tiers = E.with_hit(E.tiers_for(cands[g], MENU), hits[g])
        pols[g] = solve_batches(tiers, pri[g][1], f.rho, lambda names, g=g: waits.expected(names, g),
                                v.lam, v.parallel)
    return pols, pri, waits, (bf_cost if v.bf == "live" else None), hits


def fold(test):
    d, panel, new = X.load_all(True)
    times, live = panel_times(), live_waits()
    held = set(test)
    train = [b for b in d.books if b not in held]
    f = E.em(d, train, E.Opts())
    built = {v.key: build(v, d, f, train, set(panel), times, live) for v in VARIANTS}
    out = []
    for b in test:
        g = d.seg[b]
        ref = E.posterior(b, d, f, list(f.sources), *E.class_prior(d, f, train, g))
        for v in VARIANTS:
            pols, pri, waits, bf_cost, _ = built[v.key]
            val, spent, secs, path = replay(b, d, f, pols[g], pri[g][0], waits, g, bf_cost)
            out.append({"book": b, "variant": v.key, "segment": g, "value": val, "api": spent, "seconds": secs,
                        "path": path, "loss": dict(zip(("exact", "fopal", "log"), X.losses(val, ref))),
                        "referee": E.median(ref)})
    return out


# ---------------------------------------------------------------------------
# Report
# ---------------------------------------------------------------------------


def objective(r: dict, rule: str) -> float:
    return r["loss"][rule] + r["api"] + LAMBDA * r["seconds"]


def tables(recs: dict[str, dict[str, dict]], w: dict[str, float]) -> list[str]:
    books = sorted(recs["E-cost"])
    ws = [w[b] for b in books]
    m = lambda xs: X.wmean(xs, ws)
    L = ["| policy | off the value, $ | off FOPAL's price, $ | API a book | seconds a book | time at 0.1¢/s | "
         "objective, own target | batches a book | sources a book |",
         "|---|---|---|---|---|---|---|---|---|"]
    for v in VARIANTS:
        r = recs[v.key]
        L.append(f"| **{v.key}** {v.label} | {m([r[b]['loss']['exact'] for b in books]):.2f} | "
                 f"{m([r[b]['loss']['fopal'] for b in books]):.2f} | {X.cents(m([r[b]['api'] for b in books]))} | "
                 f"{m([r[b]['seconds'] for b in books]):.0f} | {X.cents(LAMBDA * m([r[b]['seconds'] for b in books]))} | "
                 f"{m([objective(r[b], v.rule) for b in books]):.2f} | {m([len(r[b]['path']) for b in books]):.2f} | "
                 f"{m([sum(len(s.split(' + ')) for s in r[b]['path']) for b in books]):.2f} |")
    L += ["", "Paired differences in the objective (error on the policy's own target + API + 0.1¢ a second), "
          "per book, with standard errors (negative is better):", "",
          "| comparison | error | API | time | objective |", "|---|---|---|---|---|"]
    for a, b_ in (("E-cost", "E-seq"), ("E-seq", "E-par"), ("E-cost", "E-par"), ("E-par", "E-live"),
                  ("F-cost", "F-seq"), ("F-seq", "F-par"), ("F-cost", "F-par"), ("F-par", "F-live")):
        rule = recs[a][books[0]]["variant"][0] == "E" and "exact" or "fopal"
        ra, rb = recs[a], recs[b_]
        cells = [X.paired([rb[x]["loss"][rule] - ra[x]["loss"][rule] for x in books], ws),
                 X.paired([rb[x]["api"] - ra[x]["api"] for x in books], ws),
                 X.paired([LAMBDA * (rb[x]["seconds"] - ra[x]["seconds"]) for x in books], ws),
                 X.paired([objective(rb[x], rule) - objective(ra[x], rule) for x in books], ws)]
        L.append(f"| {b_} − {a} | " + " | ".join(f"{mm:+.2f} ± {se:.2f}" for mm, se in cells) + " |")
    L += ["", "By the referee's value for the book (exact-value policies): dollars off, API, seconds:", "",
          "| referee's value | books | " + " | ".join(f"{k}" for k in ("E-cost", "E-seq", "E-par", "E-live")) + " |",
          "|---|---|---|---|---|---|"]
    for lo, hi in X.BANDS:
        grp = [b for b in books if lo <= recs["E-cost"][b]["referee"] < hi]
        if not grp:
            continue
        gw = [w[b] for b in grp]
        L.append(f"| {E.dollars(lo)}–{'' if hi > 1e8 else E.dollars(hi)} | {len(grp)} | " + " | ".join(
            f"{X.wmean([recs[k][b]['loss']['exact'] for b in grp], gw):.2f}, "
            f"{X.cents(X.wmean([recs[k][b]['api'] for b in grp], gw))}, "
            f"{X.wmean([recs[k][b]['seconds'] for b in grp], gw):.0f} s"
            for k in ("E-cost", "E-seq", "E-par", "E-live")) + " |")
    return L


def paths(recs, w) -> list[str]:
    L = []
    for key in ("E-cost", "E-par", "E-live", "F-par"):
        L += [f"### {key}", "", "| segment | most common paths (share of the segment's panel books) |", "|---|---|"]
        for g in E.SEGS:
            rs = [r for r in recs[key].values() if r["segment"] == g]
            c = Counter(" → ".join(f"[{s}]" for s in r["path"]) or "stop at the prior" for r in rs)
            L.append(f"| {E.SEG_SHORT[g]} | " + "; ".join(f"{p} {100 * k / len(rs):.0f}%" for p, k in c.most_common(4)) + " |")
        L.append("")
    return L


def wait_table(waits: Waits) -> list[str]:
    names = MENU
    L = ["| source | " + " | ".join(E.SEG_SHORT[g] for g in E.SEGS) + " | panel books timed |", "|---|---|---|---|---|"]
    for n in names:
        L.append(f"| {n} | " + " | ".join(f"{waits.expected((n,), g):.0f} s" for g in E.SEGS)
                 + f" | {sum(1 for b in waits.books if (b, n) in waits.times)} |")
    L.append(f"| bookfinder, live agent (wait for its batch) | {np.mean(waits.live):.0f} s, all segments | | | "
             f"{len(waits.live)} waits |")
    L += ["", "Expected wait of a batch, against the sum of its waits (ISBN books):", "",
          "| batch | E[max] | sum |", "|---|---|---|"]
    for r in (2, 3, 4):
        for combo in itertools.combinations(names, r):
            L.append(f"| {' + '.join(SHORT[c] for c in combo)} | {waits.expected(combo, 'isbn'):.0f} s | "
                     f"{sum(waits.expected((c,), 'isbn') for c in combo):.0f} s |")
    return L


def first_moves(built) -> list[str]:
    """Each policy's first batch at the segment's prior, and its batch at a few
    posterior means after the first answer (the cheapest source)."""
    L = ["| policy | segment | first batch |", "|---|---|---|"]
    for v in VARIANTS:
        pols, pri, _, _, _ = built[v.key]
        for g in E.SEGS:
            pol = pols[g]
            S = int(pol.action[0][E.idx(pri[g][0])])
            L.append(f"| {v.key} | {E.SEG_SHORT[g]} | "
                     + (" + ".join(SHORT[t.name] for j, t in enumerate(pol.tiers) if S >> j & 1) or "stop") + " |")
    return L


def export(v: Variant, d: E.Data, f: E.Fit, built, path: Path) -> None:
    pols, pri, waits, bf_cost, hits = built
    segments = {}
    for g in E.SEGS:
        pol = pols[g]
        segments[g] = {
            "name": E.SEG_NAME[g],
            "prior": {"m0": pri[g][0], "t2": pri[g][1]},
            "tiers": [{"name": t.name, "kind": "bookfinder" if t.name == E.BF_TIER else "llm",
                       "mu": t.mu, "s2": t.s2, "cost": t.cost, "hit": t.hit,
                       "seconds": waits.expected((t.name,), g), **X.MODELS.get(t.name, {})} for t in pol.tiers],
            "batchSeconds": {str(S): s for S, s in sorted(pol.seconds.items())},
            "ceiling": {"sc": f.sc_g.get(g, f.sc), "sd": f.sd_g.get(g, f.sd), "piBad": f.pi_g.get(g, f.pi_bad)},
            "hitBit": pol.HIT,
            "actions": {str(mask): [int(a) for a in acts] for mask, acts in sorted(pol.action.items())},
        }
    path.write_text(json.dumps({
        "name": f"second-look-timed-{v.key}",
        "generated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "fittedOn": len(d.books),
        "menu": MENU,
        "priceRule": v.rule,
        "threshold": E.THRESHOLD,
        "secondsWeight": v.lam,
        "actionEncoding": "batch: a bitmask over the segment's tiers, asked together; 0 = stop",
        "bookfinderAgent": "bu-4.0-mini" if v.bf == "live" else "benchmark",
        "badDensity": E.BAD_DENSITY,
        "grid": {"lo": float(E.GRID[0]), "hi": float(E.GRID[-1]), "n": len(E.GRID)},
        "meanGrid": {"lo": float(E.M[0]), "hi": float(E.M[-1]), "n": len(E.M)},
        "segments": segments,
    }, separators=(",", ":")) + "\n")


APP = HERE.parent / "app" / "packages" / "policy"


def export_app(key: str) -> None:
    """Write one timed policy into the app (policy.json) with the Python
    replay of every book under it (fixtures.json, for policy-parity.test.ts).
    A fixture path lists each source in the order the app records it: batch
    by batch, and within a batch by the segment's tier order."""
    v = next(x for x in VARIANTS if x.key == key)
    d, panel, new = X.load_all(True)
    f = E.em(d, d.books, E.Opts())
    built = build(v, d, f, list(d.books), set(panel), panel_times(), live_waits())
    export(v, d, f, built, APP / "policy.json")
    pol_file = json.loads((APP / "policy.json").read_text())
    pol_file["name"] = "second-look"
    pol_file["batches"] = True
    (APP / "policy.json").write_text(json.dumps(pol_file, separators=(",", ":")) + "\n")
    pols, pri, _, _, _ = built
    E.set_rule(v.rule)
    books = []
    for b in d.books:
        g = d.seg[b]
        pol, (m0, t2) = pols[g], pri[g]
        m, mask, used, path = m0, 0, [], []
        while True:
            S = int(pol.action[mask][E.idx(m)])
            if S == 0:
                break
            for j, t in enumerate(pol.tiers):
                if not S >> j & 1:
                    continue
                got = b in d.ceiling if t.name == E.BF_TIER else bool(d.obs.get((b, t.name)))
                if got:
                    used.append(E.source(t.name))
                    if t.hit < 1:
                        mask |= pol.HIT
                path.append(t.name + ("" if got else " (none)"))
            mask |= S
            m = float(E.posterior(b, d, f, used, m0, t2) @ E.GRID)
        post = E.posterior(b, d, f, used, m0, t2)
        books.append({"id": b, "segment": g, "figures": {n: d.obs.get((b, n)) for n in X.LLM},
                      "ceiling": d.ceiling.get(b), "path": path,
                      "price": float(E.price(E.median(post))), "value": E.median(post), "mean": float(post @ E.GRID)})
    (APP / "fixtures.json").write_text(json.dumps({"policyGenerated": pol_file["generated"], "books": books}, indent=0) + "\n")
    print(f"wrote {APP / 'policy.json'} ({key}) and {len(books)} fixture books")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--folds", type=int, default=10)
    ap.add_argument("--workers", type=int, default=min(8, os.cpu_count() or 4))
    ap.add_argument("--app", metavar="VARIANT", help="write that policy into ../app/packages/policy and stop")
    args = ap.parse_args()
    if args.app:
        export_app(args.app)
        return
    OUT.mkdir(exist_ok=True)
    d, panel, new = X.load_all(True)
    times, live = panel_times(), live_waits()
    order = sorted(panel, key=lambda b: (d.seg[b], d.obs[(b, "reference")]))
    groups = [order[i::args.folds] for i in range(args.folds)]
    with ProcessPoolExecutor(args.workers) as ex:
        jobs = ex.map(fold, groups)
        f = E.em(d, d.books, E.Opts())
        rows = [r for grp in jobs for r in grp]
    (OUT / "cv_records.json").write_text(json.dumps(rows, indent=0) + "\n")
    recs: dict[str, dict[str, dict]] = defaultdict(dict)
    for r in rows:
        recs[r["variant"]][r["book"]] = r
    built = {v.key: build(v, d, f, list(d.books), set(panel), times, live) for v in VARIANTS}
    w = E.load().weight

    L = ["# The policy charged for time, with parallel calls", "",
         f"Objective per book: error + API cost + {100 * LAMBDA:.1f}¢ for every second waited. A batch of sources "
         "asked together costs the sum of their API costs and the longest of their waits; asked one after "
         "another they cost both sums, but the policy can stop after any answer. Fit on 350 books (the panel, "
         "the 100 rehearsal books, the expert's prices); averages weight the panel to the "
         f"{sum(w.values()):.0f}-book library.", "",
         "## Waits", ""] + wait_table(built["E-par"][2])
    L += ["", f"## Cross-validation on the panel ({args.folds} folds)", "",
          "Each policy fit without the held-out books, replayed on their recorded figures and recorded waits, "
          "and scored against the posterior from every source under the same fit.", ""] + tables(recs, w)
    L += ["", "## First move at each segment's prior", ""] + first_moves(built)
    L += ["", "## Paths in the cross-validation", "",
          "A bracket is one batch; `(none)` marks a source that returned nothing.", ""] + paths(recs, w)
    for v in VARIANTS:
        if v.lam and v.parallel:
            name = f"policy_timed_{v.key}.json"
            export(v, d, f, built[v.key], OUT / name)
            L.append(f"Policy {v.key} written to `timed/{name}`.")
    text = "\n".join(L) + "\n"
    (OUT / "report.md").write_text(text)
    print(text)


if __name__ == "__main__":
    main()
