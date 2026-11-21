"""Round 3's policy against round 4's on the 160 new books, paired.

Both are the segmented BookFinder + Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high
menu, solved by the DP. Round 3's is fit on the 90 old books (as it stood);
round 4's is fit, for each new book, on the 225 books outside its fold (the
10 folds em_cascade uses). Both are scored against one referee: the all-250
posterior from every source."""
import sys, json, math, csv
from concurrent.futures import ProcessPoolExecutor
from collections import Counter
import numpy as np
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
import em_cascade as E

MENU = [E.BF_TIER, "sol61-low", "terra61-medium", "sol62-high"]
SHORT = {"terra61-medium": "T", "sol61-low": "S61", "sol62-high": "S62h", "bookfinder": "BF"}

def policies(args):
    d, train = args
    f = E.em(d, train, E.Opts())
    pri = {g: E.class_prior(d, f, train, g) for g in E.SEGS}
    hits = E.class_hits(d, f, train)
    cb = E.candidates(d, f, train, 0.0)
    pols = {g: E.solve(E.with_hit(E.tiers_for(cb[g], MENU), hits[g]), pri[g][1], f.rho) for g in E.SEGS}
    return f, pri, pols

def play(args):
    d, train, test = args
    f, pri, pols = policies((d, train))
    out = {}
    for b in test:
        g = d.seg[b]
        y, sp, path, used = E.replay(b, d, f, pols[g], pri[g][0])
        out[b] = (y, sp, [SHORT.get(x.split(" ")[0], x) + (" (none)" if "(none)" in x else "") for x in path])
    return out

def main():
    d = E.load()
    old = [r["book_id"] for r in csv.DictReader(open(E.BENCH / "sample90.csv"))]
    new = [b for b in d.books if b not in old]
    order = sorted(d.books, key=lambda b: (d.seg[b], d.obs[(b, "reference")]))
    groups = [order[i::10] for i in range(10)]
    jobs = [(d, old, new)] + [(d, [x for x in d.books if x not in set(g)], [b for b in g if b in new]) for g in groups]
    with ProcessPoolExecutor(11) as ex:
        res = list(ex.map(play, jobs))
        fit_all = E.em(d, d.books, E.Opts())
    r3 = res[0]; r4 = {}
    for r in res[1:]:
        r4.update(r)
    w = E.sub_weights(d, new)
    rows = []
    for b in new:
        srcs = list(fit_all.sources) + ([E.CEIL] if E.CEIL not in fit_all.sources and b in d.ceiling else [])
        ref = E.posterior(b, d, fit_all, srcs)
        l3, l4 = E.expected_loss(r3[b][0], ref), E.expected_loss(r4[b][0], ref)
        rows.append(dict(b=b, seg=d.seg[b], w=w[b], value=E.median(ref), y3=r3[b][0], y4=r4[b][0], l3=l3, l4=l4,
                         c3=r3[b][1], c4=r4[b][1], p3=r3[b][2], p4=r4[b][2]))
    W = sum(r["w"] for r in rows)
    def summ(key_l, key_c, sub=None):
        R = [r for r in rows if sub is None or r["seg"] == sub]
        Wg = sum(r["w"] for r in R)
        return (sum(r["w"] * r[key_l] for r in R) / Wg, sum(r["w"] * r[key_c] for r in R) / Wg, len(R))
    out = {}
    for sub in (None, "isbn", "modern", "old"):
        R = [r for r in rows if sub is None or r["seg"] == sub]
        wt = np.array([r["w"] for r in R]); diff = np.array([(r["l4"] + r["c4"]) - (r["l3"] + r["c3"]) for r in R])
        m = float(wt @ diff / wt.sum()); se = float(np.sqrt((wt**2) @ (diff - m) ** 2) / wt.sum())
        l3, c3, n = summ("l3", "c3", sub); l4, c4, _ = summ("l4", "c4", sub)
        bf3 = sum(r["w"] for r in R if any(x.startswith("BF") for x in r["p3"])) / wt.sum()
        bf4 = sum(r["w"] for r in R if any(x.startswith("BF") for x in r["p4"])) / wt.sum()
        s62_3 = sum(r["w"] for r in R if "S62h" in r["p3"]) / wt.sum()
        s62_4 = sum(r["w"] for r in R if "S62h" in r["p4"]) / wt.sum()
        nbf3 = sum(1 for r in R if any(x.startswith("BF") for x in r["p3"]))
        nbf4 = sum(1 for r in R if any(x.startswith("BF") for x in r["p4"]))
        same = sum(1 for r in R if r["p3"] == r["p4"])
        out[sub or "all"] = dict(n=n, r3=(l3, c3, l3 + c3), r4=(l4, c4, l4 + c4), diff=(m, se), bf=(bf3, bf4), nbf=(nbf3, nbf4),
                                 s62=(s62_3, s62_4), same_path=same)
        print(f"{sub or 'all':7s} n={n:3d}  r3 loss {l3:.2f} + api {100*c3:.1f}¢ = {l3+c3:.2f} | r4 {l4:.2f} + {100*c4:.1f}¢ = {l4+c4:.2f} | "
              f"r4−r3 {m:+.3f} ± {se:.3f} | BF share {bf3:.0%}→{bf4:.0%} ({nbf3}→{nbf4} books) | S62h {s62_3:.0%}→{s62_4:.0%} | same path {same}/{n}")
    diffs = sorted(rows, key=lambda r: (r["l4"] + r["c4"]) - (r["l3"] + r["c3"]))
    print("\nbiggest r4 gains:")
    for r in diffs[:6]:
        print(f"  {r['b']} {r['seg']:6s} V ${r['value']:.0f}  r3 {'→'.join(r['p3'])} ${r['y3']:.0f} (loss {r['l3']:.2f})  r4 {'→'.join(r['p4'])} ${r['y4']:.0f} (loss {r['l4']:.2f})")
    print("biggest r4 losses:")
    for r in diffs[-6:]:
        print(f"  {r['b']} {r['seg']:6s} V ${r['value']:.0f}  r3 {'→'.join(r['p3'])} ${r['y3']:.0f} (loss {r['l3']:.2f})  r4 {'→'.join(r['p4'])} ${r['y4']:.0f} (loss {r['l4']:.2f})")
    json.dump({"summary": out, "rows": rows}, open(sys.argv[1], "w"), indent=1, default=float)

if __name__ == "__main__":
    main()
