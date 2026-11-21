# Appraisal-tier cost benchmark

What one book costs to appraise at each research tier: a model at a reasoning
effort, given web search and the same appraisal prompt. These measurements set
the per-tier costs `c_k` in the proposal's stopping problem.

## Files

- `select_books.py` draws `sample.csv`: 10 books stratified by the `books.csv`
  price (bands $0–5, 5–10, 10–20, 20–50, 50–100, 100–250, 250+, drawing
  1, 2, 2, 2, 1, 1, 1; seed 221). In two-book bands, one book has a valid
  ISBN and one does not. Each book carries its stratum weight
  (books in band ÷ books drawn), and the weights sum to the 1,448 priced books.
- `run_bench.py` runs every (book, tier) pair, appends one line per run to
  `results.jsonl` and keeps raw API responses under `raw/<tier>/<book>.json`.
  Re-running skips completed pairs.
- `bookfinder_bench.ts` runs the first BookFinder agent (`bookfinder_agent.ts`:
  Browser Use v4, `minimax-m3`) on one batch and reads the run's
  `totalCostUsd` back from Browser Use. Each book is charged an equal share,
  priced or not. Run it with
  `node --experimental-strip-types --env-file=../app/.env bookfinder_bench.ts [ids] [tier]`
  (the Browser Use SDK is the app's copy, so run `corepack pnpm install` in
  `../app` first). Two batches so far: all ten books (`bookfinder-bu`), and
  the seven with an ISBN or published after 1950 (`bookfinder-bu-routed`).
- `report.py` (`uv run run_bench.py --report`) writes `report.md` from every
  `results*.jsonl`.
- `pending_openai.jsonl` records each OpenAI background job id as soon as it
  is created. A rerun collects a job that lost its connection instead of
  paying for it twice.

## What the models see

The prompt is `build_prompt` in `run_bench.py`: an expert-appraiser
instruction with the book's year, author, title, ISBN/LCCN/ASIN, and its
signed and numbered flags. It is built only from the catalogue columns in
`PROMPT_FIELDS`. The `books.csv` price, band and weight never reach a model.
The output schema is `estimatedPriceUSD`, `confidencePercent`, `reasoning`,
`sourcesFound`.

- **OpenAI** (GPT-6 Luna, 6.1 Terra/Sol, 6.2 Sol/Astra): Responses API,
  `tools: [web_search]`, strict JSON schema, `background: true` and polling.
- **Claude** (Haiku 5.5, Fable 5.2): Messages API through the Anthropic SDK,
  streamed, with web search and web fetch (`_20260209` dynamic-filtering
  versions on Fable, the basic versions on Haiku), `output_config.effort` and
  a JSON-schema format. `pause_turn` is resumed up to 10 times. Server-side
  refusal fallbacks are off on purpose, so a refusal is recorded instead of
  being billed on another model.

## Cost accounting

List prices fetched 2026-11-17 (see the tables in `run_bench.py`), applied to
the token usage each API reports, including long-context tiers (OpenAI >272K
input; Haiku 5.5 prompts >100K), plus $0.01 per web search. For OpenAI the
headline counts every `web_search_call` (searches and page opens), which is
an upper bound; `cost_search_only` keeps the lower bound.

## Round 2: the 30-book panel (2026-11-17)

- `extend_panel.py` adds 20 books by greedy Neyman allocation over price band
  × routing class: each draw goes where it most reduces the variance of the
  library's total pricing loss. `sample10.csv` keeps the first ten; `sample.csv`
  now holds all thirty with post-stratified weights.
- `bookfinder_v2.ts` is the BookFinder agent again, now also returning the
  cheapest Good+ copy *delivered to the US*.
  It runs on every book, pre-1950 ones included, and writes
  `results_bookfinder_v2.jsonl`.
- **Tiers dropped:** Astra 6.2 xhigh/max, every Fable effort, Sol 6.2 low,
  xhigh and max, Sol 6.1 medium, and Luna 6 medium.
- **Tiers added:** Haiku 5.5 medium, high and xhigh, and Sonnet 5.5 low.
- **Spend:** OpenAI $24.61, Anthropic $5.46, Browser Use $2.50.

## Round 3: the 90-book panel (2026-11-17)

- `extend_panel.py --new 60 --seed 2211 --spread-lo 0.058 --spread-hi 0.17 --spread-edge 50 --floor 3`
  adds 60 books (b31–b90). The loss spreads are now measured, not assumed:
  on the 30-book panel, the recommended policy's leave-one-out loss ran about 6%
  of value below the $30 cliff and 17% above it, and $30 of value is about $50 of
  `books.csv` price. Every stratum gets at least three books before the greedy
  Neyman draws. Set stems now drop volume numbers, so one volume per set holds
  across volumes (volume I of *The American Conflict* was swapped out, since
  volume II is b28). `sample30.csv` keeps the 30-book panel.
