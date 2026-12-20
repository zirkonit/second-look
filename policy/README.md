# Cascade policy from the 250-book panel

`em_cascade.py` reads the benchmark in `../bench/` and writes `report.md`. The
report covers:

- latent values and structural checks;
- the greedy policy and every combination of the candidates, with
  BookFinder-first variants;
- 10-fold cross-validation under three referees;
- a frozen out-of-sample test;
- the pre-registered selection, and the same selection without the
  left-unused referee.

With 10 folds it runs in about two minutes. `sensitivity/` holds the same
report under eight other assumptions. `round3_vs_round4.py` (output in
`round3_vs_round4.txt`) pits round 3's policy against round 4's on the 160
new books. `round2/` and `round3/` keep the 30- and
90-book analyses (script, report, README) as they stood.

    uv run em_cascade.py --min-share 0.75 --frozen sample90.csv --folds 10
                         [--anchor soft|bookfinder|llm|reference] [--anchor-sd 0.35]
                         [--gap twopiece|flat|halfnormal] [--rho R] [--pooled] [--k-seg 8]
                         [--sample sample.csv] [--out FILE]

## From the fit to the app

`export_policy.py` fits the default model on all 250 books, solves the
selected menu for each segment, and writes two files into
`../app/packages/policy/`:

- `policy.json`: what the app's pricer needs at run time. For each segment
  it holds the value prior, each source's bias and spread, BookFinder's gap
  model, and the action table of the stopping problem.
- `fixtures.json`: the Python replay of every panel book under that policy.
  The app's parity test must reproduce each path and price exactly.

    uv run export_policy.py

The app asks its sources with the benchmark's prompts
(`../app/apps/pricer/src/sources`). A refit and a re-export are needed
whenever those prompts, the models or the efforts change.

## Exact prices

`exact_policy.py` refits the policy to predict a book's value itself at every
price (loss |estimate − V|) instead of FOPAL's price. It fits on 350 books:
the panel, the 100 books of the December 3 rehearsal run with whatever
sources the policy asked there, and the expert's 56 prices by hand as one
more annotator. It scores five policies by 10-fold cross-validation on the
panel and writes everything to `exact/`: `report.md`, the cross-validation
records, and two policy files in the app's layout with their replay
fixtures. `exact/parity.ts` loads those files with the app's own policy code
and checks every replay. Nothing in `../app/` changes; the app's `price()`
would have to honor `priceRule` before it could run one of these files.

    uv run exact_policy.py [--no-hand]
    node --experimental-strip-types policy/exact/parity.ts      # from project/

`em_cascade.py --price-rule exact` runs the full report under the same
target on the panel alone.

## Time as well as money

`timed_policy.py` charges 0.1¢ for every second a book waits and lets the
policy ask several sources at once: a batch costs the sum of its API costs
and the longest of its recorded waits. The stopping problem becomes one over
batches, still solved exactly. With time free and batches off it reproduces
`em_cascade.solve` cell for cell. Eight policies (exact value or FOPAL's
price; cost only, cost + time one at a time, cost + time with batches, and
the last with the live BookFinder agent) are cross-validated on the panel.
The output goes to `timed/`; the exported files encode each action as a
bitmask of sources asked together, which the app cannot run yet.

    uv run timed_policy.py

## Training process

Every fold repeats these steps on the nine tenths of the books it doesn't
hold out.

1. **Learn a model of the sources (EM).** Each book's value is hidden. EM
   learns each tier's bias and noise, the error correlation within a model
   family, BookFinder's gap, mismatch rate and hit rate, and a prior over
   values. It learns all of these per **segment** (ISBN; no ISBN, 1950+ or
   undated; pre-1950), each pulled toward the pooled values by 8 pseudo-books.
2. **Plan within the model (backward induction).** For a given set of
   sources, it finds the exact optimal adaptive policy: stop, or which source
   to call next, given everything returned so far. Each segment gets its own
   policy.
3. **Score every set of sources.** The four candidates give 15 subsets, plus
   7 with BookFinder forced first: 22 policies, each solved by step 2 and
   replayed on the held-out books.
4. **Select by a rule fixed in advance.** A policy qualifies if, under every
   referee, it is within one paired standard error of that referee's best. The
   cheapest qualifier wins. If none qualifies, the smallest worst-case gap,
   measured in standard errors, wins. Since round 4 the left-unused referee
   is left out of the rule (see *Selection*).

## Data

