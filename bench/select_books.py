"""Pick the books for the cost benchmark: a stratified sample over price bands.

books.csv carries a representative price for each book. It is not ground
truth and never reaches a model; here it only defines the strata. Each
sampled book keeps its stratum weight (books in the band / books drawn from
it), so a per-book mean over the sample extrapolates to the whole library
without over-counting the expensive tail we deliberately over-sample.

    python3 select_books.py --n-per-band 1,2,2,2,1,1,1 --seed 221

Writes sample.csv (with the price, for analysis only) next to this file.
"""

from __future__ import annotations

import argparse
import csv
import random
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
BOOKS = HERE.parent / "books.csv"

# Lower edges of the price bands, in dollars. The last band is open-ended.
BAND_EDGES = [0, 5, 10, 20, 50, 100, 250]


def isbn10_ok(s: str) -> bool:
    if not re.fullmatch(r"\d{9}[\dX]", s):
        return False
    total = sum((10 - i) * (10 if c == "X" else int(c)) for i, c in enumerate(s))
    return total % 11 == 0


def isbn13_ok(s: str) -> bool:
    if not re.fullmatch(r"\d{13}", s):
        return False
    total = sum((1 if i % 2 == 0 else 3) * int(c) for i, c in enumerate(s))
    return total % 10 == 0


def clean_isbn(raw: str) -> tuple[str, str]:
    """Return (isbn, note). Spreadsheet damage is common in this column:
    13-digit ISBNs shown as 9.78071E+12 have lost digits for good, and
    ISBN-10s that began with 0 have lost the zero."""
    s = raw.strip().replace("-", "").replace(" ", "").upper()
    if not s:
        return "", ""
    if "E+" in s:
        return "", "isbn_lost_to_scientific_notation"
    if isbn13_ok(s) or isbn10_ok(s):
        return s, ""
    if re.fullmatch(r"\d{8}[\dX]", s) and isbn10_ok("0" + s):
        return "0" + s, "isbn_leading_zero_restored"
    return s, "isbn_check_digit_fails"


def band_of(price: float) -> int:
    band = 0
    for i, edge in enumerate(BAND_EDGES):
        if price >= edge:
            band = i
    return band


def band_label(i: int) -> str:
    lo = BAND_EDGES[i]
    hi = BAND_EDGES[i + 1] if i + 1 < len(BAND_EDGES) else None
    return f"${lo}+" if hi is None else f"${lo}-{hi}"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--n-per-band", default="1,2,2,2,1,1,1")
    ap.add_argument("--seed", type=int, default=221)
    ap.add_argument("--out", default=str(HERE / "sample.csv"))
    args = ap.parse_args()
    alloc = [int(x) for x in args.n_per_band.split(",")]
    assert len(alloc) == len(BAND_EDGES)

    rows = list(csv.DictReader(BOOKS.open(encoding="utf-8-sig")))
    pool: list[dict] = []
    for i, r in enumerate(rows):
        # Set members (", vol. 2") stay in: the benchmark should extrapolate
        # to every book in the list.
        if not r["Price"].strip():
            continue
        isbn, note = clean_isbn(r["ISBN/ISSN"])
        pool.append({**r, "row": i + 2, "price": float(r["Price"]),
                     "isbn": isbn, "isbn_note": note})

    rng = random.Random(args.seed)
    picked: list[dict] = []
    for b, k in enumerate(alloc):
        members = [r for r in pool if band_of(r["price"]) == b]
        # With two or more draws, split them between books a barcode can
        # look up and books it cannot, since those are priced differently.
        with_isbn = [r for r in members if r["isbn"] and not r["isbn_note"].endswith("fails")]
        without = [r for r in members if r not in with_isbn]
        draws: list[dict] = []
        if k >= 2 and with_isbn and without:
            draws += rng.sample(with_isbn, k // 2)
            draws += rng.sample(without, k - k // 2)
        else:
            draws += rng.sample(members, k)
        for r in draws:
            r["band"] = band_label(b)
            r["band_size"] = len(members)
            r["weight"] = len(members) / k
        picked += draws

    fields = ["book_id", "row", "band", "band_size", "weight", "price",
              "title", "author", "year", "isbn", "isbn_note", "isbn_raw",
              "lccn", "asin", "signed", "numbered"]
    with open(args.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        for n, r in enumerate(picked, 1):
            w.writerow({
                "book_id": f"b{n:02d}", "row": r["row"], "band": r["band"],
                "band_size": r["band_size"], "weight": f"{r['weight']:.1f}",
                "price": r["price"], "title": r["Book Name"], "author": r["Author"],
                "year": r["Year"], "isbn": r["isbn"], "isbn_note": r["isbn_note"],
                "isbn_raw": r["ISBN/ISSN"], "lccn": r["LCCN"], "asin": r["ASIN"],
                "signed": r["Signed"], "numbered": r["Numbered"],
            })
    total_w = sum(r["weight"] for r in picked)
    print(f"{len(picked)} books from a pool of {len(pool)} (weights sum to {total_w:.0f})")
    for n, r in enumerate(picked, 1):
        ident = r["isbn"] or (f"LCCN {r['LCCN']}" if r["LCCN"] else "no id")
        print(f"b{n:02d} {r['band']:>9} w={r['weight']:5.1f} ${r['price']:>7.2f}  "
              f"{r['Year'] or '-':>5}  {ident:<16} {r['Book Name'][:60]}"
              + ("  [signed]" if r["Signed"].upper() == "TRUE" else "")
              + (f"  [{r['isbn_note']}]" if r["isbn_note"] else ""))


if __name__ == "__main__":
    main()
