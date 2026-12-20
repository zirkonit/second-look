# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy>=1.26"]
# ///
"""Latent book values by EM, the cost-optimal appraisal cascade, and which
tiers that cascade wants -- with checks for structural defects.

1. EM (an annotator model in the manner of Dawid and Skene, made continuous). Each book has a hidden
   value V. Every kept model/effort tier, and the books.csv reference,
   reports log X = log V + mu_k + noise, N(0, sigma_k^2), with errors
   correlated at rho between efforts of one model family.

2. BookFinder is a ceiling, not an annotator: the cheapest Good-or-better
   copy delivered to the US, U, means nobody should pay more, V <= U. By
   default the ceiling only says that (flat below U, a steep 10% slip above
   it for edition mismatches); it does not claim V sits near U.

3. Scale. The annotators fix values only up to a common factor. The default
   anchor is soft: the LLM consensus is a prior on the scale (mean LLM bias
   ~ N(0, tau^2)), and ceilings the LLMs violate pull it down. BookFinder
   therefore never sets the scale alone -- most of the valuable, ambiguous
   books have no BookFinder result at all.

4. Loss |p(x) - p(V)| with p(x) = max(1, floor(x/2)) below $30, x from $30;
   the best price is p(posterior median). --price-rule exact makes p(x) = x
   at every price (set_rule); exact_policy.py refits and scores that policy.

5. Cascade: backward induction over subsets of a menu (state = tiers run,
   posterior mean). The menu is chosen greedily by the optimal policy's
   expected loss + cost. BookFinder is a candidate too, per book: for
   planning its delivered Good+ price is a noisy measurement of value (the
   fitted gap's mean and spread), returned with a learned per-class hit
   rate; a miss costs money and adds nothing. Replays use its exact ceiling
   likelihood.

6. Every combination of the candidates is solved and scored (all_menus);
   nothing is picked by hand. Leave-one-out, or k-fold with --folds k
   (folds in parallel), scores each against common referees, with paired
   standard errors; each referee's books are weighted to the library by
   their own strata (sub_weights). --frozen fits on an earlier panel and
   tests on the books added since. A rule fixed in advance (select_policy)
   picks the policy, without the left-unused referee, which cannot score
   heavy menus on books with no spare sources (round 3's four-referee
   version is still printed).

    # round 4 (250 books): Sol 6.2 high ran on 79% of them, hence --min-share 0.75
    uv run em_cascade.py --min-share 0.75 --frozen sample90.csv --folds 10
    uv run em_cascade.py --anchor-sd 0.15       # trust the LLM consensus more
    uv run em_cascade.py --anchor bookfinder --gap halfnormal   # round-1 model
"""

from __future__ import annotations

import argparse
import csv
import itertools
import json
import math
import os
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass, field, replace
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
BENCH = HERE.parent / "bench"

THRESHOLD = 30.0
KEPT_TIERS = ["luna6-low", "haiku55-low", "terra61-low", "sonnet55-low", "haiku55-medium", "sol61-low",
              "terra61-medium", "haiku55-high", "terra61-high", "haiku55-xhigh", "sol62-medium",
              "sol62-high", "astra62-high"]
BF_TIER = "bookfinder"
CEIL = "bf_ceiling"
# Segments: book features known before any call. Each source's bias and
# spread, and BookFinder's gap, mismatch share and hit rate, are fit per
# segment, pulled toward the pooled value by K_SEG (K_PI) pseudo-books.
SEGS = ("isbn", "modern", "old")
SEG_NAME = {"isbn": "ISBN", "modern": "no ISBN, 1950+ or undated", "old": "pre-1950, no ISBN", "all": "all books"}
SEG_SHORT = {"isbn": "ISBN", "modern": "modern", "old": "pre-1950"}
K_SEG = 8.0
K_PI = 10.0

GRID = np.linspace(math.log(0.25), math.log(20000), 900)  # log V, for EM and scoring
M = np.linspace(math.log(0.3), math.log(6000), 701)      # posterior mean of log V, for the DP
H = M[1] - M[0]
Z = np.linspace(-6, 6, 161)
WZ = np.exp(-0.5 * Z**2)
WZ /= WZ.sum()

SIGMA_PRIOR, SIGMA_PRIOR_N = 0.5, 2.0  # MAP smoothing of sigma_k^2 (two pseudo-residuals of 0.5)
SIGMA_FLOOR = 0.05
CEIL_SLIP = 0.10                       # a value may exceed its Good+ ceiling by about this much (log)
CEIL_SIGMAS = np.geomspace(0.03, 2.0, 160)
SHIFTS = np.linspace(-1.5, 1.5, 301)


RULE = "fopal"  # what a price is: "fopal" or "exact" (set_rule)


def set_rule(rule: str) -> None:
    """Choose what the policy is asked to predict.

    fopal: FOPAL's price, half the value in whole dollars below $30 (at
           least $1) and the value itself from $30.
    exact: the value itself at every price.
    The stopping problem, the replays and the scoring all read it through
    price(). The EM fit does not depend on it."""
    global RULE
    assert rule in ("fopal", "exact"), rule
    RULE = rule


def price(x, rule: str | None = None):
    x = np.asarray(x, dtype=float)
    if (rule or RULE) == "exact":
        return x
    return np.where(x < THRESHOLD, np.maximum(1.0, np.floor(x / 2)), x)


def idx(m: float) -> int:
    return int(np.clip(round((m - M[0]) / H), 0, len(M) - 1))


# ---------------------------------------------------------------------------
# Data
# ---------------------------------------------------------------------------


@dataclass
class Data:
    books: list[str]
    weight: dict[str, float]
    eligible: dict[str, bool]           # the fixed routing sends it to BookFinder
    seg: dict[str, str]                 # book -> segment (SEGS)
    title: dict[str, str]
    obs: dict[tuple[str, str], float]   # (book, source) -> $; annotators and BookFinder figures
    cost: dict[tuple[str, str], float]  # (book, tier) -> $ spent
    searches: dict[tuple[str, str], int]
    llm_tiers: list[str]
    ceiling: dict[str, float]           # book -> cheapest Good+ copy delivered to the US
    band: dict[str, tuple[str, float]] = field(default_factory=dict)  # book -> (stratum, books in it)


def load(sample: str = "sample.csv") -> Data:
    rows = list(csv.DictReader((BENCH / sample).open(encoding="utf-8")))
    books = [r["book_id"] for r in rows]
    weight = {r["book_id"]: float(r["weight"]) for r in rows}
    title = {r["book_id"]: r["title"] for r in rows}
    eligible, seg = {}, {}
    for r in rows:
        isbn = bool(r["isbn"]) and not r["isbn_note"].endswith("fails")
        year = int(r["year"]) if r["year"].isdigit() else None
        eligible[r["book_id"]] = isbn or year is None or year >= 1950  # an ISBN, undated, or printed since 1950
        seg[r["book_id"]] = "isbn" if isbn else ("modern" if year is None or year >= 1950 else "old")

    latest: dict[tuple[str, str], dict] = {}
    for p in sorted(BENCH.glob("results*.jsonl")):
        for ln in p.read_text().splitlines():
            r = json.loads(ln)
            key = (r["book_id"], r["tier"])
            if key not in latest or r.get("status") == "completed":
                latest[key] = r

    obs, cost, searches, ceiling = {}, {}, {}, {}
    for (b, t), r in latest.items():
        if b not in weight:
            continue
        est = r.get("estimate") or {}
        if t == "bookfinder-v2":
            if r.get("cost") is not None:
                cost[(b, BF_TIER)] = r["cost"]
            for k, src in (("totalUSD", "bf_total"), ("goodUSD", "bf_good"), ("goodShipUSD", "bf_goodship")):
                if est.get(k):
                    obs[(b, src)] = float(est[k])
            if est.get("goodShipUSD"):
                ceiling[b] = float(est["goodShipUSD"])
            continue
        if t == "bookfinder-bu-routed":  # round 1: Good+ without shipping, kept for the diagnostic
            if est.get("goodUSD"):
                obs[(b, "bf1_good")] = float(est["goodUSD"])
            continue
        if t not in KEPT_TIERS or r.get("status") != "completed":
            continue
        cost[(b, t)] = float(r["cost"])
        searches[(b, t)] = int(sum((r.get("searches") or {}).values()))
        x = est.get("estimatedPriceUSD")
        if x and x > 0:
            obs[(b, t)] = float(x)
    for r in rows:
        obs[(r["book_id"], "reference")] = float(r["price"])
    llm = [t for t in KEPT_TIERS if any((b, t) in obs for b in books)]
    band = {r["book_id"]: (r["band"], float(r["band_size"])) for r in rows}
    return Data(books, weight, eligible, seg, title, obs, cost, searches, llm, ceiling, band)


def sub_weights(d: Data, books) -> dict[str, float]:
    """Post-stratified weights for a subset of the panel (the 30 refereed books,
    the frozen test's new books): each book stands for its stratum's library
    books over the subset's books in that stratum. A stratum with none of them
    drops out. Whole-panel weights would misweight a subset: round 4's draws
    went mostly to cheap strata, which cut the old cheap books' weights."""
    books = list(books)
    n = Counter(d.band[b][0] for b in books)
    return {b: d.band[b][1] / n[d.band[b][0]] for b in books}