- **Books:** 250. The 30 of round 2, the 60 of round 3, and 160 drawn by
  segment × price band with loss spreads re-measured on the 90
  (`../bench/README.md`, round 4). Most new books sit between $5 and $50.
  By segment: 72 ISBN, 99 no ISBN (1950+ or undated), 79 pre-1950.
- **Terra 6.1 medium and Sol 6.1 low:** all 250 books.
- **Sol 6.2 high:** 197 books. That's the first 90, plus the 107 new ones
  where the reference, Terra, Sol 6.1 low or BookFinder said over $20.
- **Sol 6.2 medium:** the first 90 only. It's now a source, not a candidate,
  so medium against high can't be retested on the new books.
- **BookFinder v2:** all 250. It found a delivered Good+ price for 216.
- **Other tiers:** nine more ran on the first 30 books only. They inform
  those books' values and serve as the independent referee.

## What changed in round 4

1. **10-fold cross-validation instead of leave-one-out.**
   - Leave-one-out needs one EM fit per book: 250, each about 30 seconds.
     On a loaded machine that ran for 2½ hours without finishing.
   - With `--folds 10` the books are spread over segments and prices into ten
     folds, and each fold is held out in turn. Policies are solved once per
     fold and segment.
   - Each fit sees 225 books instead of 249, so scores run a little higher. On
     the 90-book panel, 5-fold put the leading policy at $1.15 against $1.05
     under leave-one-out, tied with the same top policies.
2. **Candidates: tiers run on at least 75% of books.** Sol 6.2 high ran on
   79%, so the old 90% threshold would have dropped it.
3. **Each referee's books are weighted to the library by their own strata**
   (`sub_weights()`; see the structural checks).
4. **"No figure" column.** It counts books where a policy calls Sol 6.2 high
   below the $20 trigger, where it never ran, so the policy pays and learns
   nothing.
   - Sol 6.2 high alone hits this on all 53 books without it, so it can't be
     scored.
   - Menus with Sol 6.2 high and only one of the two cheap tiers hit it on
     4–13 books.
   - No leading policy hits it.
5. **Frozen test, 90 → 160.** EM, the priors and the hit rates are fit on
   the 90 old books only. Every policy then prices the 160 new books.
6. **Two bugs fixed.**
   - The DP's smoothing kernel could outgrow the value grid when a segment's
     prior is wide, which crashed the frozen fit.
   - The cascade-path table showed the fixed routing's API cost instead of the
     cascade's.

## Structural checks (what they caught)

- **The independent referee was misweighted.** Its 30 books carried
  whole-panel weights. The new draws went mostly to cheap strata, which cut
  the old cheap books' weights far more than the dear ones'. So within those
  30, dear books counted too much.
  - "Price from the prior" jumped from $6.02 to $13.25 a book on the same
    books.
  - Each subset is now weighted by its own strata, and the level is back to
    $6.25. The frozen test's 160 books get the same treatment. Strata with no
    new book, the dearest, drop out of it.
- **The left-unused referee is no longer usable.** It judges each policy by
  the sources the policy didn't run.
  - On the 160 new books no tier outside the candidates ever ran. A policy
    that runs every candidate is judged there by the books.csv price and the
    value prior alone.
  - The four-tier policy is the best under the every-source referee, yet
    $0.83 ± 0.23 behind under left unused.
  - Round 3 had already flagged this lean; on 160 bare books it decides the
    pre-registered pick (see *Selection*).
- **BookFinder's gap shrinks with value on pre-1950 books.** Ceiling over
  value, by value, for genuine ceilings:

  | | under $10 | $10–30 | $30–100 | over $100 | slope (z) |
  |---|---|---|---|---|---|
  | all books | ×1.22 | ×1.21 | ×1.15 | ×0.92 | −0.05 (−1.2) |
  | ISBN | ×1.16 | ×0.98 | ×0.93 | ×1.02 | −0.09 (−2.1) |
  | pre-1950 | ×2.72 | ×1.52 | ×1.43 | ×1.05 | −0.32 (−3.0) |

  - Shipping (a median $4–7, a fixed dollar amount) explains little overall.
  - Pre-1950 asks sit far above value on cheap books and close to it on dear
    ones. The model's single gap spread for the segment (0.66) therefore
    overstates BookFinder's noise on exactly the dear pre-1950 books where the
    policy calls it.
  - The evidence above $100 is 7 books.
