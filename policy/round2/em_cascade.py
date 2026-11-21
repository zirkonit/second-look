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
   the best price is p(posterior median).

5. Cascade: backward induction over subsets of a menu (state = tiers run,
   posterior mean). The menu is chosen greedily by the optimal policy's
   expected loss + cost.

6. Leave-one-out over the panel (folds in parallel), scored against each
   book's posterior from the sources the policy did not use.

    uv run em_cascade.py                        # soft anchor, tau = 0.35
    uv run em_cascade.py --anchor-sd 0.15       # trust the LLM consensus more
    uv run em_cascade.py --anchor bookfinder --gap halfnormal   # round-1 model
"""

from __future__ import annotations

import argparse
import csv
import json
import math
import os
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
BENCH = HERE.parent.parent / "bench"  # archived one level down

THRESHOLD = 30.0
KEPT_TIERS = ["luna6-low", "haiku55-low", "terra61-low", "sonnet55-low", "haiku55-medium", "sol61-low",
              "terra61-medium", "haiku55-high", "terra61-high", "haiku55-xhigh", "sol62-medium",
              "sol62-high", "astra62-high"]
BF_TIER = "bookfinder"
CEIL = "bf_ceiling"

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


def price(x):
    x = np.asarray(x, dtype=float)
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
    title: dict[str, str]
    obs: dict[tuple[str, str], float]   # (book, source) -> $; annotators and BookFinder figures
    cost: dict[tuple[str, str], float]  # (book, tier) -> $ spent
    searches: dict[tuple[str, str], int]
    llm_tiers: list[str]
    ceiling: dict[str, float]           # book -> cheapest Good+ copy delivered to the US


def load() -> Data:
    rows = list(csv.DictReader((BENCH / "sample.csv").open(encoding="utf-8")))
    books = [r["book_id"] for r in rows]
    weight = {r["book_id"]: float(r["weight"]) for r in rows}
    title = {r["book_id"]: r["title"] for r in rows}
    eligible = {}
    for r in rows:
        isbn = bool(r["isbn"]) and not r["isbn_note"].endswith("fails")
        year = int(r["year"]) if r["year"].isdigit() else None
        eligible[r["book_id"]] = isbn or year is None or year >= 1950  # an ISBN, undated, or printed since 1950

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
    return Data(books, weight, eligible, title, obs, cost, searches, llm, ceiling)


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


def family(k: str) -> str:
    return k.split("-")[0]


def cov(sources: list[str], s2: dict[str, float], rho: float) -> np.ndarray:
    s = np.sqrt([s2[k] for k in sources])
    fam = [family(k) for k in sources]
    corr = np.array([[1.0 if i == j else (rho if fam[i] == fam[j] else 0.0)
                      for j in range(len(sources))] for i in range(len(sources))])
    return np.outer(s, s) * corr


def ceil_ll_good(delta: np.ndarray, fit: "Fit") -> np.ndarray:
    """log-likelihood of a genuine ceiling at gap delta = log U - log V.

    flat:       U only bounds V (no penalty below U, a 10% slip above it).
    halfnormal: V sits below U by a half-normal gap (sigma fit.sc).
    twopiece:   a two-piece normal with its mode at U = V: asks above value
                spread by fit.sc, listings below value (noise, cheap outliers)
                spread by fit.sd, both learned. Typical, not tightest,
                listings then set the scale."""
    below = -0.5 * (delta / fit.sd) ** 2
    if fit.gap == "flat":
        return np.where(delta >= 0, 0.0, below)
    return (np.where(delta >= 0, -0.5 * (delta / fit.sc) ** 2, below)
            + 0.5 * math.log(2 / math.pi) - math.log(fit.sc + fit.sd))


BAD_DENSITY = 0.1  # a mismatched listing lands anywhere over ~10 log units ($0.25-$5,000)


def ceil_ll(delta: np.ndarray, fit: "Fit") -> np.ndarray:
    """A ceiling is genuine with probability 1 - pi_bad, or a mismatch -- a
    modern reprint, another edition -- that says nothing about this copy.
    The mixture caps what one wrong listing can do to a book's value."""
    return np.log(fit.pi_bad * BAD_DENSITY + (1 - fit.pi_bad) * np.exp(ceil_ll_good(delta, fit)))