ANNOTATOR_EXCLUDE = ("bf_",)  # BookFinder figures are never annotators


def is_annotator(k: str) -> bool:
    return not k.startswith(ANNOTATOR_EXCLUDE)


# ---------------------------------------------------------------------------
# EM
# ---------------------------------------------------------------------------


@dataclass
class Opts:
    anchor: str = "soft"       # soft | bookfinder | llm | reference
    anchor_sd: float = 0.35    # tau of the soft anchor (log scale)
    gap: str = "twopiece"      # twopiece | flat | halfnormal: how a ceiling relates to value
    rho: float | None = None   # within-family error correlation (None: estimate)
    segments: bool = True      # per-segment source parameters (False: one set for every book)
    k_seg: float = K_SEG       # pseudo-books pulling each segment toward the pooled parameters


@dataclass
class Fit:
    mu: dict[str, float]
    s2: dict[str, float]
    n: dict[str, int]
    m0: float
    t2: float
    post: dict[str, np.ndarray]
    rho: float = 0.0
    sc: float = 0.3            # spread of asks above value (halfnormal, twopiece)
    sd: float = CEIL_SLIP      # spread of listings below value (learned for twopiece)
    gap: str = "twopiece"
    sources: list[str] = field(default_factory=list)
    shift: float = 0.0         # last scale step, for convergence checks
    pi_bad: float = 0.1        # chance a ceiling is a mismatch (reprint, wrong edition)
    bad: dict[str, float] = field(default_factory=dict)  # book -> P(its ceiling is a mismatch)
    segmented: bool = False
    k_seg: float = K_SEG
    mu_g: dict[tuple[str, str], float] = field(default_factory=dict)  # (source, segment) -> bias
    s2_g: dict[tuple[str, str], float] = field(default_factory=dict)  # (source, segment) -> variance
    sc_g: dict[str, float] = field(default_factory=dict)  # segment -> BookFinder ask spread
    sd_g: dict[str, float] = field(default_factory=dict)  # segment -> BookFinder listing spread
    pi_g: dict[str, float] = field(default_factory=dict)  # segment -> BookFinder mismatch share


def family(k: str) -> str:
    return k.split("-")[0]


def cov(sources: list[str], s2: dict[str, float], rho: float) -> np.ndarray:
    s = np.sqrt([s2[k] for k in sources])
    fam = [family(k) for k in sources]
    corr = np.array([[1.0 if i == j else (rho if fam[i] == fam[j] else 0.0)
                      for j in range(len(sources))] for i in range(len(sources))])
    return np.outer(s, s) * corr


def seg_of(fit: "Fit", d: Data, b: str) -> str:
    return d.seg[b] if fit.segmented else "all"


def bias_of(fit: "Fit", k: str, g: str) -> float:
    return fit.mu_g.get((k, g), fit.mu[k])


def var_of(fit: "Fit", k: str, g: str) -> float:
    return fit.s2_g.get((k, g), fit.s2[k])


def ceil_ll_good(delta: np.ndarray, fit: "Fit", g: str | None = None) -> np.ndarray:
    """log-likelihood of a genuine ceiling at gap delta = log U - log V.

    flat:       U only bounds V (no penalty below U, a 10% slip above it).
    halfnormal: V sits below U by a half-normal gap (sigma fit.sc).
    twopiece:   a two-piece normal with its mode at U = V: asks above value
                spread by fit.sc, listings below value (noise, cheap outliers)
                spread by fit.sd, both learned. Typical, not tightest,
                listings then set the scale."""
    sc, sd = fit.sc_g.get(g, fit.sc), fit.sd_g.get(g, fit.sd)
    below = -0.5 * (delta / sd) ** 2
    if fit.gap == "flat":
        return np.where(delta >= 0, 0.0, below)
    return (np.where(delta >= 0, -0.5 * (delta / sc) ** 2, below)
            + 0.5 * math.log(2 / math.pi) - math.log(sc + sd))


BAD_DENSITY = 0.1  # a mismatched listing lands anywhere over ~10 log units ($0.25-$5,000)


def ceil_ll(delta: np.ndarray, fit: "Fit", g: str | None = None) -> np.ndarray:
    """A ceiling is genuine with probability 1 - pi_bad, or a mismatch -- a
    modern reprint, another edition -- that says nothing about this copy.
    The mixture caps what one wrong listing can do to a book's value."""
    pi = fit.pi_g.get(g, fit.pi_bad)
    return np.log(pi * BAD_DENSITY + (1 - pi) * np.exp(ceil_ll_good(delta, fit, g)))


def posterior(book: str, d: Data, fit: Fit, sources: list[str], m0: float | None = None,
              t2: float | None = None) -> np.ndarray:
    m0 = fit.m0 if m0 is None else m0
    t2 = fit.t2 if t2 is None else t2
    lp = -0.5 * (GRID - m0) ** 2 / t2
    g = seg_of(fit, d, book)
    have = [k for k in sources if k != CEIL and d.obs.get((book, k))]
    if have:
        y = np.array([math.log(d.obs[(book, k)]) - bias_of(fit, k, g) for k in have])
        P = np.linalg.inv(cov(have, {k: var_of(fit, k, g) for k in have}, fit.rho))
        lp = lp - 0.5 * (P.sum() * GRID**2 - 2 * float((P @ y).sum()) * GRID)
    if CEIL in sources and book in d.ceiling:
        lp = lp + ceil_ll(math.log(d.ceiling[book]) - GRID, fit, g)
    lp -= lp.max()
    q = np.exp(lp)
    return q / q.sum()


def family_rho(d: Data, fit: Fit, books: list[str]) -> float:
    mean = {b: float(fit.post[b] @ GRID) for b in books}
    srcs = [k for k in fit.mu if fit.n[k] >= 5 and k != "reference"]
    res = {k: {b: math.log(d.obs[(b, k)]) - mean[b] - bias_of(fit, k, seg_of(fit, d, b))
               for b in books if (b, k) in d.obs} for k in srcs}
    cs = []
    for i, a in enumerate(srcs):
        for b_ in srcs[i + 1:]:
            if family(a) != family(b_):
                continue
            common = [x for x in res[a] if x in res[b_]]
            if len(common) >= 5:
                cs.append(float(np.corrcoef([res[a][x] for x in common], [res[b_][x] for x in common])[0, 1]))
    return float(np.clip(np.mean(cs), 0.0, 0.9)) if cs else 0.0


def em(d: Data, books: list[str], o: Opts) -> Fit:
    fit = _em(d, books, o, 0.0)
    r = family_rho(d, fit, books) if o.rho is None else o.rho
    return _em(d, books, o, r)


