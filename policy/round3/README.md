# Cascade policy from the 90-book panel

`em_cascade.py` reads the benchmark in `../bench/` and writes `report.md`. The
report covers:

- latent values and structural checks;
- the greedy policy, small fixed menus and BookFinder-first variants;
- leave-one-out under three referees;
- a frozen out-of-sample test.

It runs in about 2½ minutes (90 folds in parallel). `sensitivity/` holds the
same report under other assumptions. `medium_vs_high.py` compares Sol 6.2
medium and Sol 6.2 high as the expensive step. `round2/` keeps the 30-book analysis
(script, report, README) as it stood.

    uv run em_cascade.py [--frozen sample30.csv] [--anchor soft|bookfinder|llm|reference]
                         [--anchor-sd 0.35] [--gap twopiece|flat|halfnormal] [--rho R]
                         [--pooled] [--k-seg 8] [--min-share 0.9] [--sample sample.csv] [--out FILE]

## Training process

Every leave-one-out fold repeats these steps on the other 89 books.

1. **Learn a model of the sources (EM).** Each book's value is hidden. EM
   learns each tier's bias and noise, the error correlation within a model
   family, BookFinder's gap, mismatch rate and hit rate, and a prior over
   values. It learns all of these per **segment**, defined by features known
   before any call: ISBN; no ISBN, 1950+ or undated; pre-1950. Each segment's
   estimates are pulled toward the pooled ones by 8 pseudo-books.
2. **Plan within the model (backward induction).** For a given set of
   available sources, it finds the exact optimal adaptive policy: stop, or
   which source to call next, given everything returned so far. Every order
   and subset inside the set is considered, and each segment gets its own
   policy.
3. **Score every set of sources.** All 31 non-empty subsets of the five
   candidates, plus the 15 with BookFinder forced first, give 46 policies.
   Each is solved by step 2 and scored on the held-out book. Nothing is chosen
   by hand. In earlier drafts this step used a hand-written list, which is how
   the Sol 6.2 medium twin of the leading policy went unscored.
4. **Select by a rule fixed in advance.** A policy qualifies if, under every
   referee, it is within one paired standard error of that referee's best. The
   cheapest qualifier wins. If none qualifies, the smallest worst-case gap,
   measured in standard errors, wins.

Why not give step 2 all five sources and take its answer? Its answer is only
as good as the model, and the model overvalues second opinions. Round 2's
7-tier cascade lost under leave-one-out, and a planner given Sol 6.2 medium
escalated half the books to it for nothing. Steps 3–4 judge every set on
held-out books instead.

## Data

- **Books:** the 30 of round 2, plus 60 drawn by Neyman allocation with loss
  spreads *measured* on those 30. Every price band gets at least three books.
  Most new draws went to valuable and pre-1950 books, where the dollars at
  stake are (`../bench/extend_panel.py`).
- **Tiers on all 90 books:** Sol 6.1 low, Terra 6.1 medium, Sol 6.2 medium
  and Sol 6.2 high. The nine other tiers ran on the first 30 books only. They
  still inform those books' values, and seven of them, every one outside the
  candidates' model families, serve as independent referees.
- **BookFinder v2 on all 90:** it found a delivered Good+ price for 78 books,
  48 eligible and 30 pre-1950.

## What changed in the model

1. **BookFinder per book.** BookFinder is now a candidate the optimal policy
   can call on any book.
   - For planning, its delivered Good+ price is a noisy measurement of value.
     It uses the mean and spread of the fitted two-piece gap, and its error is
     assumed independent of every LLM's.
   - It returns a genuine ceiling for 97% of ISBN books, 72% of other modern
     books and 74% of pre-1950 books.
   - A miss costs the book's share of the batch and adds nothing.
   - Replays use the exact ceiling likelihood, so a mismatched listing is
     discounted on that book.
   - There are also BookFinder-first variants that copy the order of the check by hand.
2. **One referee per comparison.** Every policy is scored against the same
   referee for a book; the referees are described in the comparison section
   below.