- **Tiers run on the new books:** Sol 6.1 low, Terra 6.1 medium, Sol 6.2
  medium and high (`results_round3.jsonl`), and BookFinder v2.
- **BookFinder:**
  - Delivered Good+ prices for 52 of the 60 new books. Four weren't on
    BookFinder at all (b38, b57, b59, b90). Four were listed only below Good
    (b75, b83, b84, b88).
  - One batch hit the 20-minute limit; b72 and b73 were rerun on their own.
  - One batch finished but bolded its answers in markdown. The parser now strips
    the bold, and the saved batch was re-read rather than rerun.
  - Raw files are named by their books (`raw/bookfinder-v2/batch_b31-b35.json`),
    so a new run can't overwrite an old one.
- **One OpenAI job stalled:** b71 on Terra 6.1 medium sat `queued` in the
  background queue for 53 minutes. It was cancelled and resubmitted.
- **Spend:** OpenAI $33.17, Browser Use $5.79.

## Round 4: the 250-book panel (2026-11-18)

- **160 new books (b91–b250).** `sample90.csv` keeps the 90-book panel.

      python3 extend_panel.py --base sample90.csv --new 160 --seed 2212 --spread-lo 0.031 --spread-hi 0.037 \
          --spread-edge 50 --floor 3 --classes segments

  - **Strata are now the policy's segments** (ISBN; no ISBN, 1950+ or
    undated; pre-1950) by price band, not BookFinder routing.
  - **Loss spreads were re-measured on the 90 books.** The leading policy's
    held-out loss (every-source referee) varies by about 3.1% of price within
    bands up to $50 and 3.7% above, much flatter than round 3's 6% and 17%. So
    the draws follow stratum size × price. The dear strata were nearly used up
    already, and most new books sit between $5 and $50: 65 between $20 and $50.
  - **Two fixes in `extend_panel.py`.**
    - A stratum that runs out of books (here pre-1950 $100–250, where every
      remaining book was a volume of a set already in the panel) is capped and
      its draws go elsewhere. The first draw had come up four books short.
    - An (author, year, price) triple already in the panel now rules a book out.
      The first draw had picked five volumes of one 1903 Dickens "sterling
      edition" at $32.50 each.
  - **Panel by segment:** 72 ISBN, 99 no ISBN 1950+ or undated, 79 pre-1950.
- **Every new book:** Terra 6.1 medium and Sol 6.1 low
  (`results_round4.jsonl`, 320 runs, all completed), and BookFinder v2.
- **Sol 6.2 high on 107 of the 160 books.** The rule is that the books.csv
  reference, Terra 6.1 medium, Sol 6.1 low or BookFinder's delivered Good+
  price is over $20. It ran in three passes, as the triggers came in
  (`results_round4_s62h{,2,3}.jsonl`):
  - 87 books on the reference alone;
  - 15 on the Terra and Sol 6.1 low estimates;
  - 5 on BookFinder.

  The 15 books triggered only by the reference were run anyway. Whether
  Sol 6.2 high ran depends only on figures EM sees, so its missing runs are
  missing at random. But replaying a policy that wants Sol 6.2 high below
  about $20 has no figure to read on the other 53 books.
- **BookFinder, delivered Good+ found:**

  | segment | found | not found | below Good only |
  |---|---|---|---|
  | ISBN | 51 / 52 | 1 | 0 |
  | no ISBN, 1950+ or undated | 61 / 67 | 6 | 0 |
  | pre-1950 | 26 / 41 | 13 | 2 (b222, b231) |

  - **One batch hit the 20-minute limit** with b242 and b244 unpriced. They were
    rerun on their own (`bookfinder_round4_retry.log`).
  - **Signed copies, again:** b139 came back at $3.85 against a books.csv
    price of $85, and b141 at $4.17 against $50. b138 wasn't found.
  - **Probable mismatches:** b215 (one 1903 Dickens volume) came back at $183
    against $32.50, likely a whole set. b198 (*Walker Evans at Work*) came back
    at $231 against $35. Also b240 at $133 against $25, and b176 at $73 against
    $12.
- **Spend:** OpenAI $45.64 (Terra 6.1 medium and Sol 6.1 low $18.44; Sol 6.2
  high $27.20), Browser Use $11.11.
