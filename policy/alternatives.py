# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy>=1.26"]
# ///
"""The selected policy beside simpler ways of pricing the same books.

How much does the cascade buy over asking one appraiser? Each alternative
prices every book of the panel on the folds of `em_cascade.py --folds 10`
(fit on nine tenths, price the held-out tenth) and is scored as there:
dollars lost per book to mispricing plus API cost, against the every-source
referee and, on the 30 books that have one, the independent referee.

  the policy            Terra 6.1 medium + Sol 6.1 low -> Sol 6.2 high -> BookFinder
  two cheap             the optimal policy over the two cheap appraisers only
  <tier> corrected      one appraiser, its figure corrected by the fitted model
  <tier> at its word    one appraiser, its figure taken as the value
  BookFinder alone      BookFinder's delivered Good+ copy through the model; the prior on a miss
  fixed routing         see em_cascade.py (_replay_book)

"Valuable" counts the books whose every-source posterior (all-book fit) has
its median at $30 or more; "set aside" means the alternative prices the book
at $30 or more.

    uv run alternatives.py > alternatives.txt
"""
from __future__ import annotations

import math
from concurrent.futures import ProcessPoolExecutor

import numpy as np

import em_cascade as E

FULL = [E.BF_TIER, "sol61-low", "terra61-medium", "sol62-high"]
CHEAP2 = ["sol61-low", "terra61-medium"]
SINGLES = ["terra61-medium", "sol61-low", "sol62-high"]
MIN_SHARE = 0.75  # as in the round-4 run
FOLDS = 10


def play(args):
    d, test = args
    held = set(test)
    train = [x for x in d.books if x not in held]
    f = E.em(d, train, E.Opts())
    pri = {g: E.class_prior(d, f, train, g) for g in E.SEGS}
    hits = E.class_hits(d, f, train)
    cb = E.candidates(d, f, train, MIN_SHARE)
    pol = {(g, tuple(m)): E.solve(E.with_hit(E.tiers_for(cb[g], m), hits[g]), pri[g][1], f.rho)
           for g in E.SEGS for m in (FULL, CHEAP2)}
    out = {}
    for b in test:
        g = d.seg[b]
        m0, t2 = pri[g]
        srcs = list(f.sources) + ([E.CEIL] if E.CEIL not in f.sources and b in d.ceiling else [])
        full, indep = E.referees(b, d, f, srcs, cb[g], m0, t2)
        rec = {}

        def put(name, y, spent):
            y = float(y)
            rec[name] = (y, float(spent), E.expected_loss(y, full), None if indep is None else E.expected_loss(y, indep))

        for name, m in (("the policy", FULL), ("two cheap appraisers", CHEAP2)):
            y, sp, _path, _used = E.replay(b, d, f, pol[(g, tuple(m))], m0)
            put(name, y, sp)
        for t in SINGLES:
            if (b, t) in d.obs:
                put(f"{t} corrected", E.price(E.median(E.posterior(b, d, f, [t], m0, t2))), d.cost[(b, t)])
                put(f"{t} at its word", E.price(d.obs[(b, t)]), d.cost[(b, t)])
        if (b, E.BF_TIER) in d.cost:
            got = b in d.ceiling
            put("BookFinder alone", E.price(E.median(E.posterior(b, d, f, [E.CEIL] if got else [], m0, t2))),
                d.cost[(b, E.BF_TIER)])
        spent, est, ok = 0.0, None, True  # the fixed routing, as in em_cascade._replay_book
        if d.eligible[b]:
            spent += d.cost.get((b, E.BF_TIER), 0.0)
            est = d.obs.get((b, "bf_good"))
        if est is None:
            for t, gate in (("sol62-medium", 0), ("sol62-high", 30)):
                if est is not None and est <= gate:
                    break
                if (b, t) not in d.obs:
                    ok = False
                    break
                spent += d.cost.get((b, t), 0.0)
                est = d.obs[(b, t)]
        if ok and est is not None:
            put("fixed routing", E.price(est), spent)
        put("a price from the prior", E.price(math.exp(m0)), 0.0)
        out[b] = rec
    return out