def posterior(book: str, d: Data, fit: Fit, sources: list[str], m0: float | None = None,
              t2: float | None = None) -> np.ndarray:
    m0 = fit.m0 if m0 is None else m0
    t2 = fit.t2 if t2 is None else t2
    lp = -0.5 * (GRID - m0) ** 2 / t2
    have = [k for k in sources if k != CEIL and d.obs.get((book, k))]
    if have:
        y = np.array([math.log(d.obs[(book, k)]) - fit.mu[k] for k in have])
        P = np.linalg.inv(cov(have, fit.s2, fit.rho))
        lp = lp - 0.5 * (P.sum() * GRID**2 - 2 * float((P @ y).sum()) * GRID)
    if CEIL in sources and book in d.ceiling:
        lp = lp + ceil_ll(math.log(d.ceiling[book]) - GRID, fit)
    lp -= lp.max()
    q = np.exp(lp)
    return q / q.sum()


def family_rho(d: Data, fit: Fit, books: list[str]) -> float:
    mean = {b: float(fit.post[b] @ GRID) for b in books}
    srcs = [k for k in fit.mu if fit.n[k] >= 5 and k != "reference"]
    res = {k: {b: math.log(d.obs[(b, k)]) - mean[b] - fit.mu[k] for b in books if (b, k) in d.obs} for k in srcs}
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
              sources=sources)
    w = np.array([d.weight[b] for b in books])
    for _ in range(iters):
        post = {b: posterior(b, d, fit, sources) for b in books}
        mu, s2, n = {}, {}, {}
        for k in gauss:
            have = [b for b in books if (b, k) in d.obs]
            n[k] = len(have)
            res = [(post[b], math.log(d.obs[(b, k)]) - GRID) for b in have]
            mk = sum(float(q @ r) for q, r in res) / len(have)
            ss = sum(float(q @ (r - mk) ** 2) for q, r in res)
            mu[k] = mk
            s2[k] = max(SIGMA_FLOOR**2, (ss + SIGMA_PRIOR_N * SIGMA_PRIOR**2) / (len(have) + SIGMA_PRIOR_N))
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
                score += ceil_ll(dl[None, :] - SHIFTS[:, None], fit) @ q[sup]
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
                q = posterior(b, d, fit, noc)
                delta = math.log(d.ceiling[b]) - GRID - c
                gaps[b] = (post[b], math.log(d.ceiling[b]) - GRID - c)
                good = float(q @ np.exp(ceil_ll_good(delta, fit)))
                fit.bad[b] = fit.pi_bad * BAD_DENSITY / (fit.pi_bad * BAD_DENSITY + (1 - fit.pi_bad) * good)
            fit.pi_bad = (sum(fit.bad[b] for b in cbooks) + 1) / (len(cbooks) + 10)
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
        mu = {k: v - c for k, v in mu.items()}
        means = np.array([post[b] @ GRID for b in books]) + c
        vars_ = np.array([post[b] @ GRID**2 for b in books]) - (means - c) ** 2
        fit.mu, fit.s2, fit.n, fit.shift = mu, s2, n, c
        fit.m0 = float(w @ means / w.sum())
        fit.t2 = float(w @ (vars_ + (means - fit.m0) ** 2) / w.sum())
    fit.post = {b: posterior(b, d, fit, sources) for b in books}
    return fit


def class_prior(d: Data, fit: Fit, books: list[str], eligible: bool) -> tuple[float, float]:
    def moments(bs):
        w = np.array([d.weight[b] for b in bs])
        means = np.array([fit.post[b] @ GRID for b in bs])
        vars_ = np.array([fit.post[b] @ GRID**2 for b in bs]) - means**2
        m = float(w @ means / w.sum())
        return m, float(w @ (vars_ + (means - m) ** 2) / w.sum())
    gm, gv = moments(books)
    cls = [b for b in books if d.eligible[b] == eligible]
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


_STOP: dict[float, np.ndarray] = {}


def stop_loss(s: float) -> np.ndarray:
    """E|p(e^m) - p(V)| for log V ~ N(m, s^2), at every m in M."""
    key = round(s, 5)
    if key not in _STOP:
        y = price(np.exp(M))[:, None]
        v = np.exp(M[:, None] + s * Z[None, :])
        _STOP[key] = (np.abs(y - price(v)) * WZ).sum(1)
    return _STOP[key]