3. **Paired standard errors.** Each policy's gap to the best carries one.
4. **Frozen test.** `--frozen sample30.csv` fits EM, the priors and the hit
   rates on the first 30 books only, then prices the 60 new books. This tests
   round 2 on books it never saw.
5. **Segments.** Every source's parameters, and the value prior, are fit per
   segment (see *Segments* below). `--pooled` turns this off; `--k-seg` sets
   the pull toward the pooled values.

## Structural checks (what they caught)

- **The round-2 scoring broke on the new books.** Round 2 scored each policy
  against the value implied by the sources *it* left unused. On a book with
  only the four candidate tiers, a policy that runs all four is then judged by
  the books.csv price and the prior alone.
  - That pulls a valuable book's "truth" toward typical values. On b77 every
    tier says $110–275, yet the leftover referee says $41.
  - The all-four-tier menu came out at $3.00 per book against $1.24 under a
    common referee. That gap is an artifact of the referee, not the menu.
- **The GPT tiers' errors look correlated, but aren't, once corrected.**
  Residuals against a shared consensus correlate at +0.2 to +0.3. Removing
  the consensus's own noise brings the four core tiers to −0.23 to −0.03,
  all within noise of zero. Within one family (Sol 6.2 medium and high), the
  correlation is +0.23 ± 0.13.
- **BookFinder is noisier on valuable books, and above all without an ISBN**
  (see *Segments*).
  - Under the segmented model, the delivered Good+ price sits at ×1.17 of
    value (median), and 25 of 78 prices sit below value.
  - Pooled over all books, asks above value spread 0.64 in log and listings
    below 0.31. On the 30-book panel these were 0.35 and 0.25.
  - The cheapest copy in any condition, with shipping, centres on value
    (×1.02), but it is no less noisy (robust spread 0.39 against 0.36).
