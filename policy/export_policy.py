# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy>=1.26"]
# ///
"""Export the selected policy for the app.

Fits the default model on every panel book, solves the selected menu
(BookFinder + Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high) for each
segment, and writes two files into ../app/packages/policy/:

  policy.json    everything the app's pricer needs at run time: the value
                 grids, each segment's prior, each source's bias and spread,
                 BookFinder's gap model, and the action table of the
                 stopping problem (for every set of sources already asked,
                 the next action at each posterior mean).
  fixtures.json  the Python replay of all panel books under that policy
                 (recorded figures in, path and price out), which the app's
                 parity test must reproduce exactly.

    uv run export_policy.py
"""
import json
import math
import sys
from datetime import datetime, timezone
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import em_cascade as E

MENU = [E.BF_TIER, "sol61-low", "terra61-medium", "sol62-high"]
MODELS = {  # what each source is, for the app's providers
    "terra61-medium": {"model": "gpt-6.1-terra", "effort": "medium"},
    "sol61-low": {"model": "gpt-6.1-sol", "effort": "low"},
    "sol62-high": {"model": "gpt-6.2-sol", "effort": "high"},
}
OUT = Path(__file__).resolve().parent.parent / "app" / "packages" / "policy"


def main() -> None:
    d = E.load()
    o = E.Opts()
    fit = E.em(d, d.books, o)
    assert fit.gap == "twopiece" and fit.segmented
    llm = [n for n in MENU if n != E.BF_TIER]
    # The app's posterior treats the appraisers' errors as independent, which
    # holds only while no two of them share a model family.
    assert len({E.family(n) for n in llm}) == len(llm)

    pri = {g: E.class_prior(d, fit, d.books, g) for g in E.SEGS}
    hits = E.class_hits(d, fit, d.books)
    cands = E.candidates(d, fit, d.books, 0.75)
    pols, segments = {}, {}
    for g in E.SEGS:
        tiers = E.with_hit(E.tiers_for(cands[g], MENU), hits[g])
        pol = E.solve(tiers, pri[g][1], fit.rho)
        pols[g] = pol
        segments[g] = {
            "name": E.SEG_NAME[g],
            "prior": {"m0": pri[g][0], "t2": pri[g][1]},
            "tiers": [
                {"name": t.name, "kind": "bookfinder" if t.name == E.BF_TIER else "llm",
                 "mu": t.mu, "s2": t.s2, "cost": t.cost, "hit": t.hit, **MODELS.get(t.name, {})}
                for t in pol.tiers],
            "ceiling": {"sc": fit.sc_g.get(g, fit.sc), "sd": fit.sd_g.get(g, fit.sd),
                        "piBad": fit.pi_g.get(g, fit.pi_bad)},
            "hitBit": pol.HIT,
            "actions": {str(mask): [int(a) for a in acts] for mask, acts in sorted(pol.action.items())},
        }

    policy = {
        "name": "second-look",
        "generated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "fittedOn": len(d.books),
        "menu": MENU,
        "threshold": E.THRESHOLD,
        "badDensity": E.BAD_DENSITY,
        "grid": {"lo": float(E.GRID[0]), "hi": float(E.GRID[-1]), "n": len(E.GRID)},
        "meanGrid": {"lo": float(E.M[0]), "hi": float(E.M[-1]), "n": len(E.M)},
        "segments": segments,
    }

    books = []
    for b in d.books:
        g = d.seg[b]
        m0, t2 = pri[g]
        y, spent, path, used = E.replay(b, d, fit, pols[g], m0)
        post = E.posterior(b, d, fit, used, m0, t2)
        books.append({
            "id": b, "segment": g,
            "figures": {n: d.obs.get((b, n)) for n in llm},
            "ceiling": d.ceiling.get(b),
            "path": path, "price": y, "value": E.median(post), "mean": float(post @ E.GRID),
        })
    fixtures = {"policyGenerated": policy["generated"], "books": books}

    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "policy.json").write_text(json.dumps(policy, separators=(",", ":")) + "\n")
    (OUT / "fixtures.json").write_text(json.dumps(fixtures, indent=0) + "\n")
    W = sum(d.weight.values())
    api = sum(d.weight[b] * E.replay(b, d, fit, pols[d.seg[b]], pri[d.seg[b]][0])[1] for b in d.books) / W
    print(f"wrote {OUT / 'policy.json'} ({(OUT / 'policy.json').stat().st_size // 1024} KB), "
          f"{len(books)} fixture books; in-sample API {100 * api:.1f} cents a book")
    for g in E.SEGS:
        s = segments[g]
        print(f"  {g}: prior ${math.exp(s['prior']['m0']):.0f}, tiers {[t['name'] for t in s['tiers']]}, "
              f"hit {hits[g]:.2f}, {len(s['actions'])} masks")


if __name__ == "__main__":
    main()