def smooth(f: np.ndarray, r: float) -> np.ndarray:
    if r < H / 4:
        return f.copy()
    w = int(math.ceil(5 * r / H))
    k = np.exp(-0.5 * (np.arange(-w, w + 1) * H / r) ** 2)
    return np.convolve(f, k, mode="same") / np.convolve(np.ones_like(f), k, mode="same")


@dataclass
class Policy:
    tiers: list[Tier]
    t2: float
    rho: float
    value: dict[int, np.ndarray] = field(default_factory=dict)
    action: dict[int, np.ndarray] = field(default_factory=dict)
    _s2: dict[int, float] = field(default_factory=dict)

    def precision(self, ix: list[int]) -> np.ndarray:
        return np.linalg.inv(cov([self.tiers[j].name for j in ix], {t.name: t.s2 for t in self.tiers}, self.rho))

    def s2(self, mask: int) -> float:
        if mask not in self._s2:
            ix = [j for j in range(len(self.tiers)) if mask >> j & 1]
            self._s2[mask] = 1.0 / (1.0 / self.t2 + (self.precision(ix).sum() if ix else 0.0))
        return self._s2[mask]


def solve(tiers: list[Tier], t2: float, rho: float) -> Policy:
    pol = Policy(tiers, t2, rho)
    n = len(tiers)
    for mask in sorted(range(1 << n), key=lambda m: -bin(m).count("1")):
        s2 = pol.s2(mask)
        best = stop_loss(math.sqrt(s2)).copy()
        act = np.full(len(M), -1)
        for j in range(n):
            if mask >> j & 1:
                continue
            nxt = mask | 1 << j
            cont = tiers[j].cost + smooth(pol.value[nxt], math.sqrt(max(s2 - pol.s2(nxt), 0.0)))
            better = cont < best - 1e-12
            best = np.where(better, cont, best)
            act[better] = j
        pol.value[mask], pol.action[mask] = best, act
    return pol


def candidates(d: Data, fit: Fit, books: list[str]) -> list[Tier]:
    out = []
    for t in d.llm_tiers:
        if t not in fit.s2:
            continue
        cs = [(d.cost[(b, t)], d.weight[b]) for b in books if (b, t) in d.cost]
        out.append(Tier(t, fit.s2[t], fit.mu[t], sum(c * w for c, w in cs) / sum(w for _, w in cs)))
    return out


def class_weights(d: Data, books: list[str]) -> dict[bool, float]:
    return {e: sum(d.weight[b] for b in books if d.eligible[b] == e) for e in (True, False)}


def menu_value(menu, priors, cw, rho) -> float:
    tot = sum(cw.values())
    return sum(cw[e] * float(solve(menu, t2, rho).value[0][idx(m0)])
               for e, (m0, t2) in priors.items() if cw[e] > 0) / tot


def greedy_menu(cands, priors, cw, rho, max_k=7, min_gain=0.01):
    menu: list[Tier] = []
    best = menu_value(menu, priors, cw, rho)
    trace = [("(price from the prior)", best)]
    while len(menu) < max_k:
        trial = [(menu_value(menu + [c], priors, cw, rho), c) for c in cands if c not in menu]
        if not trial:
            break
        v, c = min(trial, key=lambda x: x[0])
        if best - v < min_gain:
            break
        menu.append(c)
        best = v
        trace.append((c.name, v))
    return sorted(menu, key=lambda t: t.cost), trace


def replay(book: str, d: Data, pol: Policy, m0: float):
    m, mask, spent, path, seen, ys = m0, 0, 0.0, [], [], []
    while True:
        a = int(pol.action[mask][idx(m)])
        if a < 0:
            break
        t = pol.tiers[a]
        spent += d.cost.get((book, t.name), t.cost)
        mask |= 1 << a
        x = d.obs.get((book, t.name))
        if x:
            seen.append(a)
            ys.append(math.log(x) - t.mu)
            P = pol.precision(seen)
            m = (m0 / pol.t2 + float((P @ np.array(ys)).sum())) / (1.0 / pol.t2 + P.sum())
        path.append(t.name + ("" if x else "(missing)"))
    return float(price(math.exp(m))), spent, path, [pol.tiers[j].name for j in seen]