- **Mismatched listings flagged** (P ≥ 0.9). A flagged ceiling drops out of
  that book's value.
  - From earlier rounds: b30, b54, b63, b65.
  - New: b117 and b135, both $30–40 against values near $7. b193 is a
    Nickleby at $5 against $25, b198 *Walker Evans at Work* at $231 against
    $18, and b204 *Leonardo da Vinci* at $14 against $37.
  - The two new signed books, b139 ($3.85 against $63) and b141 ($4.17
    against $36), are flagged the same way. The mismatch mixture now absorbs
    the signed-copy blind spot.
- **Asks far above value are not mismatches.** b215 (one 1903 Dickens
  volume, $183) and b240 ($133) sit far above value. A ceiling only bounds
  value from above, so the two-piece gap absorbs them.
- **All three candidate LLMs run higher on pre-1950 books.** Sol 6.1 low is
  +0.13 in log (z 4.6), Terra 6.1 medium +0.11 (z 4.1), Sol 6.2 high +0.13
  (z 4.1). Round 3 saw a hint of this; with 79 pre-1950 books it's clear. The
  segments absorb it: pre-1950 ×1.36 against ×1.19–1.23 elsewhere for the
  cheap tiers.
- **Errors drift with value.**
  - The GPT tiers drift up slightly (slope +0.03 to +0.12).
  - The Claude tiers drift down (−0.05 to −0.14; Sonnet 5.5 low, which
    prices from memory, −0.45).
  - The slopes are small for the candidates (+0.03 to +0.05). Not acted on.
- **Calibration** against BookFinder's scale, pooled over segments:

  | tiers | round 4 | round 3 |
  |---|---|---|
  | Sol 6.2 high | ×1.11 | ×1.13 |
  | Terra 6.1 medium, Sol 6.1 low | ×1.25–1.27 | ×1.30–1.31 |
  | books.csv reference | ×1.48 | ×1.72 |

  The delivered Good+ price sits at a median ×1.18 of value (×1.05 with an
  ISBN).

## Segments

In the model (`report.md` → *Sources by segment*):

| | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950 (79) |
|---|---|---|---|
| BookFinder bias, planning spread | ×1.06, 0.33 | ×1.34, 0.44 | ×1.47, 0.66 |
| BookFinder mismatch share | 0.07 | 0.10 | 0.04 |
| BookFinder genuine copy found | 92% | 80% | 68% |
| Sol 6.1 low / Terra 6.1 medium σ | 0.16 / 0.17 | 0.24 / 0.20 | 0.18 / 0.18 |
| Sol 6.2 high σ | 0.14 | 0.24 | 0.21 |
| value prior (median) | $8 | $11 | $21 |

- **ISBN books:** the hypothesis still holds. BookFinder sits near value
  there (×1.06), and its hit rate on the 160 new books was 51 of 52.
- **Other books:** BookFinder asks run high and spread wide.
- **LLM tiers:** they are also tightest on ISBN books.

## Comparison

Loss + API cost per book, $, weighted to the library. Lower is better.

- **every source:** each book's posterior from every source, with parameters
  fit without its fold. It contains the policy's own figures, so it leans
  toward policies that use more tiers.
- **independent:** the 30 books where nine other tiers ran, scored by seven
  of them plus the books.csv price. No candidate, no candidate's sibling and
  no BookFinder figure feeds it.
- **left unused:** round 2's referee. Broken on the 160 new books (see above).
- **frozen:** the 90-book fit pricing the 160 new books, scored against the
  every-source referee.

| policy | every source (250) | independent (30) | left unused (250) | frozen (160 new) | API ¢ |
|---|---|---|---|---|---|
| Terra 6.1 medium + Sol 6.1 low → Sol 6.2 high → BookFinder | **1.43** | 1.81 | 3.70 | 1.37 | 14.1 |
| same, without BookFinder | 1.44 | 1.89 | 3.60 | 1.39 | 13.2 |
| same, BookFinder first on every book | 1.45 | 1.86 | 3.88 | 1.38 | 20.1 |
| Terra 6.1 medium + Sol 6.1 low → BookFinder | 1.51 | 1.98 | 2.96 | **1.36** | 10.9 |
| Terra 6.1 medium + Sol 6.1 low | 1.56 | 1.95 | 3.06 | 1.42 | 10.0 |
| Sol 6.1 low → Sol 6.2 high | 1.98 | **1.75** | 2.96 | 1.60 | 17.3 |
| Sol 6.1 low alone | 2.33 | 1.85 | 2.98 | 2.10 | 6.2 |
| Terra 6.1 medium alone | 2.17 | 2.16 | 3.00 | 1.90 | 4.8 |
| fixed routing (202 books) | 5.57 | 3.59 | 5.92 | — | 8.3 |
| price from the prior | 7.20 | 6.25 | 7.20 | — | 0 |