NAMES = ["the policy", "two cheap appraisers", "terra61-medium corrected", "sol61-low corrected",
         "sol62-high corrected", "terra61-medium at its word", "sol61-low at its word", "sol62-high at its word",
         "BookFinder alone", "fixed routing", "a price from the prior"]


def main() -> None:
    d = E.load()
    order = sorted(d.books, key=lambda b: (d.seg[b], d.obs[(b, "reference")]))
    groups = [order[i::FOLDS] for i in range(FOLDS)]
    with ProcessPoolExecutor(FOLDS) as ex:
        res = {}
        for r in ex.map(play, [(d, g) for g in groups]):
            res.update(r)
        fit = E.em(d, d.books, E.Opts())
    value = {}
    for b in d.books:
        srcs = list(fit.sources) + ([E.CEIL] if E.CEIL not in fit.sources and b in d.ceiling else [])
        value[b] = E.median(E.posterior(b, d, fit, srcs))
    ind_books = [b for b in d.books if res[b]["the policy"][3] is not None]
    w_ind = E.sub_weights(d, ind_books)

    def score(name, books, wt, col):
        """Weighted loss + cost per book, and its paired difference from the policy with a standard error."""
        B = [b for b in books if name in res[b]]
        w = np.array([wt[b] for b in B])
        mine = np.array([res[b][name][col] + res[b][name][1] for b in B])
        base = np.array([res[b]["the policy"][col] + res[b]["the policy"][1] for b in B])
        diff = mine - base
        mean = float(w @ diff / w.sum())
        se = float(np.sqrt((w**2) @ (diff - mean) ** 2) / w.sum())
        return float(w @ mine / w.sum()), mean, se, len(B)

    print(f"{len(d.books)} books, {FOLDS} folds. Loss = mispricing + API cost, $ per book; "
          f"'vs policy' is the paired difference on the books both priced, ± its standard error.\n")
    print(f"{'alternative':28s} {'books':>5s} {'every source':>12s} {'vs policy':>14s} {'API ¢':>6s} "
          f"{'valuable set aside':>19s} {'cheap set aside':>16s}   {'independent (30)':>16s} {'vs policy':>14s}")
    for nm in NAMES:
        tot, dm, se, n = score(nm, d.books, d.weight, 2)
        B = [b for b in d.books if nm in res[b]]
        api = sum(d.weight[b] * res[b][nm][1] for b in B) / sum(d.weight[b] for b in B)
        hi = [b for b in B if value[b] >= 30]
        lo = [b for b in B if value[b] < 30]
        tp = sum(res[b][nm][0] >= 30 for b in hi)
        fp = sum(res[b][nm][0] >= 30 for b in lo)
        ti, di, si, ni = score(nm, ind_books, w_ind, 3)
        vs = "—" if nm == "the policy" else f"{dm:+.2f} ± {se:.2f}"
        vi = "—" if nm == "the policy" else f"{di:+.2f} ± {si:.2f}"
        print(f"{nm:28s} {n:5d} {tot:12.2f} {vs:>14s} {100 * api:6.1f} {f'{tp} of {len(hi)}':>19s} "
              f"{f'{fp} of {len(lo)}':>16s}   {ti:13.2f} ({ni:2d}) {vi:>14s}")

    S = [b for b in d.books if "sol62-high at its word" in res[b]]
    print(f"\nOn the {len(S)} books where Sol 6.2 high ran (the dearer books: it was run where another figure "
          f"or the reference price was over $20):\n")
    for nm in ("the policy", "sol62-high corrected", "sol62-high at its word", "terra61-medium corrected",
               "sol61-low corrected"):
        tot, dm, se, n = score(nm, S, d.weight, 2)
        api = sum(d.weight[b] * res[b][nm][1] for b in S) / sum(d.weight[b] for b in S)
        vs = "—" if nm == "the policy" else f"{dm:+.2f} ± {se:.2f}"
        print(f"{nm:28s} {n:5d} {tot:12.2f} {vs:>14s} {100 * api:6.1f}")


if __name__ == "__main__":
    main()