def simulate(pol: Policy, m0: float, n: int = 4000, seed: int = 0):
    """Books drawn from the model, run through the policy: one record each of
    (true log V, path, $ spent, $ lost)."""
    rng = np.random.default_rng(seed)
    names = [t.name for t in pol.tiers]
    C = cov(names, {t.name: t.s2 for t in pol.tiers}, pol.rho)
    logv = rng.normal(m0, math.sqrt(pol.t2), n)
    eps = rng.multivariate_normal(np.zeros(len(names)), C, n)
    out = []
    for i in range(n):
        m, mask, seen, ys, spent = m0, 0, [], [], 0.0
        while True:
            a = int(pol.action[mask][idx(m)])
            if a < 0:
                break
            spent += pol.tiers[a].cost
            mask |= 1 << a
            seen.append(a)
            ys.append(logv[i] + eps[i, a])
            P = pol.precision(seen)
            m = (m0 / pol.t2 + float((P @ np.array(ys)).sum())) / (1.0 / pol.t2 + P.sum())
        loss = abs(float(price(math.exp(m))) - float(price(math.exp(logv[i]))))
        out.append((logv[i], tuple(names[j] for j in seen), spent, loss))
    return out


def median(q: np.ndarray) -> float:
    return math.exp(GRID[np.searchsorted(np.cumsum(q), 0.5)])


def expected_loss(y: float, truth: np.ndarray) -> float:
    return float(truth @ np.abs(y - price(np.exp(GRID))))


# ---------------------------------------------------------------------------
# Leave-one-out fold (top level, so folds can run in worker processes)
# ---------------------------------------------------------------------------


FIXED_MENUS = [
    ["sol62-medium"],
    ["sol62-high"],
    ["sol62-medium", "sol62-high"],
    ["sol61-low", "sol62-medium"],
    ["sol61-low", "sol62-high"],
    ["sol61-low", "sol62-medium", "sol62-high"],
    ["terra61-medium", "sol62-medium", "sol62-high"],
    ["luna6-low", "sol62-medium", "sol62-high"],
    ["sol61-low", "terra61-medium", "sol62-high"],
    ["sol61-low", "terra61-medium", "luna6-low"],
]


def run_fold(args):
    d, b, o, max_tiers = args
    train = [x for x in d.books if x != b]
    f = em(d, train, o)
    srcs = list(f.sources) + ([CEIL] if CEIL not in f.sources and b in d.ceiling else [])
    recs = []

    def truth(used):
        return posterior(b, d, f, [s for s in srcs if s not in used])

    def record(name, y, spent, used):
        recs.append((name, b, expected_loss(y, truth(used)), spent))

    pri = {e: class_prior(d, f, train, e) for e in (True, False)}
    m0, t2 = pri[d.eligible[b]]
    menu, _ = greedy_menu(candidates(d, f, train), pri, class_weights(d, train), f.rho, max_tiers)
    pol = solve(menu, t2, f.rho)
    y, spent, path, seen = replay(b, d, pol, m0)
    record("cascade", y, spent, seen)
    cas_loss = recs[-1][2]
    if b in d.ceiling:
        record("cascade, then BookFinder ceiling",
               float(price(median(posterior(b, d, f, seen + [CEIL], m0, t2)))),
               spent + d.cost.get((b, BF_TIER), 0.0), seen + [CEIL])
    else:
        record("cascade, then BookFinder ceiling", y, spent + d.cost.get((b, BF_TIER), 0.0), seen)
    record("prior only", float(price(math.exp(m0))), 0.0, [])
    # Small fixed menus, each with its own optimal stop/escalate policy; and
    # the greedy menu capped at three tiers.
    cands = {c.name: c for c in candidates(d, f, train)}
    small, _ = greedy_menu(list(cands.values()), pri, class_weights(d, train), f.rho, 3)
    for names in FIXED_MENUS + [[t.name for t in small]]:
        if not all(n in cands for n in names):
            continue
        p = solve(sorted((cands[n] for n in names), key=lambda t: t.cost), t2, f.rho)
        y2, sp2, _, seen2 = replay(b, d, p, m0)
        label = "greedy, ≤3 tiers" if names == [t.name for t in small] and names not in FIXED_MENUS \
            else "menu: " + " + ".join(names)
        record(label, y2, sp2, seen2)
    for t in d.llm_tiers:
        if (b, t) in d.obs:
            record(f"{t} (bias-corrected)", float(price(median(posterior(b, d, f, [t], m0, t2)))), d.cost[(b, t)], [t])
            record(f"{t} (raw)", float(price(d.obs[(b, t)])), d.cost[(b, t)], [t])
    # A fixed routing with nothing learned in it, as a baseline: BookFinder's
    # Good+ price without shipping for eligible books (an ISBN, undated, or
    # printed since 1950); otherwise, or on a miss, a Sol 6.2 medium
    # appraisal, with Sol 6.2 high asked as well above $30.
    spent, est, used = 0.0, None, []
    if d.eligible[b]:
        spent += d.cost.get((b, BF_TIER), 0.0)
        est = d.obs.get((b, "bf_good"))
        used.append(CEIL)
    if est is None:
        for t, gate in (("sol62-medium", 0), ("sol62-high", 30)):
            if est is not None and est <= gate:
                break
            spent += d.cost.get((b, t), 0.0)
            est = d.obs.get((b, t), est)
            used.append(t)
    record("fixed routing", float(price(est)), spent, used)
    return b, recs, [t.name for t in menu], (path, y, spent, cas_loss)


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