- **Terra 6.1 medium + Sol 6.1 low is the floor of every good policy.**
  Either alone costs $0.5–0.8 a book more under every source and frozen.
- **Sol 6.2 high on top:**
  - $0.12 better under every source (1.56 → 1.44);
  - $0.03 better frozen (1.42 → 1.39);
  - $0.06 better under the independent referee;
  - worse only under left unused.
- **BookFinder on top of that, as an optional step:** −$0.02 ± 0.02 (every
  source), −$0.08 (independent), −$0.02 (frozen). Without Sol 6.2 high it's
  worth more: −$0.05 (every source) and −$0.06 (frozen).
- **BookFinder forced first** costs 6¢ more API per book and saves about 3¢
  of loss. Net, it trails the same menu with BookFinder chosen per book by
  $0.01–0.05.
- **The fixed routing** is a baseline with nothing learned in it:
  BookFinder's Good+ price without shipping for a book with an ISBN or
  printed since 1950; otherwise, or on a miss, a Sol 6.2 medium appraisal,
  with Sol 6.2 high asked as well above $30. It loses $1.8–4.1 per book more
  than the leading policy. It is scored on the 202 books that have the
  Sol 6.2 medium figure it needs.

## Against one appraiser

How much does the cascade buy over simply asking one model? `alternatives.py`
prices every book on the same ten folds with simpler alternatives and scores
them the same way (`alternatives.txt`). Loss is mispricing plus API cost,
dollars per book; "valuable" books are the 68 valued at $30 or more.

| alternative | every source (250) | vs the policy | API ¢ | valuable set aside | cheap set aside | independent (30) |
|---|---|---|---|---|---|---|
| the policy | **1.43** | — | 14.1 | 66 of 68 | 6 of 182 | 1.81 |
| two cheap appraisers, corrected, no escalation | 1.56 | +0.14 ± 0.05 | 10.0 | 65 of 68 | 4 of 182 | 1.95 |
| Terra 6.1 medium alone, corrected | 2.17 | +0.74 ± 0.18 | 4.8 | 62 of 68 | 6 of 182 | 2.16 |
| Sol 6.1 low alone, corrected | 2.33 | +0.90 ± 0.25 | 6.2 | 58 of 68 | 3 of 182 | 1.85 |
| Terra 6.1 medium alone, at its word | 5.31 | +3.88 ± 0.45 | 4.8 | 68 of 68 | 38 of 182 | 5.30 |
| Sol 6.1 low alone, at its word | 5.20 | +3.77 ± 0.53 | 6.2 | 68 of 68 | 32 of 182 | 5.19 |
| BookFinder alone | 6.11 | +4.68 ± 0.79 | 7.2 | 17 of 68 | 6 of 182 | 4.74 |
| a price from the prior | 7.20 | +5.77 ± 0.82 | 0 | 0 of 68 | 0 of 182 | 6.25 |

- **One appraiser taken at its word** loses almost four times what the policy
  does. It misses no valuable book, but it runs a quarter to a third high and
  sets aside 32 to 38 cheap books with them.
- **Correcting that one answer** with the fitted bias and prior closes most of
  the gap ($5.2–5.3 to $2.2–2.3) and costs nothing extra. It misses 6 to 10 of
  the 68 valuable books.
- **The cascade closes the rest**: a second cheap opinion ($1.56), then Sol 6.2
  high and BookFinder where they pay ($1.43), with 2 valuable books missed.
- **Depth alone does not help.** Sol 6.2 high ran on 197 books (the dearer
  ones). There, alone and corrected, it loses $3.78 at 25.6¢ a book, and
  $5.76 at its word; the policy loses $2.14 at 18.0¢.
- **A caution.** On the 30 books with an independent referee, the alternatives
  taken at their word trail as far, but one corrected appraiser ($1.85 for
  Sol 6.1 low, $2.16 for Terra) cannot be told from the policy ($1.81):
  +0.04 ± 0.26 and +0.35 ± 0.26.

## Sensitivity

`sensitivity/`: every setting, 10-fold, with the frozen test.

