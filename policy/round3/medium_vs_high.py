# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy>=1.26"]
# ///
"""Sol 6.2 medium or Sol 6.2 high as the expensive step? Leave-one-out, paired: the three-tier policy with Sol 6.2 high vs with Sol
6.2 medium, plus medium run at high's thresholds (DP solved with medium's
figures but high's price, so it escalates exactly as rarely).

    uv run medium_vs_high.py > medium_vs_high.txt    # about 5 minutes
"""
import sys, math
from dataclasses import replace
from concurrent.futures import ProcessPoolExecutor
import numpy as np
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
import em_cascade as E

BASE = ["sol61-low", "terra61-medium"]
def variants(cands):
    hi, me = cands["sol62-high"], cands["sol62-medium"]
    out = {}
    for bf in (False, True):
        pre = ([cands[E.BF_TIER]] if bf else []) + [cands[n] for n in BASE]
        tag = " + BookFinder" if bf else ""
        out["high" + tag] = pre + [hi]
        out["medium" + tag] = pre + [me]
        out["medium at high's thresholds" + tag] = pre + [replace(me, cost=hi.cost)]
    return out

def fold(args):
    d, b, o = args
    train = [x for x in d.books if x != b]
    f = E.em(d, train, o)
    srcs = list(f.sources) + ([E.CEIL] if E.CEIL not in f.sources and b in d.ceiling else [])
    pri = {g: E.class_prior(d, f, train, g) for g in E.SEGS}
    hits = E.class_hits(d, f, train)
    m0, t2 = pri[d.seg[b]]
    cands = E.candidates(d, f, train)[d.seg[b]]
    full, indep = E.referees(b, d, f, srcs, cands, m0, t2)
    res = {}
    for name, menu in variants(cands).items():
        p = E.solve(E.with_hit(sorted(menu, key=lambda t: t.cost), hits[d.seg[b]]), t2, f.rho)
        y, sp, path, used = E.replay(b, d, f, p, m0)
        left = E.posterior(b, d, f, [s for s in srcs if s not in used], m0, t2)
        res[name] = dict(full=E.expected_loss(y, full) + sp, indep=None if indep is None else E.expected_loss(y, indep) + sp,
                         left=E.expected_loss(y, left) + sp, api=sp,
                         s62=any(x.startswith("sol62") for x in path))
    return b, res

def frozen(d, o, fit_all, train, test):
    f = E.em(d, train, o)
    pri = {g: E.class_prior(d, f, train, g) for g in E.SEGS}
    hits = E.class_hits(d, f, train)
    cands_by = E.candidates(d, f, train, 0.0)
    out = {}
    for b in test:
        srcs = list(fit_all.sources) + ([E.CEIL] if E.CEIL not in fit_all.sources and b in d.ceiling else [])
        ref = E.posterior(b, d, fit_all, srcs)
        m0, t2 = pri[d.seg[b]]
        out[b] = {}
        for name, menu in variants(cands_by[d.seg[b]]).items():
            p = E.solve(E.with_hit(sorted(menu, key=lambda t: t.cost), hits[d.seg[b]]), t2, f.rho)
            y, sp, path, used = E.replay(b, d, f, p, m0)
            out[b][name] = dict(frozen=E.expected_loss(y, ref) + sp, api=sp, s62=any(x.startswith("sol62") for x in path))
    return out

if __name__ == "__main__":
    d = E.load(); o = E.Opts()
    with ProcessPoolExecutor(6) as ex:
        res = dict(ex.map(fold, [(d, b, o) for b in d.books]))
    import csv
    train = [r["book_id"] for r in csv.DictReader(open(E.BENCH / "sample30.csv"))]
    fz = frozen(d, o, E.em(d, d.books, o), train, [b for b in d.books if b not in train])
    names = list(next(iter(res.values())).keys())
    def summ(get, books, ref):
        w = np.array([d.weight[b] for b in books])
        vals = {n: np.array([get(b, n) for b in books]) for n in names}
        print(f"\n{ref} ({len(books)} books)")
        for n in names:
            diff = vals[n] - vals["high"]; m = float(w @ diff / w.sum())
            se = float(np.sqrt((w**2) @ (diff - m) ** 2) / w.sum())
            print(f"  {n:40s} {float(w @ vals[n] / w.sum()):.2f}   vs high {m:+.2f} ± {se:.2f}")
    allb = d.books
    summ(lambda b, n: res[b][n]["full"], allb, "every source")
    ib = [b for b in allb if res[b]["high"]["indep"] is not None]
    summ(lambda b, n: res[b][n]["indep"], ib, "independent")
    summ(lambda b, n: res[b][n]["left"], allb, "left unused")
    summ(lambda b, n: fz[b][n]["frozen"], list(fz), "frozen 30->60")
    W = sum(d.weight[b] for b in allb)
    print("\nAPI $/book and share of books reaching a Sol 6.2 tier (weighted, LOO):")
    for n in names:
        print(f"  {n:40s} {sum(d.weight[b] * res[b][n]['api'] for b in allb) / W:.3f}   "
              f"{100 * sum(d.weight[b] for b in allb if res[b][n]['s62']) / W:.0f}%  ({sum(res[b][n]['s62'] for b in allb)}/90 panel)")