def describe(d: Data, menu: list[Tier], priors, rho) -> list[str]:
    """The policy, read off simulated books: by true value band, which tiers
    it calls, what it spends and loses."""
    L = []
    bands = [(0, 10), (10, 30), (30, 100), (100, 1e9)]
    for e in (True, False):
        m0, t2 = priors[e]
        pol = solve(menu, t2, rho)
        sims = simulate(pol, m0)
        a0 = int(pol.action[0][idx(m0)])
        L += ["", f"### {'BookFinder-eligible books' if e else 'Pre-1950 books without an ISBN'}", "",
              f"First call: **{pol.tiers[a0].name if a0 >= 0 else 'none (stop at the prior)'}**. "
              f"Books drawn from the fitted model, by true value:", "",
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


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--anchor", choices=["soft", "bookfinder", "llm", "reference"], default="soft")
    ap.add_argument("--anchor-sd", type=float, default=0.35)
    ap.add_argument("--gap", choices=["twopiece", "flat", "halfnormal"], default="twopiece")
    ap.add_argument("--rho", type=float, default=None)
    ap.add_argument("--max-tiers", type=int, default=7)
    ap.add_argument("--workers", type=int, default=min(8, os.cpu_count() or 4))
    ap.add_argument("--out", default=str(HERE / "report.md"))
    args = ap.parse_args()
    o = Opts(args.anchor, args.anchor_sd, args.gap, args.rho)

    d = load()
    fit = em(d, d.books, o)
    llm_bias = math.exp(float(np.mean([fit.mu[k] for k in fit.mu if k in d.llm_tiers])))
    L = [f"# Cascade policy from {len(d.books)} books", "",
         f"Scale anchor: `{o.anchor}`" + (f" (mean LLM bias ~ N(0, {o.anchor_sd}²) in log)" if o.anchor == "soft" else "")
         + f"; BookFinder ceiling: Good+ copy delivered to the US, gap model `{o.gap}`"
         + (f" (asks above value spread {fit.sc:.2f}, listings below value spread {fit.sd:.2f}, "
            f"mismatch share {fit.pi_bad:.2f})" if o.gap != "flat" else f" (mismatch share {fit.pi_bad:.2f})")
         + ". "
           f"Within-family error correlation ρ = {fit.rho:.2f}. Mean LLM bias ×{llm_bias:.2f}. "
           f"Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below ${THRESHOLD:.0f}, x above. "
           f"Averages weight the panel to the {sum(d.weight.values()):.0f}-book library.", ""]

    L += ["## Latent values", "",
          "| book | title | class | reference | BF ceiling | EM median | 80% interval |", "|---|---|---|---|---|---|---|"]
    for b in d.books:
        cdf = np.cumsum(fit.post[b])
        med, lo, hi = (math.exp(GRID[np.searchsorted(cdf, p)]) for p in (0.5, 0.1, 0.9))
        L.append(f"| {b} | {d.title[b][:40]} | {'elig.' if d.eligible[b] else 'pre-1950'} | "
                 f"{dollars(d.obs[(b, 'reference')])} | {dollars(d.ceiling[b]) if b in d.ceiling else '—'} | "
                 f"{dollars(med)} | {dollars(lo)}–{dollars(hi)} |")
    L += [""] + diagnostics(d, fit)

    priors = {e: class_prior(d, fit, d.books, e) for e in (True, False)}
    cw = class_weights(d, d.books)
    cands = candidates(d, fit, d.books)
    menu, trace = greedy_menu(cands, priors, cw, fit.rho, args.max_tiers)
    full = menu_value(menu, priors, cw, fit.rho)
    by = {c.name: c for c in cands}
    L += ["", "## The policy", "",
          "Greedy menu (each step adds the tier that most lowers the optimal policy's expected "
          "loss + cost per book in the fitted model; it stops below a cent of gain):", "",
          "| step | tier | $/book | bias | σ | expected loss + cost after |", "|---|---|---|---|---|---|"]
    for i, (nm, v) in enumerate(trace):
        c = by.get(nm)
        L.append(f"| {i} | {nm} | {f'{c.cost:.3f}' if c else '—'} | "
                 f"{f'×{math.exp(c.mu):.2f}' if c else '—'} | {f'{math.sqrt(c.s2):.2f}' if c else '—'} | {v:.2f} |")
    L += ["", "Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):", ""]
    for t in menu:
        without = menu_value([x for x in menu if x is not t], priors, cw, fit.rho)
        L.append(f"- {t.name}: {without - full:+.3f}")
    L += describe(d, menu, priors, fit.rho)
    L += ["", "Candidates the menu passed over: " + ", ".join(
        f"{c.name} (${c.cost:.3f}, σ {math.sqrt(c.s2):.2f})" for c in cands if c not in menu)]

    # --- leave one out, in parallel --------------------------------------------
    with ProcessPoolExecutor(args.workers) as ex:
        folds = list(ex.map(run_fold, [(d, b, o, args.max_tiers) for b in d.books]))
    pols: dict[str, list] = defaultdict(list)
    menus, paths = Counter(), {}
    for b, recs, mnu, path in folds:
        for name, bb, loss, spent in recs:
            pols[name].append((bb, loss, spent))
        menus.update(mnu)
        paths[b] = path
    rows = []
    for name, recs in pols.items():
        if len(recs) < 0.8 * len(d.books):
            continue
        w = sum(d.weight[x] for x, _, _ in recs)
        loss = sum(d.weight[x] * l for x, l, _ in recs) / w
        cost = sum(d.weight[x] * c for x, _, c in recs) / w
        rows.append((loss + cost, name, loss, cost, len(recs)))
    rows.sort()
    L += ["", "## Leave-one-out", "",
          "Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed "
          "through its recorded tier outputs and scored against its posterior from the sources that "
          "policy did not use.", "",
          "| policy | loss + cost | loss $ | API cost $ | books |", "|---|---|---|---|---|"]
    L += [f"| {nm} | {tot:.2f} | {ls:.2f} | {c:.3f} | {n} |" for tot, nm, ls, c, n in rows]
    L += ["", f"Tiers the greedy menu picked across the {len(d.books)} folds: "
          + ", ".join(f"{t} {k}/{len(d.books)}" for t, k in menus.most_common()), "",
          "| book | class | ref | EM median | cascade path | price | loss $ | API $ |",
          "|---|---|---|---|---|---|---|---|"]
    for b in d.books:
        path, y, spent, loss = paths[b]
        L.append(f"| {b} | {'elig.' if d.eligible[b] else 'pre-1950'} | {dollars(d.obs[(b, 'reference')])} | "
                 f"{dollars(median(fit.post[b]))} | {' → '.join(path) or 'stop at prior'} | {dollars(y)} | "
                 f"{loss:.2f} | {spent:.3f} |")
    text = "\n".join(L) + "\n"
    Path(args.out).write_text(text)
    print(text)


if __name__ == "__main__":
    main()