| setting | pre-registered rule, all four referees | without left unused |
|---|---|---|
| default (segments, pull 8) | BF + Sol 6.1 low + Terra (10.9¢) | BF + Sol 6.1 low + Terra + Sol 6.2 high (14.1¢), **qualifies** |
| pooled | the same (11.4¢) | the same (14.8¢) |
| pull 2 | the same (11.2¢) | the same (14.3¢) |
| pull 20 | the same (11.0¢) | the same (14.0¢), **qualifies** |
| LLM anchor | the same (11.7¢) | the same (16.3¢), **qualifies** |
| tight anchor (0.15) | the same (10.9¢) | the same (14.1¢), **qualifies** |
| ρ = 0 | the same (10.8¢) | the same (14.3¢), **qualifies** |
| ρ = 0.8 | the same (11.4¢) | the same (14.1¢), **qualifies** |
| hard ceiling (`flat`) | Sol 6.1 low + Terra (6.2¢), qualifies | the same |

- **The pick no longer moves with the settings.** In round 3 it differed
  from the default's in seven of eight settings. Now each selection gives the same
  policy in every setting where BookFinder is a candidate. Under the hard
  ceiling it isn't, because a hard ceiling is not a noisy measurement.
- **BookFinder is in every one of those picks.**
- **The hard ceiling** still collapses values onto the tightest listings.
  Its absolute losses mean nothing.

## Selection