def _em(d: Data, books: list[str], o: Opts, rho: float, iters: int = 200) -> Fit:
    gauss = sorted({k for (b, k) in d.obs if b in books and is_annotator(k)})
    llm = [k for k in gauss if k in d.llm_tiers]
    cbooks = [b for b in books if b in d.ceiling]
    sources = gauss + ([CEIL] if cbooks else [])
    ref = [math.log(d.obs[(b, "reference")]) for b in books]
    fit = Fit(mu={k: 0.0 for k in gauss}, s2={k: 0.25 for k in gauss}, n={}, m0=float(np.mean(ref)),
              t2=float(np.var(ref) + 1.0), post={}, rho=rho, sc=0.3, sd=CEIL_SLIP, gap=o.gap,
              sources=sources, segmented=o.segments, k_seg=o.k_seg)
    w = np.array([d.weight[b] for b in books])
    for _ in range(iters):
        post = {b: posterior(b, d, fit, sources) for b in books}
        mu, s2, n, mu_g, s2_g = {}, {}, {}, {}, {}
        for k in gauss:
            have = [b for b in books if (b, k) in d.obs]
            n[k] = len(have)
            res = [(post[b], math.log(d.obs[(b, k)]) - GRID) for b in have]
            mk = sum(float(q @ r) for q, r in res) / len(have)
            ss = sum(float(q @ (r - mk) ** 2) for q, r in res)
            mu[k] = mk
            s2[k] = max(SIGMA_FLOOR**2, (ss + SIGMA_PRIOR_N * SIGMA_PRIOR**2) / (len(have) + SIGMA_PRIOR_N))
            if o.segments:  # each segment pulled toward the pooled values by K_SEG pseudo-books
                for g in SEGS:
                    rg = [(post[b], math.log(d.obs[(b, k)]) - GRID) for b in have if d.seg[b] == g]
                    if not rg:
                        continue
                    mg = (sum(float(q @ r) for q, r in rg) + o.k_seg * mk) / (len(rg) + o.k_seg)
                    ssg = sum(float(q @ (r - mg) ** 2) for q, r in rg)
                    mu_g[(k, g)] = mg
                    s2_g[(k, g)] = max(SIGMA_FLOOR**2, (ssg + o.k_seg * s2[k]) / (len(rg) + o.k_seg))
        # Scale step: slide every value by c (and every bias by -c); the
        # annotators' terms do not change, so c trades the ceilings off
        # against the anchor.
        mbar = float(np.mean([mu[k] for k in llm]))
        if o.anchor in ("soft", "bookfinder") and cbooks:
            score = np.zeros(len(SHIFTS))
            for b in cbooks:
                q = post[b]
                sup = q > 1e-8
                dl = math.log(d.ceiling[b]) - GRID[sup]
                score += ceil_ll(dl[None, :] - SHIFTS[:, None], fit, seg_of(fit, d, b)) @ q[sup]
            if o.anchor == "soft":
                score += -0.5 * (mbar - SHIFTS) ** 2 / o.anchor_sd**2
            c = float(SHIFTS[int(np.argmax(score))])
        elif o.anchor == "reference":
            c = mu["reference"]
        else:  # llm, or no ceilings in this fold
            c = mbar
        if cbooks:
            # Mismatch step: P(ceiling is a mismatch | the book's annotators),
            # then pi_bad with a Beta(1, 9) prior (about one ceiling in ten).
            noc = [s for s in sources if s != CEIL]
            gaps = {}
            for b in cbooks:
                g = seg_of(fit, d, b)
                q = posterior(b, d, fit, noc)
                delta = math.log(d.ceiling[b]) - GRID - c
                gaps[b] = (post[b], math.log(d.ceiling[b]) - GRID - c)
                good = float(q @ np.exp(ceil_ll_good(delta, fit, g)))
                pi = fit.pi_g.get(g, fit.pi_bad)
                fit.bad[b] = pi * BAD_DENSITY / (pi * BAD_DENSITY + (1 - pi) * good)
            fit.pi_bad = (sum(fit.bad[b] for b in cbooks) + 1) / (len(cbooks) + 10)
            if o.segments:
                for g in SEGS:
                    cg = [b for b in cbooks if d.seg[b] == g]
                    fit.pi_g[g] = (sum(fit.bad[b] for b in cg) + K_PI * fit.pi_bad) / (len(cg) + K_PI)
            # Gap spreads, from the ceilings judged genuine (one pseudo-gap of
            # 0.3 on each side keeps them off zero).
            if o.gap in ("halfnormal", "twopiece"):
                wts = {b: 1 - fit.bad[b] for b in cbooks}
                a_up = sum(wts[b] * float(q @ np.where(g >= 0, g**2, 0.0)) for b, (q, g) in gaps.items()) + 0.09
                a_dn = sum(wts[b] * float(q @ np.where(g < 0, g**2, 0.0)) for b, (q, g) in gaps.items()) + 0.09
                nb = sum(wts.values()) + 2
                su = CEIL_SIGMAS[:, None]
                sd = CEIL_SIGMAS[None, :] if o.gap == "twopiece" else np.array([[CEIL_SLIP]])
                obj = -nb * np.log(su + sd) - a_up / (2 * su**2) - a_dn / (2 * sd**2)
                i, j = np.unravel_index(int(np.argmax(obj)), obj.shape)
                fit.sc = float(CEIL_SIGMAS[i])
                fit.sd = float(CEIL_SIGMAS[j]) if o.gap == "twopiece" else CEIL_SLIP
                if o.segments:  # per segment, with K_SEG pseudo-gaps drawn from the pooled shape
                    pu = fit.sc / (fit.sc + fit.sd)
                    for g in SEGS:
                        gb = [b for b in cbooks if d.seg[b] == g]
                        ag_up = sum(wts[b] * float(gaps[b][0] @ np.where(gaps[b][1] >= 0, gaps[b][1]**2, 0.0)) for b in gb)
                        ag_dn = sum(wts[b] * float(gaps[b][0] @ np.where(gaps[b][1] < 0, gaps[b][1]**2, 0.0)) for b in gb)
                        ag_up += o.k_seg * pu * fit.sc**2
                        ag_dn += o.k_seg * (1 - pu) * fit.sd**2
                        nbg = sum(wts[b] for b in gb) + o.k_seg
                        obj = -nbg * np.log(su + sd) - ag_up / (2 * su**2) - ag_dn / (2 * sd**2)
                        i, j = np.unravel_index(int(np.argmax(obj)), obj.shape)
                        fit.sc_g[g] = float(CEIL_SIGMAS[i])
                        fit.sd_g[g] = float(CEIL_SIGMAS[j]) if o.gap == "twopiece" else CEIL_SLIP
        mu = {k: v - c for k, v in mu.items()}
        mu_g = {kg: v - c for kg, v in mu_g.items()}
        means = np.array([post[b] @ GRID for b in books]) + c
        vars_ = np.array([post[b] @ GRID**2 for b in books]) - (means - c) ** 2
        fit.mu, fit.s2, fit.n, fit.shift = mu, s2, n, c
        fit.mu_g, fit.s2_g = mu_g, s2_g
        fit.m0 = float(w @ means / w.sum())
        fit.t2 = float(w @ (vars_ + (means - fit.m0) ** 2) / w.sum())
    fit.post = {b: posterior(b, d, fit, sources) for b in books}
    return fit


def class_prior(d: Data, fit: Fit, books: list[str], g: str) -> tuple[float, float]:
    """The prior over log value for a segment, pulled toward the whole panel's."""
    def moments(bs):
        w = np.array([d.weight[b] for b in bs])
        means = np.array([fit.post[b] @ GRID for b in bs])
        vars_ = np.array([fit.post[b] @ GRID**2 for b in bs]) - means**2
        m = float(w @ means / w.sum())
        return m, float(w @ (vars_ + (means - m) ** 2) / w.sum())
    gm, gv = moments(books)
    cls = [b for b in books if d.seg[b] == g]
    if not cls:
        return gm, gv
    cm, cv = moments(cls)
    a = len(cls) / (len(cls) + 2.0)
    return a * cm + (1 - a) * gm, max(a * cv + (1 - a) * gv, 0.5**2)


# ---------------------------------------------------------------------------
# Cascade
# ---------------------------------------------------------------------------


@dataclass
class Tier:
    name: str
    s2: float
    mu: float
    cost: float
    hit: float = 1.0  # chance the tier returns a usable figure; BookFinder misses some books


_STOP: dict[tuple[str, float], np.ndarray] = {}


def stop_loss(s: float) -> np.ndarray:
    """E|p(e^m) - p(V)| for log V ~ N(m, s^2), at every m in M."""
    key = (RULE, round(s, 5))
    if key not in _STOP:
        y = price(np.exp(M))[:, None]
        v = np.exp(M[:, None] + s * Z[None, :])
        _STOP[key] = (np.abs(y - price(v)) * WZ).sum(1)
    return _STOP[key]


