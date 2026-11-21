# Second Look

Pricing donated books on a budget: a pricing assistant for the volunteers of
the Friends of the Palo Alto Library (FOPAL), who price up to 40,000 donated
books a month by hand. A volunteer photographs a book twice. Second Look
identifies it, decides how much research that particular book deserves, and
returns a shelf price or sets the book aside as valuable.

This is the final project for CS 221 (Stanford, Autumn 2026).

<p>
  <img src="figures/app_feed.png" width="30%" alt="The feed: five books priced, one set aside">
  <img src="figures/app_priced.png" width="30%" alt="A priced book, with what each source said">
  <img src="figures/app_set_aside.png" width="30%" alt="An 1854 lexicon set aside at about $97">
</p>

## The idea

Four sources can be asked about a book: two cheap language-model appraisers
with web search, a dear one, and a browser agent that reads BookFinder. None
of them is ground truth. Each book's value is treated as hidden and every
source as a noisy annotator of it, with its own bias and spread, fitted by
expectation maximization. Given that model, choosing the next call is a
finite optimal-stopping problem, solved exactly by backward induction. The
loss is FOPAL's own: the dollars between the price the system would write
and the price the true value implies, plus what the calls cost.

On 250 books from FOPAL's sales, under ten-fold cross-validation
(`policy/alternatives.txt`):

| | loss per book | API per book | valuable books set aside (of 68) | cheap books set aside (of 182) |
|---|---|---|---|---|
| the learned policy | $1.43 | 14¢ | 66 | 6 |
| two cheap appraisers, corrected | $1.56 | 10¢ | 65 | 4 |
| one appraiser, corrected | $2.17 | 5¢ | 62 | 6 |
| one appraiser, taken at its word | $5.31 | 5¢ | 68 | 38 |
| BookFinder alone | $6.11 | 7¢ | 17 | 6 |

## What is here

- [`app/`](app/README.md): the app. A capture client for the phone (web, and
  an iOS shell), an API, a worker that reads the photographed pages, and the
  pricer that runs the learned policy.
- [`bench/`](bench/README.md): the benchmark. The harness, and the recorded
  appraisals of 250 books by nineteen model and effort tiers and a BookFinder
  agent.
- [`policy/`](policy/README.md): the policy engine. The EM fit, the
  stopping-problem solver, the cross-validation with its reports, and the
  exporter that writes the policy file the app ships.
- `books.csv`: the 1,454 books the benchmark's sample was drawn from, with a
  reference price. The price stratifies the sample and enters the fit as one
  more noisy opinion. It is never shown to a model.

## Running it

The policy (Python 3.11+, [uv](https://docs.astral.sh/uv/)):

    cd policy
    uv run em_cascade.py --min-share 0.75 --frozen sample90.csv --folds 10   # writes report.md
    uv run alternatives.py > alternatives.txt
    uv run export_policy.py                                                  # writes the app's policy file

The app (Node 22.9+, pnpm through corepack):

    cd app
    corepack pnpm install
    corepack pnpm test
    cp .env.example .env        # then fill in the keys
    corepack pnpm dev

Re-running the benchmark costs money (about $57 for the last round of 160
books); `bench/README.md` says how. Its raw API responses and run logs are
not in the repository; the recorded figures are in `bench/results*.jsonl`.

## AI use

Generative AI is the subject of the project (the appraisers, the page
reader and the BookFinder agent are models) and was used to build it: the
code was written with Claude Code under my direction.