- **Mismatched listings flagged:**
  - b30, a reprint at $28 against a value near $934;
  - b54 (*The Giant Story Book*), $3.98 against $21;
  - b65 (*A President's Odyssey*, signed), an $11 copy against $44;
  - b49 (a 1965 Sears catalogue), $178 against $23.
- **Signed copies are a BookFinder blind spot.** BookFinder found four of the
  five signed books (b60, b65, b78, b87). All four delivered prices sit at
  ×0.26–0.59 of value, priced as ordinary copies. The LLM prompts say "signed";
  BookFinder's search doesn't.
- **Calibration** against BookFinder's scale:

  | tiers | bias (pooled over segments) |
  |---|---|
  | GPT 6.2 (Sol medium/high) | ×1.13 |
  | Terra 6.1 medium, Sol 6.1 low | ×1.30–1.31 |
  | books.csv reference | ×1.72 |

  The scale keeps moving: Sol 6.2 sat at ×0.99–1.01 in round 2, ×1.06 under
  the pooled 90-book model, and ×1.13 with segments. With segments, the tight
  ISBN ceilings carry more weight in setting it.
- **Two LLM tiers run higher on pre-1950 books:** Sol 6.1 low by +0.11 in
  log (z 2.7) and Sol 6.2 high by +0.13 (z 3.0). The segmented model absorbs
  this through its per-segment biases.
- **Unchanged flags:** Sonnet 5.5 low prices from memory, and Astra 6.2 high's
  error drifts upward with value.

## Segments

Three hypotheses were tested, all features known before any call:
- **BookFinder is a much stronger source for books with an ISBN** (strong
  hypothesis).
- **It works better for more recent books** (weaker).
- **LLMs may behave differently** from segment to segment.

**Direct test, before any modelling.** Each source's error on a book was
measured against the value from every *other* source, as a robust spread in
log with an 80% bootstrap interval:

| BookFinder, delivered Good+ | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950 (38) |
|---|---|---|---|
| found a copy | 20/20 | 28/32 | 30/38 |
| mismatched listings | 0 | 3 | 1 |
| robust spread | **0.18** (0.07–0.26) | 0.33 (0.19–0.55) | 0.68 (0.47–0.82) |

- **ISBN: confirmed.** With an ISBN, BookFinder is about as accurate as an
  LLM tier (0.18–0.19). An ISBN reaches the exact edition; a title search
  drags in reprints and other editions.
- **Recency: supported, but tangled with ISBN.** Books from 2000 on show 0.16
  (12 books), against 0.43–0.66 for older ones, but most of them have ISBNs.
  Among books without one, 1950+ beats pre-1950, with overlapping intervals.
- **LLMs: little difference.** Sol 6.2 medium and high look a little noisier
  on pre-1950 books (σ 0.20 against 0.15). Biases differ by ±0.08 at most.

**In the model.** EM fits each segment's parameters, pulled toward the pooled
ones by 8 pseudo-books (`report.md` → *Sources by segment*):

| BookFinder | ISBN | no ISBN, 1950+ or undated | pre-1950 |
|---|---|---|---|
| spread used for planning | 0.35 | 0.48 | 0.57 |
| mismatch share | 0.03 | 0.14 | 0.06 |
| genuine copy found | 97% | 72% | 74% |

The pull is the dial that decides how good BookFinder looks on ISBN books:
its planning spread is 0.29 with a pull of 2, 0.35 at 8, and 0.41 at 20. The
LLM tiers stay within ±0.05 of each other across segments.

**The policy now differs by segment**, as the hypothesis predicts:
- **ISBN books:** BookFinder runs from about $26. Above about $37 it runs
  *before* Sol 6.2 high.
- **No ISBN, 1950+ or undated:** it runs only after Sol 6.2 high, from about
  $67.
- **Pre-1950:** after Sol 6.2 high from about $108, and before it from about
  $133.

**Segmented against pooled.** Absolute losses can't be compared across the
two models, because the price scale moved: LLM biases are ×1.07–1.38 with
segments, against ×1.06–1.23 pooled. Within each model, the pre-registered
rule picks:
- **pooled:** BookFinder + Sol 6.1 low + Sol 6.2 medium + Sol 6.2 high
  (18.6¢);
- **segmented:** BookFinder + Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high
  (14.1¢).

With segments, every referee's best policy includes BookFinder.

## Comparison

Loss + API cost per book, $, weighted to the library, from the segmented model
(the default). Lower is better. The four referees:

- **every source:** each book's posterior from every source, with
  parameters fit without the book. This is the strongest referee, but it
  contains the policy's own figures, so it leans toward policies that use more
  tiers.
- **independent:** on the 30 books where nine other tiers ran, the posterior
  from seven of them plus the books.csv price. Terra 6.1 low and high are left
  out because they are siblings of a candidate. No candidate, no sibling and
  no BookFinder figure feeds it.
- **left unused:** round 2's referee, the sources the policy didn't use. It
  leans against policies that use more tiers.
- **frozen:** the 30-book fit pricing the 60 new books, scored against the
  every-source referee.

| policy | every source (90) | independent (30) | left unused (90) | frozen (60 new) |
|---|---|---|---|---|
| Terra 6.1 medium + Sol 6.1 low → Sol 6.2 high → BookFinder | 1.05 | 1.73 | 1.80 | 1.37 |
| same, without BookFinder | 1.07 | 1.78 | 1.82 | 1.50 |
| same, BookFinder first on every book | 1.13 | 1.82 | 1.92 | 1.44 |
| Terra 6.1 medium + Sol 6.1 low → Sol 6.2 *medium* → BookFinder | 1.10 | 1.97 | 1.91 | 1.58 |
| same (medium), without BookFinder | 1.12 | 2.02 | 1.94 | 1.42 |
| BookFinder + Sol 6.1 low + Sol 6.2 medium + Sol 6.2 high (pooled model's pick) | 1.18 | 1.85 | 1.85 | 1.61 |
| Sol 6.1 low → Sol 6.2 medium (round 2's pick) | 1.25 | 1.89 | 1.77 | 1.52 |
| Sol 6.1 low → Sol 6.2 high | 1.45 | 1.80 | 1.94 | 1.67 |
| all four LLM tiers | 1.06 | 1.95 | 2.55 | 1.57 |
| Sol 6.2 medium alone | 1.53 | 2.37 | 1.74 | 1.84 |
| Sol 6.2 high alone | 1.63 | 1.94 | 1.86 | 2.05 |
| fixed routing | 4.05 | 3.39 | 4.26 | — |
| best of all 46 | 1.05 | 1.73 | 1.70 | 1.26 |

The first row is best under the every-source and independent referees. It is
$0.10 behind the best under left unused and $0.11 behind under frozen, both
within about one standard error.

- **Two-stage beats one tier.** Sol 6.2 medium or high alone costs $0.2–0.8
  per book more than the best cascade, except under the left-unused referee,
  which by construction favours single tiers.
- **BookFinder as an optional last step:** −$0.02, −$0.05, −$0.02 and
  −$0.13 against the same menu without it. Across the sensitivity settings it
  ranges from −$0.13 to +$0.06, so it doesn't always help.
- **BookFinder forced first** always costs more than BookFinder chosen by
  the policy: +$0.02 to +$0.14 per book in every setting and under every
  referee.
- **The leading policy beats the fixed routing** by $1.7–3.0 per book.

**Sensitivity** (`sensitivity/`). The pull variants and the pooled model
include the frozen test, so they have four referees; the other variants have
three.

| setting | pre-registered rule's pick | API ¢ |
|---|---|---|
| default (segments, pull 8) | BookFinder + Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high | 14.1 |
| ρ = 0.8 | the same | 13.7 |
| LLM anchor | Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high (qualifies) | 14.4 |
| tight anchor (0.15) | Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high | 13.5 |
| ρ = 0 | Sol 6.1 low + Terra 6.1 medium + Sol 6.2 high (qualifies) | 13.4 |
| pull 2 | Sol 6.1 low + Terra 6.1 medium | 10.5 |
| pull 20 | BookFinder + Sol 6.1 low + Terra 6.1 medium + Sol 6.2 medium | 16.7 |
| hard ceiling (`flat`) | Sol 6.1 low + Terra 6.1 medium + Sol 6.2 medium | 7.0 |
| pooled | BookFinder + Sol 6.1 low + Sol 6.2 medium + Sol 6.2 high | 18.6 |

- **Sol 6.1 low + Terra 6.1 medium on every book** is in eight of the nine
  picks, all but the pooled one.
- **The expensive step varies:** Sol 6.2 high in six picks, Sol 6.2 medium
  in three. BookFinder is in four.
- **Leading policy, every-source referee:** within $0.08 of the best in every
  setting but the LLM anchor, where it trails by $0.20 ± 0.21.
- **The hard ceiling (`flat`)** still collapses values onto the tightest
  listings, and the slack check flags it. Its absolute losses mean nothing.

## Selection over every combination

`report.md` → *Selection*. **No policy qualifies under the rule**, with or
without segments. None of the 46 is within one standard error of the best
under all four referees, so the fallback (smallest worst-case gap, measured
in standard errors) decides:
- **With segments:** BookFinder + Sol 6.1 low + Terra 6.1 medium + Sol 6.2
  high (14.1¢; worst gap 1.3 standard errors).
- **Pooled:** BookFinder + Sol 6.1 low + Sol 6.2 medium + Sol 6.2 high
  (18.6¢).

That says as much about the evaluation as about the policies:
- **The referees disagree by construction.** The left-unused referee
  penalizes multi-tier policies, and the every-source referee favours them.
- **The fallback rewards noise.** A gap measured in standard errors looks
  smaller when the comparison is noisier.
- **The clean referee can't discriminate much.** Thirty books with
  independent tiers leave many policies within one standard error of each
  other.
  - That referee once contained Terra 6.1 low and high, siblings of the
    candidate Terra 6.1 medium. It now excludes every candidate's model
    family.

**What the data do settle:**
- The leading policy beats the fixed routing by $1.7–3.0 per book.
- Sol 6.1 low and Terra 6.1 medium belong on every book.
- BookFinder earns a per-book place on valuable books, earliest on ISBN
  books, but never first on every book.
- The choice of expensive step (Sol 6.2 high or medium), and whether to add
  BookFinder at all, are worth a few cents per book and are not settled.
  Settling them needs more independently refereed books: run tiers from other
  model families on the 60 new books.

## Leading candidate

This is the pre-registered rule's pick under the segmented model. The
bias-corrected value is the posterior median of everything run so far.

1. **Terra 6.1 medium** (4.8¢) on every book. Stop if the value is under
   about $4.
2. **Sol 6.1 low** (6.3¢) on the rest. Stop if the two together say under
   about $25 ($28 for pre-1950 books).
3. **By segment:**
   - **ISBN books** (45% of the library): Sol 6.2 high (26¢) from about $26,
     with BookFinder (8¢) as well. From about $37, BookFinder runs first.
   - **No ISBN, 1950+ or undated** (39%): Sol 6.2 high from about $26;
     BookFinder after it from about $67.
   - **Pre-1950** (16%): Sol 6.2 high from about $28; BookFinder after it from
     about $108, or before it from about $133.
   - In every segment BookFinder also runs on a few books just around the $30
     cliff.

**On the panel:** 40 books stop after the cheap tiers (two after Terra
alone) and 50 go on. BookFinder runs on 25 books: 6 ISBN, 5 modern and 14
pre-1950. It finds nothing on 3. Weighted to the library, the policy costs
about 14.1¢ per book.

**Sol 6.2 high or medium?** Medium has about the same measured bias and
spread at half the price, and the first version of this analysis never scored
it. `medium_vs_high.py` does, paired, leave-one-out, under the segmented
model (`medium_vs_high.txt`).

- **The price matters less than it looks.** Weighted to the library, only
  about 12% of books reach the expensive step: the valuable ones. Running
  medium at high's thresholds saves about 1¢ per book (13.8¢ → 12.6¢).
- **On those books the referees split.** Medium at high's thresholds against
  high:
  - every source: +$0.01 ± 0.04;
  - independent: +$0.13 ± 0.11;
  - left unused: −$0.03 ± 0.10;
  - frozen: −$0.19 ± 0.10.

  The clean referee leans toward high and the out-of-sample test toward
  medium, each by one to two standard errors.
- **The policy the optimizer builds around medium is worse.** Because medium
  is cheaper, the planner escalates 55% of books instead of 12%. That costs
  17.9¢ per book and trails high by $0.05 ± 0.06 (every source) and
  $0.24 ± 0.13 (independent). The model overvalues a second opinion on books
  worth $10–30.

**Undecided.** High is in the leading policy because the selection rule
picked it, not because the data prefer it. If medium is used, it should run at
high's thresholds. Running both on books above about $25 in the full run
settles it for about 1.3¢ per book overall.

## Tiers for the full run

- **Run:** Terra 6.1 medium and Sol 6.1 low on every book; Sol 6.2 high
  above about $25. BookFinder v2 on ISBN books above about $26, other modern
  books above about $67, and pre-1950 books above about $108.
- **Also run Sol 6.2 medium on books above about $25.** That's roughly 12% of
  the library, or about 1.3¢ per book overall, and it settles medium against
  high on the valuable books, where the panel has only 13 above $100.
- **Calibration sample:** run BookFinder on a few hundred books of all values,
  so the scale and its gap model keep being re-estimated.

## Limits

- **Only 30 books have an independent referee.** The 60 new books can be
  judged only by referees that include candidate tiers.
- **BookFinder's independence is assumed.** The LLMs search the same
  listings, so its error probably correlates with theirs somewhat, which would
  flatter BookFinder. Against that, its ISBN planning spread (0.35, pulled
  toward the pooled value) exceeds its measured robust spread (0.18), which
  undervalues it.
- **Three segments from 20–38 books each.** The pull toward the pooled
  values guards against overfitting. Its strength (8 pseudo-books) is a
  judgement call, and the expensive step changes with it.
- **The scale is still an assumption:** that the typical cheapest delivered
  Good+ copy equals value.