def smooth(f: np.ndarray, r: float) -> np.ndarray:
    if r < H / 4:
        return f.copy()
    w = min(int(math.ceil(5 * r / H)), (len(f) - 1) // 2)  # a kernel longer than f would lengthen the output
    k = np.exp(-0.5 * (np.arange(-w, w + 1) * H / r) ** 2)
    return np.convolve(f, k, mode="same") / np.convolve(np.ones_like(f), k, mode="same")


def source(tier: str) -> str:
    """The posterior source a tier's figure feeds: BookFinder's is the ceiling."""
    return CEIL if tier == BF_TIER else tier


@dataclass
class Policy:
    """Optimal stop/escalate rule over a menu. A mask's low bits are the
    tiers already run; bit HIT records that the one partial tier
    (BookFinder) returned a figure, since a miss costs money but adds nothing."""
    tiers: list[Tier]
    t2: float
    rho: float
    value: dict[int, np.ndarray] = field(default_factory=dict)
    action: dict[int, np.ndarray] = field(default_factory=dict)
    _s2: dict[int, float] = field(default_factory=dict)

    @property
    def HIT(self) -> int:
        return 1 << len(self.tiers)

    def returned(self, mask: int) -> list[int]:
        return [j for j, t in enumerate(self.tiers) if mask >> j & 1 and (t.hit >= 1 or mask & self.HIT)]

    def precision(self, ix: list[int]) -> np.ndarray:
        return np.linalg.inv(cov([self.tiers[j].name for j in ix], {t.name: t.s2 for t in self.tiers}, self.rho))

    def s2(self, mask: int) -> float:
        if mask not in self._s2:
            ix = self.returned(mask)
            self._s2[mask] = 1.0 / (1.0 / self.t2 + (self.precision(ix).sum() if ix else 0.0))
        return self._s2[mask]


def solve(tiers: list[Tier], t2: float, rho: float) -> Policy:
    pol = Policy(tiers, t2, rho)
    n = len(tiers)
    part = [j for j, t in enumerate(tiers) if t.hit < 1]
    assert len(part) <= 1, "one partial tier at most"
    masks = list(range(1 << n)) + [m | pol.HIT for m in range(1 << n) if part and m >> part[0] & 1]
    for mask in sorted(masks, key=lambda m: -bin(m & (pol.HIT - 1)).count("1")):
        s2 = pol.s2(mask)
        best = stop_loss(math.sqrt(s2)).copy()
        act = np.full(len(M), -1)
        for j in range(n):
            if mask >> j & 1:
                continue
            nxt, h = mask | 1 << j, tiers[j].hit
            got = nxt | (pol.HIT if h < 1 else 0)
            cont = tiers[j].cost + h * smooth(pol.value[got], math.sqrt(max(s2 - pol.s2(got), 0.0)))
            if h < 1:
                cont = cont + (1 - h) * pol.value[nxt]
            better = cont < best - 1e-12
            best = np.where(better, cont, best)
            act[better] = j
        pol.value[mask], pol.action[mask] = best, act
    return pol


def candidates(d: Data, fit: Fit, books: list[str], min_share: float = 0.9) -> dict[str, dict[str, Tier]]:
    """Per segment, the tiers run on at least min_share of the books, plus
    BookFinder as a per-book source, each with that segment's bias and
    spread. For planning, BookFinder's delivered Good+ price is a noisy
    measurement of value with the segment's two-piece gap mean and variance;
    its hit rate is set per segment (with_hit)."""
    def mean_cost(t):
        cs = [(d.cost[(b, t)], d.weight[b]) for b in books if (b, t) in d.cost]
        return (sum(c * w for c, w in cs) / sum(w for _, w in cs), len(cs)) if cs else (0.0, 0)
    out = {}
    for g in SEGS:
        gg = g if fit.segmented else "all"
        cg = {}
        for t in d.llm_tiers:
            c, k = mean_cost(t)
            if t in fit.s2 and k >= min_share * len(books):
                cg[t] = Tier(t, var_of(fit, t, gg), bias_of(fit, t, gg), c)
        c, k = mean_cost(BF_TIER)
        if CEIL in fit.sources and fit.gap != "flat" and k >= min_share * len(books):
            a, b_ = fit.sc_g.get(gg, fit.sc), fit.sd_g.get(gg, fit.sd)
            cg[BF_TIER] = Tier(BF_TIER, a * b_ + (1 - 2 / math.pi) * (a - b_) ** 2, (a - b_) * math.sqrt(2 / math.pi), c)
        out[g] = cg
    return out


def tiers_for(cg: dict[str, Tier], names: list[str]) -> list[Tier]:
    return sorted((cg[n] for n in names), key=lambda t: t.cost)


def class_hits(d: Data, fit: Fit, books: list[str]) -> dict[str, float]:
    """Chance BookFinder returns a genuine (not mismatched) ceiling, by segment."""
    out = {}
    for g in SEGS:
        ran = [b for b in books if d.seg[b] == g and (b, BF_TIER) in d.cost]
        out[g] = (sum(1 - fit.bad.get(b, 0.0) for b in ran if b in d.ceiling) + 0.5) / (len(ran) + 1)
    return out


def with_hit(menu: list[Tier], h: float) -> list[Tier]:
    return [replace(t, hit=h) if t.name == BF_TIER else t for t in menu]


def class_weights(d: Data, books: list[str]) -> dict[str, float]:
    return {g: sum(d.weight[b] for b in books if d.seg[b] == g) for g in SEGS}


def menu_value(names, cands, priors, cw, rho, hits) -> float:
    """Expected loss + cost per book of the optimal policy over `names`, in
    the fitted model, averaged over segments (each solved with its own tiers)."""
    tot = sum(cw.values())
    return sum(cw[g] * float(solve(with_hit(tiers_for(cands[g], names), hits[g]), t2, rho).value[0][idx(m0)])
               for g, (m0, t2) in priors.items() if cw[g] > 0) / tot


def greedy_menu(cands, priors, cw, rho, hits, max_k=7, min_gain=0.01):
    pool = list(next(iter(cands.values())))
    menu: list[str] = []
    best = menu_value(menu, cands, priors, cw, rho, hits)
    trace = [("(price from the prior)", best)]
    while len(menu) < max_k:
        trial = [(menu_value(menu + [c], cands, priors, cw, rho, hits), c) for c in pool if c not in menu]
        if not trial:
            break
        v, c = min(trial, key=lambda x: x[0])
        if best - v < min_gain:
            break
        menu.append(c)
        best = v
        trace.append((c, v))
    cost = next(iter(cands.values()))
    return sorted(menu, key=lambda n: cost[n].cost), trace


def replay(book: str, d: Data, fit: Fit, pol: Policy, m0: float, first: str | None = None):
    """Run one book through the policy on its recorded outputs. Decisions use
    the posterior mean of log V from the sources returned so far (BookFinder's
    exact ceiling likelihood included); the price is p(posterior median).
    `first` forces the opening tier (e.g. BookFinder first, as in the check by hand)."""
    m, mask, spent, path, used = m0, 0, 0.0, [], []
    while True:
        a = int(pol.action[mask][idx(m)])
        if mask == 0 and first is not None:
            a = next(j for j, t in enumerate(pol.tiers) if t.name == first)
        if a < 0:
            break
        t = pol.tiers[a]
        spent += d.cost.get((book, t.name), t.cost)
        mask |= 1 << a
        got = book in d.ceiling if t.name == BF_TIER else bool(d.obs.get((book, t.name)))
        if got:
            used.append(source(t.name))
            if t.hit < 1:
                mask |= pol.HIT
            m = float(posterior(book, d, fit, used, m0, pol.t2) @ GRID)
        path.append(t.name + ("" if got else " (none)"))
    return float(price(median(posterior(book, d, fit, used, m0, pol.t2)))), spent, path, used


def simulate(pol: Policy, m0: float, n: int = 4000, seed: int = 0):
    """Books drawn from the model, run through the policy: one record each of
    (true log V, tiers called, $ spent, $ lost)."""
    rng = np.random.default_rng(seed)
    names = [t.name for t in pol.tiers]
    C = cov(names, {t.name: t.s2 for t in pol.tiers}, pol.rho)
    logv = rng.normal(m0, math.sqrt(pol.t2), n)
    eps = rng.multivariate_normal(np.zeros(len(names)), C, n)
    out = []
    for i in range(n):
        m, mask, seen, ys, spent, called = m0, 0, [], [], 0.0, []
        while True:
            a = int(pol.action[mask][idx(m)])
            if a < 0:
                break
            t = pol.tiers[a]
            spent += t.cost
            mask |= 1 << a
            called.append(a)
            if t.hit < 1:
                if rng.random() >= t.hit:
                    continue
                mask |= pol.HIT
            seen.append(a)
            ys.append(logv[i] + eps[i, a])
            P = pol.precision(seen)
            m = (m0 / pol.t2 + float((P @ np.array(ys)).sum())) / (1.0 / pol.t2 + P.sum())
        loss = abs(float(price(math.exp(m))) - float(price(math.exp(logv[i]))))
        out.append((logv[i], tuple(names[j] for j in called), spent, loss))
    return out


def median(q: np.ndarray) -> float:
    return math.exp(GRID[np.searchsorted(np.cumsum(q), 0.5)])


def expected_loss(y: float, truth: np.ndarray, rule: str | None = None) -> float:
    """Expected |y - p(V)| under a referee's posterior; y is already a price."""
    return float(truth @ np.abs(y - price(np.exp(GRID), rule)))


# ---------------------------------------------------------------------------
# Leave-one-out fold (top level, so folds can run in worker processes)
# ---------------------------------------------------------------------------


FIXED_MENUS = [
    ["sol62-medium"],
    ["sol62-high"],
    ["sol61-low", "sol62-medium"],
    ["sol61-low", "sol62-high"],
    ["sol61-low", "sol62-medium", "sol62-high"],
    ["sol61-low", "terra61-medium", "sol62-high"],
    ["sol61-low", "terra61-medium", "sol62-medium"],
    ["sol61-low", "terra61-medium", "sol62-medium", "sol62-high"],
    [BF_TIER, "sol62-medium"],
    [BF_TIER, "sol62-high"],
    [BF_TIER, "sol61-low", "sol62-medium"],
    [BF_TIER, "sol61-low", "sol62-high"],
    [BF_TIER, "sol61-low", "terra61-medium", "sol62-high"],
    [BF_TIER, "sol61-low", "terra61-medium", "sol62-medium"],
    [BF_TIER, "sol61-low", "sol62-medium", "sol62-high"],
    [BF_TIER, "sol61-low", "terra61-medium", "sol62-medium", "sol62-high"],
]
# Menus also run with BookFinder forced first on every book (the order of
# the check by hand), the optimal policy taking over after it.
BF_FIRST = [
    [BF_TIER, "sol61-low", "sol62-medium"],
    [BF_TIER, "sol61-low", "terra61-medium", "sol62-high"],
    [BF_TIER, "sol61-low", "terra61-medium", "sol62-medium"],
    [BF_TIER, "sol62-medium", "sol62-high"],
]
MENU_ORDER = [BF_TIER, "sol61-low", "terra61-medium", "sol62-medium", "sol62-high"]
MAX_ENUMERATE = 6  # 2^6 - 1 = 63 subsets at most


def menu_label(names: list[str], first: str | None = None) -> str:
    key = lambda n: (MENU_ORDER.index(n) if n in MENU_ORDER else len(MENU_ORDER), n)
    names = sorted(names, key=key)
    return ("BookFinder first, then " if first else "menu: ") + " + ".join(
        n for n in names if not (first and n == first))


def all_menus(names: list[str]) -> list[tuple[list[str], str | None]]:
    """Every non-empty subset of the candidates, each solved optimally; and
    each subset holding BookFinder and an LLM tier again with BookFinder
    forced first. Nothing is chosen by hand. With more than MAX_ENUMERATE
    candidates (the 30-book panel's 14) the hand-written FIXED_MENUS and
    BF_FIRST stand in."""
    if len(names) > MAX_ENUMERATE:
        return [(m, None) for m in FIXED_MENUS] + [(m, BF_TIER) for m in BF_FIRST]
    out = []
    for r in range(1, len(names) + 1):
        for combo in itertools.combinations(sorted(names), r):
            out.append((list(combo), None))
            if BF_TIER in combo and r > 1:
                out.append((list(combo), BF_TIER))
    return out


def run_fold(args):
    """Fit on every book outside `test` (one book for leave-one-out, a tenth of
    the panel for --folds 10) and replay each held-out book through every
    policy. Returns one (book, records, greedy menu, cascade path) per book."""
    d, test, o, max_tiers, min_share = args
    if isinstance(test, str):
        test = [test]
    held = set(test)
    train = [x for x in d.books if x not in held]
    f = em(d, train, o)
    pri = {g: class_prior(d, f, train, g) for g in SEGS}
    hits = class_hits(d, f, train)
    cw = class_weights(d, train)
    cands_by = candidates(d, f, train, min_share)
    menu, _ = greedy_menu(cands_by, pri, cw, f.rho, hits, max_tiers)
    small, _ = greedy_menu(cands_by, pri, cw, f.rho, hits, 3)
    cache: dict = {}

    def pol_for(g, names):
        key = (g, tuple(sorted(names)))
        if key not in cache:
            cache[key] = solve(with_hit(tiers_for(cands_by[g], names), hits[g]), pri[g][1], f.rho)
        return cache[key]

    return [_replay_book(b, d, f, pri, cands_by, menu, small, pol_for) for b in test]


def _replay_book(b, d, f, pri, cands_by, menu, small, pol_for):
    g = d.seg[b]
    srcs = list(f.sources) + ([CEIL] if CEIL not in f.sources and b in d.ceiling else [])
    m0, t2 = pri[g]
    cands = cands_by[g]  # this book's segment
    # Two common referees, the same for every policy (see referees()).
    full, indep = referees(b, d, f, srcs, cands, m0, t2)
    recs = []

    def record(name, y, spent, used, path=()):
        left = posterior(b, d, f, [s for s in srcs if s not in used], m0, t2)  # round 2's referee
        recs.append((name, b, expected_loss(y, full), None if indep is None else expected_loss(y, indep),
                     spent, tuple(path), expected_loss(y, left)))
    y, spent, path, used = replay(b, d, f, pol_for(g, menu), m0)
    record("cascade", y, spent, used, path)
    cascade = (list(path), y, spent, recs[-1][2])
    if CEIL not in used and b in d.ceiling:
        record("cascade, then BookFinder ceiling", float(price(median(posterior(b, d, f, used + [CEIL], m0, t2)))),
               spent + d.cost.get((b, BF_TIER), 0.0), used + [CEIL], list(path) + [BF_TIER])
    else:
        record("cascade, then BookFinder ceiling", y, spent + (0.0 if CEIL in used else d.cost.get((b, BF_TIER), 0.0)),
               used, list(path) + ([] if CEIL in used else [BF_TIER + " (none)"]))
    record("prior only", float(price(math.exp(m0))), 0.0, [])
    # Every combination of the candidates (all_menus), each with its own
    # optimal stop/escalate policy; and the greedy menu capped at three tiers.
    for names, first in all_menus(list(cands)) + [(small, "greedy")]:
        if not all(n in cands for n in names):
            continue
        y2, sp2, path2, used2 = replay(b, d, f, pol_for(g, names), m0, None if first == "greedy" else first)
        record("greedy, ≤3 tiers" if first == "greedy" else menu_label(names, first), y2, sp2, used2, path2)
    for t in d.llm_tiers:
        if (b, t) in d.obs:
            record(f"{t} (bias-corrected)", float(price(median(posterior(b, d, f, [t], m0, t2)))), d.cost[(b, t)], [t], [t])
            record(f"{t} (raw)", float(price(d.obs[(b, t)])), d.cost[(b, t)], [t], [t])
    if (b, BF_TIER) in d.cost:
        got = b in d.ceiling
        record("bookfinder alone (prior on a miss)", float(price(median(posterior(b, d, f, [CEIL] if got else [], m0, t2)))),
               d.cost[(b, BF_TIER)], [CEIL] if got else [], [BF_TIER + ("" if got else " (none)")])
    # A fixed routing with nothing learned in it, as a baseline: BookFinder's
    # Good+ price without shipping for eligible books (an ISBN, undated, or
    # printed since 1950); otherwise, or on a miss, a Sol 6.2 medium
    # appraisal, with Sol 6.2 high asked as well above $30. Round 4 ran Sol 6.2
    # medium on none of its books, so a book that needs it and lacks it gets
    # no record.
    spent, est, used, path = 0.0, None, [], []
    if d.eligible[b]:
        spent += d.cost.get((b, BF_TIER), 0.0)
        est = d.obs.get((b, "bf_good"))
        used.append(CEIL)
        path.append(BF_TIER)
    ok = True
    if est is None:
        for t, gate in (("sol62-medium", 0), ("sol62-high", 30)):
            if est is not None and est <= gate:
                break
            if (b, t) not in d.obs:
                ok = False
                break
            spent += d.cost.get((b, t), 0.0)
            est = d.obs[(b, t)]
            used.append(t)
            path.append(t)
    if ok and est is not None:
        record("fixed routing", float(price(est)), spent, used, path)
    return b, recs, list(menu), cascade


def path_of(recs, name):
    return next(list(r[5]) for r in recs if r[0] == name)


MIN_REFEREES = 3


def referees(b, d, f, srcs, cands, m0, t2):
    """Every policy is scored against the same referee.

    full:  the posterior from every source (parameters fit without the book).
           Correct if the model's error structure is; usable on every book.
    indep: the posterior from the sources outside the candidate menu and
           outside the candidates' model families (other efforts of the same
           model err alike), plus the books.csv price, when at least
           MIN_REFEREES tiers are left -- on the first 30 books, seven are.
           No candidate or sibling feeds it.

    Scoring each policy against only the sources *it* left unused (round 2)
    breaks once few sources remain: on a book with nothing but the four
    candidate tiers, a policy that runs all four is judged by the books.csv
    price and the prior alone."""
    full = posterior(b, d, f, srcs, m0, t2)
    out = {source(n) for n in cands} | {CEIL}
    fams = {family(n) for n in cands if n != BF_TIER}
    rest = [s for s in srcs if s not in out and family(s) not in fams]  # no sibling of a candidate either
    n_ref = sum(1 for s in rest if s != "reference" and d.obs.get((b, s)))
    return full, (posterior(b, d, f, rest, m0, t2) if n_ref >= MIN_REFEREES else None)


# ---------------------------------------------------------------------------
# Reporting
# ---------------------------------------------------------------------------


def dollars(v: float) -> str:
    return f"${v:,.0f}" if v >= 10 else f"${v:,.2f}"


def diagnostics(d: Data, fit: Fit) -> list[str]:
    """Checks for structural defects: the kind of result (BookFinder at 0.55x
    of value) that means the model, not the books, is wrong."""
    L = ["## Structural checks", ""]
    flags = []
    mean = {b: float(fit.post[b] @ GRID) for b in d.books}
    noceil = {b: median(posterior(b, d, fit, [s for s in fit.sources if s != CEIL])) for b in d.books}

    # 1. BookFinder figures against the latent values: which one is a ceiling?
    L += ["**BookFinder figures against the EM value** (median ratio over the books that have them; "
          "a ceiling should sit at or above 1):", ""]
    L += ["| figure | books | median ratio to EM value | below EM value |", "|---|---|---|---|"]
    for src, nm in (("bf_goodship", "Good+ incl. US shipping (v2, the ceiling)"),
                    ("bf_good", "Good+ without shipping (v2)"), ("bf1_good", "Good+ without shipping (round 1)"),
                    ("bf_total", "cheapest copy, any condition, incl. shipping")):
        rs = [d.obs[(b, src)] / noceil[b] for b in d.books if (b, src) in d.obs]
        if rs:
            L.append(f"| {nm} | {len(rs)} | ×{float(np.median(rs)):.2f} | {sum(r < 1 for r in rs)}/{len(rs)} |")
    ships = [d.obs[(b, "bf_goodship")] - d.obs[(b, "bf_good")] for b in d.books
             if (b, "bf_goodship") in d.obs and (b, "bf_good") in d.obs]
    if ships:
        L.append("")
        L.append(f"Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median "
                 f"{dollars(float(np.median(ships)))}, range {dollars(min(ships))}–{dollars(max(ships))}.")
    have = [b for b in d.books if b in d.ceiling]
    L.append(f"BookFinder has a Good+ ceiling for {len(have)}/{len(d.books)} books "
             f"({sum(1 for b in have if d.eligible[b])} eligible, {sum(1 for b in have if not d.eligible[b])} pre-1950).")

    # 1b. Slack: if values sit well below the typical ceiling, a few tight
    # listings are setting the scale for every book.
    ratios = sorted((d.ceiling[b] / median(fit.post[b]), b) for b in have if fit.bad.get(b, 0) < 0.5)
    if ratios:
        slack = float(np.median([r for r, _ in ratios]))
        L.append(f"Ceiling ÷ EM value over genuine ceilings: median ×{slack:.2f}; tightest "
                 + ", ".join(f"{b} ×{r:.2f}" for r, b in ratios[:4]) + ".")
        if slack > 1.3:
            flags.append(f"values sit well below the typical ceiling (median ×{slack:.2f}): the tightest "
                         "listings, not the typical one, are setting the scale")

    # 2. Ceilings the annotators violate.
    viol = [(b, noceil[b] / d.ceiling[b]) for b in have if noceil[b] > 1.25 * d.ceiling[b]]
    L += ["", f"**Ceilings the annotators violate** (their consensus more than 25% above the Good+ "
              f"delivered price): {len(viol)} of {len(have)}."]
    for b, r in sorted(viol, key=lambda x: -x[1]):
        L.append(f"- {b} {d.title[b][:50]}: consensus {dollars(noceil[b])} vs ceiling "
                 f"{dollars(d.ceiling[b])} (×{r:.2f}); P(the listing is a mismatch) = {fit.bad.get(b, 0):.2f}")
    L.append(f"\nLearned share of mismatched ceilings: {fit.pi_bad:.2f}. "
             "A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint "
             "or another edition, which only a look at the listing can confirm.")
    for b in have:
        if fit.bad.get(b, 0) > 0.5:
            flags.append(f"{b}'s BookFinder ceiling ({dollars(d.ceiling[b])}) looks like a mismatch "
                         f"(P = {fit.bad[b]:.2f}; annotators say {dollars(noceil[b])})")
    if len(viol) > len(have) / 3:
        flags.append("many ceilings violated: the LLMs run high, or BookFinder matched cheaper editions")

    # 3. Sources biased beyond 1.5x, and the class / value pattern of their errors.
    L += ["", "**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books "
              "(log, with z); slope of the log error against log value (with z). "
              "|z| > 2 is flagged.", "",
          "| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |",
          "|---|---|---|---|---|---|---|---|"]
    xbar = float(np.mean(list(mean.values())))
    for k in sorted(fit.mu, key=lambda k: (k not in d.llm_tiers, d.llm_tiers.index(k) if k in d.llm_tiers else 0)):
        have_k = [b for b in d.books if (b, k) in d.obs]
        r = {b: math.log(d.obs[(b, k)]) - mean[b] - fit.mu[k] for b in have_k}
        e = [r[b] for b in have_k if d.eligible[b]]
        o_ = [r[b] for b in have_k if not d.eligible[b]]
        s = math.sqrt(fit.s2[k])
        diff = (float(np.mean(o_)) - float(np.mean(e))) if e and o_ else float("nan")
        zd = diff / (s * math.sqrt(1 / len(e) + 1 / len(o_))) if e and o_ else float("nan")
        xs = np.array([mean[b] - xbar for b in have_k])
        ys = np.array([r[b] for b in have_k])
        slope = float(xs @ ys / (xs @ xs))
        zs = slope / (s / math.sqrt(float(xs @ xs)))
        sr = [d.searches[(b, k)] for b in have_k if (b, k) in d.searches]
        bias = math.exp(fit.mu[k])
        mark = lambda z: f"**{z:+.1f}**" if abs(z) > 2 else f"{z:+.1f}"
        L.append(f"| {k} | {'**' if not 1 / 1.5 < bias < 1.5 else ''}×{bias:.2f}{'**' if not 1 / 1.5 < bias < 1.5 else ''} "
                 f"| {s:.2f} | {diff:+.2f} | {mark(zd)} | {slope:+.2f} | {mark(zs)} | "
                 f"{f'{np.mean(sr):.1f}' if sr else '—'} |")
        if not 1 / 1.5 < bias < 1.5:
            flags.append(f"{k} is biased ×{bias:.2f}")
        if abs(zd) > 2:
            flags.append(f"{k} errs differently on pre-1950 books ({diff:+.2f} log, z {zd:+.1f})")
        if abs(zs) > 2:
            flags.append(f"{k}'s error drifts with value (slope {slope:+.2f}, z {zs:+.1f})")
        if sr and np.mean(sr) < 0.5:
            flags.append(f"{k} rarely searches ({np.mean(sr):.1f} per book): it prices from memory")

    # 4. The most ambiguous books.
    widths = sorted(((b, math.exp(GRID[np.searchsorted(np.cumsum(fit.post[b]), 0.9)])
                      / math.exp(GRID[np.searchsorted(np.cumsum(fit.post[b]), 0.1)])) for b in d.books),
                    key=lambda x: -x[1])
    L += ["", "**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): "
          + "; ".join(f"{b} ×{w:.2f}" for b, w in widths[:5])]
    L += ["", "**Flags**", ""] + ([f"- {f}" for f in flags] or ["- none"])
    return L


def describe(d: Data, names: list[str], cands, priors, rho, hits) -> list[str]:
    """The policy, read off simulated books: by true value band, which tiers
    it calls, what it spends and loses."""
    L = []
    bands = [(0, 10), (10, 30), (30, 100), (100, 1e9)]
    for g in SEGS:
        m0, t2 = priors[g]
        menu = tiers_for(cands[g], names)
        pol = solve(with_hit(menu, hits[g]), t2, rho)
        sims = simulate(pol, m0)
        a0 = int(pol.action[0][idx(m0)])
        L += ["", f"### {SEG_NAME[g]}", "",
              f"First call: **{pol.tiers[a0].name if a0 >= 0 else 'none (stop at the prior)'}**. "
              + (f"BookFinder returns a genuine ceiling for {100 * hits[g]:.0f}% of these books. "
                 if any(t.name == BF_TIER for t in menu) else "")
              + "Books drawn from the fitted model, by true value:", "",
              "| true value | share of books | " + " | ".join(t.name for t in menu) + " | API $ | loss $ | most common path |",
              "|---|---|" + "---|" * len(menu) + "---|---|---|"]
        for lo, hi in bands:
            grp = [s for s in sims if lo <= math.exp(s[0]) < hi]
            if not grp:
                continue
            calls = [f"{100 * sum(t.name in s[1] for s in grp) / len(grp):.0f}%" for t in menu]
            common = Counter(s[1] for s in grp).most_common(1)[0][0]
            L.append(f"| {dollars(lo)}–{'' if hi > 1e8 else dollars(hi)} | {100 * len(grp) / len(sims):.0f}% | "
                     + " | ".join(calls) + f" | {np.mean([s[2] for s in grp]):.3f} | {np.mean([s[3] for s in grp]):.2f} | "
                     + (" → ".join(common) or "stop") + " |")
        L.append(f"| all | 100% | " + " | ".join(
            f"{100 * sum(t.name in s[1] for s in sims) / len(sims):.0f}%" for t in menu)
                 + f" | {np.mean([s[2] for s in sims]):.3f} | {np.mean([s[3] for s in sims]):.2f} | |")
    return L


def policy_table(d: Data, pols: dict[str, dict], wt: dict[str, float] | None = None) -> list[str]:
    """Policies ranked by weighted loss + API cost per book. "vs best" is the
    paired difference from the top row with its standard error; "BookFinder"
    is the weighted share of books on which the policy called it."""
    wt = wt or d.weight
    n_books = max(len(r) for r in pols.values())
    rows = []
    for name, recs in pols.items():
        if len(recs) < 0.8 * n_books:
            continue
        w = sum(wt[x] for x in recs)
        loss = sum(wt[x] * v[0] for x, v in recs.items()) / w
        cost = sum(wt[x] * v[1] for x, v in recs.items()) / w
        bf = sum(wt[x] for x, v in recs.items() if v[2]) / w
        gap = sum(1 for v in recs.values() if len(v) > 3 and v[3])
        rows.append((loss + cost, name, loss, cost, bf, len(recs), gap))
    rows.sort()
    best = pols[rows[0][1]]

    def paired_se(recs):
        common = [x for x in recs if x in best]
        w = np.array([wt[x] for x in common])
        diff = np.array([sum(recs[x][:2]) - sum(best[x][:2]) for x in common])
        mean = float(w @ diff / w.sum())
        return mean, float(np.sqrt((w**2) @ (diff - mean) ** 2) / w.sum())

    L = [" \"vs best\" is the paired difference from the top row with its standard error; "
         "\"BookFinder\" is the weighted share of books on which the policy called it; \"no figure\" counts "
         "books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) "
         "and so paid for nothing.", "",
         "| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |",
         "|---|---|---|---|---|---|---|---|"]
    for tot, nm, ls, c, bf, n, gap in rows:
        dm, se = paired_se(pols[nm])
        L.append(f"| {nm} | {tot:.2f} | {'—' if nm == rows[0][1] else f'+{dm:.2f} ± {se:.2f}'} | {ls:.2f} | "
                 f"{c:.3f} | {100 * bf:.0f}% | {gap or ''} | {n} |")
    return L


def frozen(d: Data, o: Opts, fit_all: Fit, train: list[str], test: list[str], core: list[str]):
    """Out-of-sample test: EM, priors and hit rates fit on `train` only; the
    policy of every combination of the `core` candidates (those of the
    all-book fit) prices every `test` book, scored against the all-book
    posterior from every source. Returns the report lines and the scores."""
    f = em(d, train, o)
    pri = {g: class_prior(d, f, train, g) for g in SEGS}
    hits = class_hits(d, f, train)
    cands_by = {g: {n: t for n, t in cg.items() if n in core} for g, cg in candidates(d, f, train, 0.0).items()}
    pols: dict[str, dict] = defaultdict(dict)
    menus = all_menus(core)
    for b in test:
        srcs = list(fit_all.sources) + ([CEIL] if CEIL not in fit_all.sources and b in d.ceiling else [])
        ref = posterior(b, d, fit_all, srcs)  # every source, the all-book fit: the same referee for every policy
        truth = lambda used: ref
        m0, t2 = pri[d.seg[b]]
        cands = cands_by[d.seg[b]]
        for names, first in menus:
            if not all(n in cands for n in names):
                continue
            p = solve(with_hit(tiers_for(cands, names), hits[d.seg[b]]), t2, f.rho)
            y, sp, path, used = replay(b, d, f, p, m0, first)
            pols[menu_label(names, first)][b] = (expected_loss(y, truth(used)), sp,
                                                 any(x.startswith(BF_TIER) for x in path),
                                                 any(x.endswith("(none)") and not x.startswith(BF_TIER) for x in path))
        for t in ("sol61-low", "terra61-medium", "sol62-medium", "sol62-high"):
            if (b, t) in d.obs:
                y = float(price(median(posterior(b, d, f, [t], m0, t2))))
                pols[f"{t} (bias-corrected)"][b] = (expected_loss(y, truth([t])), d.cost[(b, t)], False, False)
    return ["", f"## Frozen policies on {len(test)} new books", "",
            f"EM, priors and BookFinder hit rates fit on the first {len(train)} books only; each menu's "
            "optimal policy then prices the new books, scored against the all-book posterior from every "
            "source: every policy tested on books it never saw. The new books are weighted to the library by "
            "their own strata; strata with no new book (the dearest) drop out."] \
        + policy_table(d, pols, sub_weights(d, test)), pols


def paired(d: Data, recs: dict, base: dict, wt: dict[str, float] | None = None) -> tuple[float, float]:
    """Weighted mean of (loss + cost) minus base's, over common books, and its
    standard error."""
    common = [x for x in recs if x in base]
    w = np.array([(wt or d.weight)[x] for x in common])
    diff = np.array([sum(recs[x][:2]) - sum(base[x][:2]) for x in common])
    mean = float(w @ diff / w.sum())
    return mean, float(np.sqrt((w**2) @ (diff - mean) ** 2) / w.sum())


SELECT_Z = 1.0


def select_policy(d: Data, refs: dict[str, dict], names: list[str], wts: dict[str, dict] | None = None,
                  title: str = "Selection", note: str = "") -> list[str]:
    """The pre-registered rule (written before the exhaustive run was seen):
    a policy qualifies if, under every referee, it is within SELECT_Z paired
    standard errors of that referee's best; the cheapest qualifier (API cost,
    every-source run) is chosen. If none qualifies, the policy with the
    smallest worst-case gap in standard errors is."""
    names = [n for n in names if all(n in r for r in refs.values())]
    wts = wts or {}
    gaps = {n: {} for n in names}
    for rn, pols in refs.items():
        wt = wts.get(rn, d.weight)
        mean = lambda recs: sum(wt[x] * sum(v[:2]) for x, v in recs.items()) / sum(wt[x] for x in recs)
        best = min(names, key=lambda n: mean(pols[n]))
        for n in names:
            gaps[n][rn] = (0.0, 0.0) if n == best else paired(d, pols[n], pols[best], wt)
    any_ref = next(iter(refs.values()))
    W = lambda recs: sum(d.weight[x] for x in recs)
    api = {n: sum(d.weight[x] * v[1] for x, v in any_ref[n].items()) / W(any_ref[n]) for n in names}
    worst = {n: max(0.0 if dm <= 0 else dm / max(se, 0.005) for dm, se in gaps[n].values()) for n in names}
    qual = [n for n in names if worst[n] <= SELECT_Z]
    pick = min(qual, key=lambda n: api[n]) if qual else min(names, key=lambda n: worst[n])
    L = ["", f"## {title}", ""] + ([note, ""] if note else []) + [
         f"All {len(names)} combinations of the candidates were scored; none was chosen by hand. The rule, "
         "fixed before the run: a policy qualifies if, under every referee, it is within "
         f"{SELECT_Z:g} paired standard error of that referee's best; the cheapest qualifier wins; if none "
         "qualifies, the smallest worst-case gap (in standard errors) wins. "
         f"{len(qual)} of {len(names)} qualify.", "",
         f"**Selected: {pick}** (API {100 * api[pick]:.1f}¢ per book).", "",
         "| policy | " + " | ".join(f"{r}: gap to best" for r in refs) + " | worst (SE) | API ¢ | qualifies |",
         "|---|" + "---|" * len(refs) + "---|---|---|"]
    for n in sorted(names, key=lambda n: (worst[n] > SELECT_Z, api[n] if worst[n] <= SELECT_Z else worst[n]))[:20]:
        cells = ["best" if (dm, se) == (0.0, 0.0) else f"+{dm:.2f} ± {se:.2f}" for dm, se in gaps[n].values()]
        L.append(f"| {'**' + n + '**' if n == pick else n} | " + " | ".join(cells)
                 + f" | {worst[n]:.1f} | {100 * api[n]:.1f} | {'yes' if worst[n] <= SELECT_Z else 'no'} |")
    return L


def segment_table(d: Data, fit: Fit, cands_by, priors, hits) -> list[str]:
    """Each candidate's bias and spread by segment, as the planner sees them."""
    L = ["", "## Sources by segment", ""]
    if not fit.segmented:
        return L + ["One set of source parameters for every book (`--pooled`)."]
    n = {g: sum(1 for b in d.books if d.seg[b] == g) for g in SEGS}
    L += ["Bias × and spread σ (log) per segment, each pulled toward the pooled value by "
          f"{fit.k_seg:g} pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, "
          "listings below), its hit rate counts genuine ceilings only.", "",
          "| source | " + " | ".join(f"{SEG_NAME[g]} ({n[g]})" for g in SEGS) + " | pooled |",
          "|---|" + "---|" * (len(SEGS) + 1)]
    for t in cands_by[SEGS[0]]:
        if t == BF_TIER:
            cells = [f"×{math.exp(cands_by[g][t].mu):.2f}, σ {math.sqrt(cands_by[g][t].s2):.2f} "
                     f"(up {fit.sc_g[g]:.2f} / down {fit.sd_g[g]:.2f}), mismatch {fit.pi_g[g]:.2f}, "
                     f"hit {100 * hits[g]:.0f}%" for g in SEGS]
            pooled = f"up {fit.sc:.2f} / down {fit.sd:.2f}, mismatch {fit.pi_bad:.2f}"
        else:
            cells = [f"×{math.exp(cands_by[g][t].mu):.2f}, σ {math.sqrt(cands_by[g][t].s2):.2f}" for g in SEGS]
            pooled = f"×{math.exp(fit.mu[t]):.2f}, σ {math.sqrt(fit.s2[t]):.2f}"
        L.append(f"| {t} | " + " | ".join(cells) + f" | {pooled} |")
    L.append("| value prior (median, spread) | " + " | ".join(
        f"${math.exp(priors[g][0]):.0f}, ×{math.exp(math.sqrt(priors[g][1])):.1f}" for g in SEGS) + " | |")
    return L


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--anchor", choices=["soft", "bookfinder", "llm", "reference"], default="soft")
    ap.add_argument("--anchor-sd", type=float, default=0.35)
    ap.add_argument("--gap", choices=["twopiece", "flat", "halfnormal"], default="twopiece")
    ap.add_argument("--rho", type=float, default=None)
    ap.add_argument("--pooled", action="store_true",
                    help="one set of source parameters for every book (no segments)")
    ap.add_argument("--k-seg", type=float, default=K_SEG,
                    help="pseudo-books pulling each segment's source parameters toward the pooled ones")
    ap.add_argument("--max-tiers", type=int, default=7)
    ap.add_argument("--min-share", type=float, default=0.9,
                    help="a tier is a menu candidate if it ran on at least this share of the books")
    ap.add_argument("--sample", default="sample.csv", help="panel file in ../bench")
    ap.add_argument("--frozen", default=None,
                    help="earlier panel file (e.g. sample30.csv): fit on it alone and test on the rest")
    ap.add_argument("--workers", type=int, default=min(8, os.cpu_count() or 4))
    ap.add_argument("--folds", type=int, default=0,
                    help="k-fold cross-validation instead of leave-one-out (k EM fits instead of one per book)")
    ap.add_argument("--price-rule", choices=["fopal", "exact"], default="fopal",
                    help="what the policy predicts: FOPAL's price (default) or the value itself at every price")
    ap.add_argument("--out", default=str(HERE / "report.md"))
    args = ap.parse_args()
    set_rule(args.price_rule)
    o = Opts(args.anchor, args.anchor_sd, args.gap, args.rho, not args.pooled, args.k_seg)

    d = load(args.sample)
    fit = em(d, d.books, o)
    llm_bias = math.exp(float(np.mean([fit.mu[k] for k in fit.mu if k in d.llm_tiers])))
    L = [f"# Cascade policy from {len(d.books)} books", "",
         f"Scale anchor: `{o.anchor}`" + (f" (mean LLM bias ~ N(0, {o.anchor_sd}²) in log)" if o.anchor == "soft" else "")
         + f"; BookFinder ceiling: Good+ copy delivered to the US, gap model `{o.gap}`"
         + (f" (asks above value spread {fit.sc:.2f}, listings below value spread {fit.sd:.2f}, "
            f"mismatch share {fit.pi_bad:.2f})" if o.gap != "flat" else f" (mismatch share {fit.pi_bad:.2f})")
         + ". "
           f"Within-family error correlation ρ = {fit.rho:.2f}. Mean LLM bias ×{llm_bias:.2f}. "
           + ("Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward "
              f"the pooled value by {o.k_seg:g} pseudo-books. " if o.segments else "One set of source parameters "
              "for every book (--pooled). ")
           + 
           (f"Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below ${THRESHOLD:.0f}, x above. "
              if RULE == "fopal" else "Loss |estimate − V|, the value itself at every price (--price-rule exact). ") +
           f"Averages weight the panel to the {sum(d.weight.values()):.0f}-book library.", ""]

    L += ["## Latent values", "",
          "| book | title | class | reference | BF ceiling | EM median | 80% interval |", "|---|---|---|---|---|---|---|"]
    for b in d.books:
        cdf = np.cumsum(fit.post[b])
        med, lo, hi = (math.exp(GRID[np.searchsorted(cdf, p)]) for p in (0.5, 0.1, 0.9))
        L.append(f"| {b} | {d.title[b][:40]} | {SEG_SHORT[d.seg[b]]} | "
                 f"{dollars(d.obs[(b, 'reference')])} | {dollars(d.ceiling[b]) if b in d.ceiling else '—'} | "
                 f"{dollars(med)} | {dollars(lo)}–{dollars(hi)} |")
    L += [""] + diagnostics(d, fit)

    priors = {g: class_prior(d, fit, d.books, g) for g in SEGS}
    hits = class_hits(d, fit, d.books)
    cw = class_weights(d, d.books)
    cands_by = candidates(d, fit, d.books, args.min_share)
    core = list(cands_by[SEGS[0]])
    L += segment_table(d, fit, cands_by, priors, hits)
    menu, trace = greedy_menu(cands_by, priors, cw, fit.rho, hits, args.max_tiers)
    full = menu_value(menu, cands_by, priors, cw, fit.rho, hits)
    cost = cands_by[SEGS[0]]
    L += ["", "## The policy", "",
          f"Candidates: tiers run on at least {100 * args.min_share:.0f}% of the books, and BookFinder as a "
          "per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement "
          "of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned "
          "for " + ", ".join(f"{100 * hits[g]:.0f}% of {SEG_NAME[g]} books" for g in SEGS)
          + " (genuine ceilings only); a miss costs its share of the batch and adds nothing. "
          "The policy is solved separately for each segment.", "",
          "Greedy menu (each step adds the tier that most lowers the optimal policy's expected "
          "loss + cost per book in the fitted model; it stops below a cent of gain):", "",
          "| step | tier | $/book | expected loss + cost after |", "|---|---|---|---|"]
    for i, (nm, v) in enumerate(trace):
        L.append(f"| {i} | {nm} | {f'{cost[nm].cost:.3f}' if nm in cost else '—'} | {v:.2f} |")
    L += ["", "Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):", ""]
    for t in menu:
        without = menu_value([x for x in menu if x != t], cands_by, priors, cw, fit.rho, hits)
        L.append(f"- {t}: {without - full:+.3f}")
    L += describe(d, menu, cands_by, priors, fit.rho, hits)
    L += ["", "Candidates the menu passed over: " + ", ".join(
        f"{n} (${cost[n].cost:.3f})" for n in core if n not in menu)]

    # --- leave one out, in parallel --------------------------------------------
    if args.folds:
        order = sorted(d.books, key=lambda b: (d.seg[b], d.obs[(b, "reference")]))  # spread segments and prices
        groups = [order[i::args.folds] for i in range(args.folds)]
    else:
        groups = [[b] for b in d.books]
    with ProcessPoolExecutor(args.workers, initializer=set_rule, initargs=(RULE,)) as ex:
        folds = [r for grp in ex.map(run_fold, [(d, grp, o, args.max_tiers, args.min_share) for grp in groups])
                 for r in grp]
    pols: dict[str, dict] = defaultdict(dict)
    pols_ind: dict[str, dict] = defaultdict(dict)
    pols_left: dict[str, dict] = defaultdict(dict)
    menus, paths = Counter(), {}
    for b, recs, mnu, path in folds:
        for name, bb, loss, loss_ind, spent, pth, loss_left in recs:
            bf = any(x.startswith(BF_TIER) for x in pth)
            gap = any(x.endswith("(none)") and not x.startswith(BF_TIER) for x in pth)
            pols[name][bb] = (loss, spent, bf, gap)
            pols_left[name][bb] = (loss_left, spent, bf, gap)
            if loss_ind is not None:
                pols_ind[name][bb] = (loss_ind, spent, bf, gap)
        menus.update(mnu)
        paths[b] = path
    n_ind = max((len(r) for r in pols_ind.values()), default=0)
    w_ind = sub_weights(d, {b for r in pols_ind.values() for b in r}) if n_ind else {}
    cv = f"{args.folds}-fold cross-validation" if args.folds else "Leave-one-out"
    L += ["", f"## {cv}", "",
          ("Each book held out in turn" if not args.folds else
           f"The books split into {args.folds} folds, spread over segments and prices; each fold held out in turn")
          + ": EM, the menu and the policy fit on the rest; the book replayed "
          "through its recorded tier outputs. Every policy is scored against the same referee for that "
          "book (see `referees()`).", "",
          f"### All {len(d.books)} books, referee: the posterior from every source", ""] + policy_table(d, pols)
    if n_ind:
        L += ["", f"### The {n_ind} books with independent referees, referee: the tiers outside the menu "
              "and the books.csv price", "",
              "No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds "
              "this referee, so it does not depend on how the model combines correlated sources. These books are "
              "weighted to the library by their own strata."] + policy_table(d, pols_ind, w_ind)
    L += ["", f"### All {len(d.books)} books, referee: the sources each policy left unused (round 2)", "",
          "Biased against policies that use many sources wherever few are left: on a book with only the "
          "candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. "
          "The every-source referee leans the other way, since it contains the policy's own figures."] \
        + policy_table(d, pols_left)
    L += ["", f"Tiers the greedy menu picked across the {len(d.books)} folds: "
          + ", ".join(f"{t} {k}/{len(d.books)}" for t, k in menus.most_common())]
    refs = {"every source": pols, "left unused": pols_left}
    if n_ind:
        refs = {"every source": pols, "independent": pols_ind, "left unused": pols_left}
    if args.frozen:
        train = [r["book_id"] for r in csv.DictReader((BENCH / args.frozen).open(encoding="utf-8"))]
        rest = [b for b in d.books if b not in train]
        lines, fz = frozen(d, o, fit, train, rest, core)
        L += lines
        refs["frozen"] = fz
    if len(core) <= MAX_ENUMERATE:
        wts = {"independent": w_ind}
        if args.frozen:
            wts["frozen"] = sub_weights(d, rest)
        names = [menu_label(n, f) for n, f in all_menus(core)]
        if "left unused" in refs:
            # The left-unused referee has nothing but the books.csv price and the prior left for a
            # policy that runs every candidate on a book where no other tier ran (round 4's 160).
            bare = sum(1 for b in d.books if not any(
                (b, t) in d.obs for t in d.llm_tiers if t not in core))
            L += select_policy(
                d, {k: v for k, v in refs.items() if k != "left unused"}, names, wts, "Selection",
                f"The left-unused referee is left out (decided 2026-11-18, round 4). It judges each policy by "
                f"the sources it did not run; on {bare} of the {len(d.books)} books no tier outside the "
                "candidates ever ran, so a policy that runs every candidate there is judged by the books.csv "
                "price and the value prior alone. Its table above stays for reference.")
            L += select_policy(d, refs, names, wts, "Selection with the left-unused referee (round 3's rule)")
        else:
            L += select_policy(d, refs, names, wts)
    L += ["", f"## {cv} paths of the greedy cascade", "",
          "| book | class | ref | EM median | cascade path | price | loss $ | API $ |",
          "|---|---|---|---|---|---|---|---|"]
    for b in d.books:
        path, y, spent, loss = paths[b]
        L.append(f"| {b} | {SEG_SHORT[d.seg[b]]} | {dollars(d.obs[(b, 'reference')])} | "
                 f"{dollars(median(fit.post[b]))} | {' → '.join(path) or 'stop at prior'} | {dollars(y)} | "
                 f"{loss:.2f} | {spent:.3f} |")
    text = "\n".join(L) + "\n"
    Path(args.out).write_text(text)
    print(text)


if __name__ == "__main__":
    main()
