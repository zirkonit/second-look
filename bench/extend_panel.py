"""Grow the benchmark panel, putting the new books where they tell us most
about the library-wide loss.

Strata are price band x routing class (BookFinder-eligible, or pre-1950
without an ISBN; old books under $20 form one stratum, they are few). The
quantity we care about is the library's total pricing loss, so each new draw
goes, greedily, to the stratum where one more book most reduces the
variance of a stratified estimate of that total:

    gain_h = N_h^2 S_h^2 (1/n_h - 1/(n_h + 1)),

with N_h books in the stratum, n_h already drawn, and S_h the spread of
pricing loss there, a share of the stratum's mean price: a low share in
cheap bands, where halving and rounding down absorb small errors, and a
high share in dear ones, where the $30 cliff and full-price books make every
error count. An optional floor first gives every stratum a few books. Within
a stratum the book is drawn at random (seeded), so stratum weights stay valid.

Round 2 (10 -> 30; shares assumed):

    python3 extend_panel.py --base sample10.csv --new 20 --seed 2210

Round 3 (30 -> 90; shares measured on the 30-book panel: leave-one-out loss
of the recommended policy is about 6% of value below $30 and 17% above, and
$30 of value is about $50 of books.csv price):

    python3 extend_panel.py --new 60 --seed 2211 --spread-lo 0.058 --spread-hi 0.17 --spread-edge 50 --floor 3

Round 4 (90 -> 250; strata are now the policy's segments, ISBN / no ISBN
1950+ or undated / pre-1950, and the shares were re-measured on the 90-book
panel: the leading policy's held-out loss has a within-band spread of about
3.1% of price up to $50 and 3.7% above):

    python3 extend_panel.py --base sample90.csv --new 160 --seed 2212 --spread-lo 0.031 --spread-hi 0.037 \
        --spread-edge 50 --floor 3 --classes segments

One volume per set: a title stem or an (author, year, price) triple already
in the panel rules a book out. A stratum that runs out of such books is capped
and its draws go elsewhere, so the panel gets exactly --new books and the
weights count the books actually drawn.

The panel being extended is backed up as sample<N>.csv; sample.csv is
rewritten with every book and post-stratified weights.
"""

from __future__ import annotations

import argparse
import csv
import random
import re
import shutil
from pathlib import Path

from select_books import BOOKS, clean_isbn

HERE = Path(__file__).resolve().parent
BANDS = [0, 5, 10, 20, 50, 100, 250]
OLD_BANDS = [0, 20, 50, 100, 250]  # few pre-1950 books are cheap; pool them


def eligible(isbn: str, note: str, year: str) -> bool:
    """BookFinder is likely to list it: an ISBN, an unknown year, or 1950+."""
    yr = int(year) if year.strip().isdigit() else None
    return (bool(isbn) and not note.endswith("fails")) or yr is None or yr >= 1950


def stem(title: str) -> str:
    """A set's name without its volume: one volume per set at most."""
    return re.split(r",?\s*\b(?:vol\.?|volume)\s", title.lower())[0].strip()[:30]


def segment(isbn: str, note: str, year: str) -> str:
    """The policy's segments: an ISBN; no ISBN, 1950+ or undated; pre-1950."""
    if isbn and not note.endswith("fails"):
        return "isbn"
    return "modern" if eligible(isbn, note, year) else "pre-1950"


CLASSES = "routing"  # set from --classes


def klass(isbn: str, note: str, year: str) -> str:
    if CLASSES == "segments":
        return segment(isbn, note, year)
    return "eligible" if eligible(isbn, note, year) else "pre-1950"


def stratum(price: float, cls: str) -> tuple[str, float, float]:
    edges = OLD_BANDS if cls == "pre-1950" else BANDS
    lo = max(e for e in edges if price >= e)
    nxt = [e for e in edges if e > lo]
    hi = nxt[0] if nxt else float("inf")
    return (cls, lo, hi)