`report.md` → *Selection*, and *Selection with the left-unused referee
(round 3's rule)* for comparison.

**Decided 2026-11-18: the left-unused referee leaves the rule.** It judges
each policy by the sources it didn't run. On the 160 new books only the
candidates ran, so it can't score a policy that runs them all. Dropping a
referee after seeing results changes a pre-registered rule. The case rests on
that structure, not on which pick comes out.

- **Selected: Terra 6.1 medium + Sol 6.1 low → Sol 6.2 high → BookFinder**
  (14.1¢). It qualifies: best under every source, +0.06 ± 0.12 independent,
  +0.01 ± 0.06 frozen. It's the first policy in four rounds to meet the rule.
  It qualifies in six of the eight settings where BookFinder is a candidate,
  and wins the fallback in the other two.
- **Round 3's four-referee rule would pick Terra 6.1 medium + Sol 6.1 low →
  BookFinder** (10.9¢; no policy qualifies). That pick is decided by the
  broken referee. Adding Sol 6.2 high to it:
  - costs $0.74 a book under left unused;
  - saves $0.08 (every source) and $0.17 (independent);
  - is even frozen (+$0.01).

  Sol 6.2 high is exactly the tier that removes the last LLM source left
  unused on the new books.

**What the data now settle:**
- Terra 6.1 medium and Sol 6.1 low belong on every book.
- BookFinder earns a per-book place on valuable books. It's in every pick
  where it's a candidate, and never first on every book.
- The fixed routing loses $1.8–4.1 a book more than the selected policy.

**Still open:**
- Sol 6.2 high above about $25 costs about 3¢ a book. Net of that, it gains
  $0.08 (every source) and $0.17 (independent, ±0.2), and breaks even on the
  160 new books, which are mostly cheap.
- Medium against high (round 3: undecided) wasn't retested.

## The policy

The bias-corrected value is the posterior median of everything run so far.
Thresholds come from the all-book fit.

1. **Terra 6.1 medium** (4.8¢) on every book. Stop under about $4.
2. **Sol 6.1 low** (6.2¢). Stop under about $25 in every segment. If Terra
   alone says over about $46–55, Sol 6.2 high goes first.
3. **Sol 6.2 high** (26¢) from about $25–26.
4. **BookFinder** (7–8¢) after Sol 6.2 high:
   - **ISBN books** (44% of the library): from about $27–35;
   - **no ISBN, 1950+ or undated** (40%): from about $29–38;
   - **pre-1950** (16%): around the $30 cliff, then from about $98.

**On the panel** (all-book fit): BookFinder runs on 59 books (15 ISBN, 29
modern, 15 pre-1950). API runs 11¢ a book on ISBN books, 14¢ on modern ones
and 22¢ on pre-1950 ones.

**The four-referee rule's pick, for reference:** Terra 6.1 medium + Sol 6.1
low → BookFinder, with BookFinder in place of Sol 6.2 high.
- Stop after Sol 6.1 low under about $22–28.
- BookFinder after that: ISBN from about $26, modern from about $24–28,
  pre-1950 at $30–32 and from about $61.

## Round 3 against round 4

Same menu (Terra 6.1 medium, Sol 6.1 low, Sol 6.2 high, BookFinder), same
DP, fit on different data. Round 3's thresholds were recomputed from
`round3/em_cascade.py` on `sample90.csv`.

| segment | round 3 (90 books) | round 4 (250 books) |
|---|---|---|
| all | Terra; Sol 6.1 low from ~$4; stop under ~$25 ($28 pre-1950) | the same; stop under ~$25 everywhere |
| ISBN | Sol 6.2 high and BookFinder from ~$26; BookFinder first from ~$37 | Sol 6.2 high from ~$26, then BookFinder from ~$27 |
| no ISBN, 1950+ or undated | Sol 6.2 high from ~$26; BookFinder after it from ~$67 | Sol 6.2 high from ~$25; BookFinder after it from ~$38 |
| pre-1950 | Sol 6.2 high from ~$28; BookFinder after it at $28–36 and from ~$108; first from ~$133 | Sol 6.2 high from ~$26; BookFinder after it at $29–33 and from ~$98 |

**Head-to-head on the 160 new books** (`round3_vs_round4.py`). Round 3's
policy is fit on its 90 books. Round 4's is fit, for each new book, on the 225 books outside that
book's fold. Both are scored against the all-250 every-source posterior.
Loss + API, $ per book; the new books are weighted by their own strata.

| | books | round 3 | round 4 | round 4 − round 3 | BookFinder called on |
|---|---|---|---|---|---|
| all | 160 | 1.37 | 1.34 | −0.03 ± 0.05 | 9 → 32 books |
| ISBN | 52 | 0.77 | 0.69 | −0.07 ± 0.03 | 5 → 13 |
| no ISBN, 1950+ or undated | 67 | 1.60 | 1.71 | +0.11 ± 0.09 | 4 → 16 |
| pre-1950 | 41 | 2.51 | 2.24 | −0.26 ± 0.14 | 0 → 3 |

- **Overall it's a wash** (−$0.03 ± 0.05). Most of the new books are cheap,
  and on them both policies stop after the same cheap tiers: the paths match
  on 101 of 160.
- **Better on ISBN books** (two standard errors). This isn't BookFinder:
  the 13 ISBN books where it now runs contribute nothing. The gain
  (−$0.06 of −$0.07) comes from books where both policies take the same
  path, so it's calibration. The 250-book fit reads the same estimates about
  8% higher.
- **Better on pre-1950 books** (two standard errors). Most of it comes from
  a few dear books:
  - the 3 where BookFinder now runs, −$0.12;
  - books where Sol 6.2 high and Sol 6.1 low swapped order (b231, b244).
- **Worse on modern books without an ISBN** (one standard error), and this
  one is BookFinder. Of the +$0.11, +$0.07 comes from the 14 books where
  round 4 now calls it (cost included).
  - On these books its earlier start ($38 against $67) didn't pay.
  - The biggest single loss, b190, isn't BookFinder's doing: a fold policy
    opened with Sol 6.1 low, BookFinder found nothing, and the price landed at
    $56 against about $40.
- **The comparison favours round 4 a little.** Its fits include other new
  books, drawn from the same strata as the test books.

## Tiers for the full run

- **Run:** Terra 6.1 medium and Sol 6.1 low on every book; Sol 6.2 high above
  about $25. BookFinder after Sol 6.2 high: from about $27–38 for ISBN and
  modern books, and about $98 for pre-1950 ones.
- **Optional:** Sol 6.2 medium on the books above $25, to settle medium
  against high on valuable books (about 1.3¢ a book overall).
- **Calibration sample:** BookFinder on a few hundred books of all values,
  so the scale and its gap model keep being re-estimated.

## Limits

- **Only 30 books have an independent referee.** The 220 others are judged
  by referees that contain candidate tiers.
- **The left-unused referee is out of action** wherever only the candidates
  ran.
- **BookFinder's independence is assumed.** The LLMs search the same
  listings, so its error probably correlates with theirs somewhat. That would
  flatter BookFinder. Against that, its pre-1950 gap is overstated on dear
  books.
- **The frozen test has no book from the dearest strata.** They were used up
  by earlier rounds.
- **Sol 6.2 high has no figure on the 53 books below the trigger.** That
  makes any policy calling it on cheap books unscorable there. The leading
  policies never do.
- **The scale is still an assumption:** that the typical cheapest delivered
  Good+ copy sits near value.
