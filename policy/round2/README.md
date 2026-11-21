# Cascade policy from the 30-book panel

`em_cascade.py` reads the benchmark in `../bench/` and writes `report.md`. The
report covers latent values, structural checks, the greedy policy, small fixed
menus and leave-one-out. It runs in about 20 seconds (30 folds in parallel).
`sensitivity/` holds the same report under other assumptions.

    uv run em_cascade.py [--anchor soft|bookfinder|llm|reference] [--anchor-sd 0.35]
                         [--gap twopiece|flat|halfnormal] [--rho R] [--out FILE]

## Data

- **Books:** the first 10 books, plus 20 chosen by greedy Neyman allocation
  over price band × routing class (`../bench/extend_panel.py`). Each new book
  goes where it most reduces the variance of the library's total pricing loss,
  which means the $30 cliff and the high-value tail. Ten of the twenty are
  pre-1950 books. Weights are post-stratified to the 1,448 priced books.
- **Tiers kept:** 13. Luna 6 low; Terra 6.1 low, medium and high; Sol 6.1
  low; Sol 6.2 medium and high; Astra 6.2 high; Haiku 5.5 low, medium, high
  and xhigh; Sonnet 5.5 low.
- **BookFinder v2** (`../bench/bookfinder_v2.ts`): the cheapest Good+ copy
  *delivered to the US*, run on all 30 books. 26 have a ceiling, 10 of them
  pre-1950.

## Model

1. **EM over annotators.** An annotator network in the manner of Dawid and Skene, made continuous. Each tier
   has its own bias and noise, and errors are correlated between efforts of
   one model family (ρ estimated at 0.48).
2. **BookFinder as a noisy ceiling.** The relation `log U − log V` is a
   two-piece normal with its mode at 0. Asks sit above value with a learned
   spread (0.35), and listings below value with a learned spread (0.25). A
   ceiling can also be a mismatch (a reprint, another edition, a whole set),
   and EM learns how often that happens (9%).
3. **Soft scale anchor.** The LLM consensus is a prior on the overall price
   level, N(0, 0.35²) in log. The typical ceiling, not the tightest one,
   pulls it.
4. **Loss and policy.** Loss is `|p(x) − p(V)|`, priced at half below $30 and
   in full from $30. Backward induction over tier subsets gives the policy.
   Menus are scored by leave-one-out against each book's posterior from the
   sources the policy did not use.

## Structural checks (what they caught)

- **Round 1's "BookFinder at 0.55×" was the missing shipping.** BookFinder's
  Good+ price without shipping sits at ×0.64–0.86 of value. The delivered
  price sits at ×1.00, with shipping a median $4.00 (range $0–43).
- **A hard ceiling is the wrong model.** Treating each ceiling as nearly exact
  (`--gap flat`) lets the few tightest listings set every book's value. Every
  LLM then comes out ×1.5–2.1 high, and values sit ×1.59 below the typical
  ceiling. The slack check flags exactly this.
- **Two ceilings are mismatches.** For b30 (*My Travels in Europe and America*,
  1895), BookFinder found a $28 copy against a consensus near $960, almost
  surely a modern reprint. For b27 (one volume of *Johnson's Cyclopaedia*), it
  found $153, likely a whole set. EM gives each a mismatch probability of
  about 1.0.
- **Sonnet 5.5 low prices from memory.** It searched on 2 of 30 books, and its
  error shrinks toward typical values: slope −0.49 against value, z = −4.0. It
  overprices cheap books and underprices valuable ones.
- **Two smaller value drifts:** Astra 6.2 high (+0.12, z = 3.3) and Haiku 5.5
  medium (−0.16, z = −2.4).
- **Calibration against the BookFinder-anchored scale:**

  | tiers | bias |
  |---|---|
  | GPT 6.2 (Sol medium/high, Astra high) | ×0.96–1.01, calibrated |
  | Terra 6.1, Sol 6.1 low | ×1.17–1.21 |
  | Luna 6 low and every Haiku effort | ×1.26–1.31 |
  | books.csv reference | ×1.57 |

- **No tier errs differently on pre-1950 books** (no |z| > 2). That's what
  makes borrowing the scale from BookFinder books for the books without
  ceilings tolerable.

## Which tiers, and the policy

The greedy menu, chosen inside the fitted model, wants seven tiers. Under
leave-one-out it loses to small menus, because the model overrates stacking
cheap tiers. Cheap and strong tiers err in opposite directions on the same
books (residual correlation −0.23), and per-family correlation can't
represent that.

Leave-one-out loss + API cost per book, $, in each of six settings. The
settings are: the default; a hard ceiling (`flat`); the LLM anchor alone; a
tight anchor (0.15); and ρ = 0 and 0.8.

| policy | default | flat | LLM | sd 0.15 | ρ 0 | ρ 0.8 |
|---|---|---|---|---|---|---|
| **Sol 6.1 low → Sol 6.2 medium** | **1.37** | 1.10 | 2.21 | 1.59 | 1.46 | 1.61 |
| **Sol 6.1 low → Terra 6.1 medium → Sol 6.2 high** | 1.41 | **1.04** | **2.10** | 1.55 | 1.51 | — |
| greedy, ≤3 tiers (picks the line above on all books) | 1.40 | — | 2.18 | **1.53** | **1.40** | 1.66 |
| Sol 6.1 low → Sol 6.2 high | 1.50 | **1.04** | — | 1.62 | 1.49 | 1.68 |
| Sol 6.2 high alone | 1.64 | 1.17 | 2.17 | 1.61 | 1.82 | **1.58** |
| full greedy cascade (7 tiers) | 1.77 | 1.17 | — | — | — | — |
| fixed routing | 3.29 | | | | | |

A dash means the policy was outside the top seven in that setting.

**Recommended policy** (default fit):

1. Run **Sol 6.1 low** (6¢) on every book. Stop if its bias-corrected value
   is under about $3.70.
2. Otherwise run **Sol 6.2 medium** (12.5¢) and price from both. Between
   about $4 and $7 the decision flips with FOPAL's $1 price steps.

This costs 13–19¢ per book. In the fitted model it stops after one call on
about 45% of books worth under $10, and escalates every book worth $10 or more.

The three-tier alternative (Sol 6.1 low, then Terra 6.1 medium, then
Sol 6.2 high once the estimate passes about $20) is equally good and better
for valuable books. It spends 35¢ on books worth $30 or more.

**Tiers worth running across the full library:** Sol 6.1 low, Terra 6.1
medium, Sol 6.2 medium and Sol 6.2 high (about 48¢ per book for all four),
plus BookFinder v2 (about 8¢), which fixes the scale. Luna, every Haiku
effort, Sonnet 5.5 low, Terra 6.1 low and high, and Astra 6.2 high never
appear in a winning policy.

## Limits

- **Thirty books.** Each σ rests on 30 residuals, and the gaps between the top
  policies (about $0.05–0.20) are within that noise.
- **The scale is still an assumption.** It says the typical cheapest delivered
  Good+ copy equals value. The policy ranking survives the alternatives;
  absolute losses do not.
- **The two-camp error pattern** (cheap tiers and strong tiers erring in
  opposite directions) is visible but not modelled. A model with a shared
  error factor per camp would let the in-model greedy agree with
  leave-one-out.