def label(s: tuple[str, float, float]) -> str:
    cls, lo, hi = s
    return f"{cls} ${lo:g}–{'' if hi == float('inf') else f'{hi:g}'}".replace("–", "+") if hi == float("inf") \
        else f"{cls} ${lo:g}–{hi:g}"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--new", type=int, default=20)
    ap.add_argument("--seed", type=int, default=2210)
    ap.add_argument("--base", default=None, help="panel to extend (default: the current sample.csv)")
    ap.add_argument("--spread-lo", type=float, default=0.15, help="loss spread / mean price in cheap bands")
    ap.add_argument("--spread-hi", type=float, default=0.30, help="loss spread / mean price in dear bands")
    ap.add_argument("--spread-edge", type=float, default=20, help="bands ending at or below this are cheap")
    ap.add_argument("--floor", type=int, default=0, help="books every stratum gets before the greedy draws")
    ap.add_argument("--classes", choices=["routing", "segments"], default="routing",
                    help="routing: BookFinder-eligible vs pre-1950 (rounds 2-3); segments: ISBN / modern / pre-1950")
    ap.add_argument("--dry-run", action="store_true", help="print the allocation and picks, write nothing")
    args = ap.parse_args()
    global CLASSES
    CLASSES = args.classes

    sample_path = HERE / "sample.csv"
    if args.base:
        base = HERE / args.base
    else:
        n_now = sum(1 for _ in csv.DictReader(sample_path.open(encoding="utf-8")))
        base = HERE / f"sample{n_now}.csv"
        if not base.exists() and not args.dry_run:
            shutil.copy(sample_path, base)
        elif not base.exists():
            base = sample_path
    first = list(csv.DictReader(base.open(encoding="utf-8")))
    taken = {int(r["row"]) for r in first}

    pool: dict[tuple, list[dict]] = {}
    for i, r in enumerate(csv.DictReader(BOOKS.open(encoding="utf-8-sig"))):
        if not r["Price"].strip():
            continue
        isbn, note = clean_isbn(r["ISBN/ISSN"])
        price = float(r["Price"])
        s = stratum(price, klass(isbn, note, r["Year"]))
        pool.setdefault(s, []).append({**r, "row": i + 2, "price": price, "isbn": isbn, "isbn_note": note})

    N = {s: len(v) for s, v in pool.items()}
    mean = {s: sum(b["price"] for b in v) / len(v) for s, v in pool.items()}
    S = {s: (args.spread_lo if s[2] <= args.spread_edge else args.spread_hi) * mean[s] for s in pool}
    n = {s: 0 for s in pool}
    for r in first:
        row = next(b for v in pool.values() for b in v if b["row"] == int(r["row"]))
        n[stratum(row["price"], klass(row["isbn"], row["isbn_note"], row["Year"]))] += 1

    def set_key(author: str, year: str, price) -> tuple | None:
        """Volumes of one set share author, year and price even when their titles differ."""
        a, y = author.strip().lower(), str(year).strip()
        return (a, y, float(price)) if a and y else None

    rng = random.Random(args.seed)
    order = {}
    for s in sorted(pool, key=lambda s: (s[0], s[1])):
        cands = [b for b in pool[s] if b["row"] not in taken]
        rng.shuffle(cands)
        order[s] = cands

    # Allocate, pick, and if a stratum runs out of books not already represented
    # (another volume of a set in the panel), cap it and allocate again.
    cap = dict(N)
    while True:
        alloc = {s: min(max(args.floor - n[s], 0), cap[s] - n[s]) for s in pool}
        def gain(s):
            k = n[s] + alloc[s]
            if k >= cap[s]:
                return -1.0
            return N[s] ** 2 * S[s] ** 2 * ((1 / k if k else 1e9) - 1 / (k + 1))
        for _ in range(args.new - sum(alloc.values())):
            best = max(pool, key=gain)
            if gain(best) < 0:
                break
            alloc[best] += 1
        picked: list[dict] = []
        stems = {stem(r["title"]) for r in first}
        sets = {k for r in first if (k := set_key(r["author"], r["year"], r["price"]))}
        got = {s: 0 for s in pool}
        for s in sorted(pool, key=lambda s: (s[0], s[1])):
            for b in order[s]:
                if got[s] >= alloc[s]:
                    break
                st, sk = stem(b["Book Name"]), set_key(b["Author"], b["Year"], b["price"])
                if st in stems or (sk and sk in sets):  # one volume of a set at most
                    continue
                stems.add(st)
                if sk:
                    sets.add(sk)
                picked.append({**b, "_s": s})
                got[s] += 1
        short = [s for s in pool if got[s] < alloc[s]]
        if not short:
            break
        for s in short:
            cap[s] = n[s] + got[s]

    # Post-stratified weights over the whole panel.
    panel_n = {s: n[s] + got[s] for s in pool}
    def weight(price, isbn, note, year):
        s = stratum(price, klass(isbn, note, year))
        return N[s] / panel_n[s]

    fields = list(first[0].keys())
    out = []
    for r in first:
        r = dict(r)
        s = stratum(float(r["price"]), klass(r["isbn"], r["isbn_note"], r["year"]))
        r["band"] = label(s)
        r["band_size"] = N[s]
        r["weight"] = f"{weight(float(r['price']), r['isbn'], r['isbn_note'], r['year']):.1f}"
        out.append(r)
    for k, b in enumerate(picked, start=len(first) + 1):
        out.append({
            "book_id": f"b{k:02d}", "row": b["row"], "band": label(b["_s"]), "band_size": N[b["_s"]],
            "weight": f"{weight(b['price'], b['isbn'], b['isbn_note'], b['Year']):.1f}",
            "price": b["price"], "title": b["Book Name"], "author": b["Author"], "year": b["Year"],
            "isbn": b["isbn"], "isbn_note": b["isbn_note"], "isbn_raw": b["ISBN/ISSN"], "lccn": b["LCCN"],
            "asin": b["ASIN"], "signed": b["Signed"], "numbered": b["Numbered"],
        })
    if not args.dry_run:
        with sample_path.open("w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields)
            w.writeheader()
            w.writerows(out)

    print("stratum                      N   mean   panel (old+new)")
    for s in sorted(pool, key=lambda s: (s[0], s[1])):
        print(f"{label(s):<26} {N[s]:>4} {mean[s]:>6.0f}   {n[s]}+{got[s]}")
    print(f"\nweights sum to {sum(float(r['weight']) for r in out):.0f}")
    for r in out[len(first):]:
        ident = r["isbn"] or (f"LCCN {r['lccn']}" if r["lccn"] else "no id")
        print(f"{r['book_id']} {r['band']:<22} w={float(r['weight']):5.1f} ${float(r['price']):>7.2f} "
              f"{r['year'] or '-':>6}  {ident:<15} {r['title'][:58]}"
              + ("  [signed]" if str(r["signed"]).upper() == "TRUE" else ""))


if __name__ == "__main__":
    main()
