# The policy refit for exact prices, on 350 books

Target: the book's value itself at every price, loss |estimate − V| in dollars, in place of FOPAL's price (half the value in whole dollars below $30, the value from $30). Data: the 250-book panel, the 100 books of the December 3 rehearsal run, and the expert's 56 prices by hand as one more annotator. The $30 line stays in the exported file as the line between the shelf and the set-aside pile; it no longer enters the price or the loss. Averages weight the panel to the 1450-book library.

## Cross-validation on the panel

10 folds; each policy fit without the held-out books and replayed on their recorded figures; the referee is the posterior from every source, with parameters from the same folds.

| policy | off the value, $ | off FOPAL's price, $ | log error | API a book | calls a book | Terra | Sol 6.1 | Sol 6.2 high | BookFinder | paid, no figure |
|---|---|---|---|---|---|---|---|---|---|---|
| **A** FOPAL prices, 250 books (the policy in the app) | 1.56 | 1.28 | 0.107 | 14.1¢ | 2.07 | 96% | 86% | 13% | 12% | 0 |
| **A2** FOPAL prices, 350 books | 1.56 | 1.25 | 0.103 | 14.2¢ | 2.08 | 98% | 88% | 12% | 10% | 0 |
| **B** exact prices, 250 books | 1.42 | 1.22 | 0.098 | 19.1¢ | 2.36 | 100% | 99% | 30% | 7% | 3 |
| **C** exact prices, 350 books | 1.46 | 1.21 | 0.095 | 18.1¢ | 2.33 | 100% | 99% | 25% | 9% | 3 |
| **D** exact prices, 350 books, BookFinder as the live agent | 1.48 | 1.25 | 0.095 | 17.8¢ | 3.18 | 100% | 99% | 22% | 96% | 1 |

Each policy is scored against the referee of its own fit (250 or 350 books).

Paired differences, per book, with standard errors (negative is better):

| comparison | what changes | off the value | API | off the value + API | off FOPAL's price + API |
|---|---|---|---|---|---|
| B − A | the target, on 250 books | -0.13 ± 0.07 | +0.05 ± 0.01 | -0.08 ± 0.07 | -0.01 ± 0.04 |
| C − A2 | the target, on 350 books | -0.10 ± 0.06 | +0.04 ± 0.01 | -0.06 ± 0.06 | -0.00 ± 0.03 |
| D − C | BookFinder's cost and answer rate | +0.03 ± 0.06 | -0.00 ± 0.00 | +0.03 ± 0.06 | +0.04 ± 0.03 |

The other referee, for the size of the scale effect (dollars off the value): A 1.66, A2 1.65, B 1.54, C 1.56, D 1.59.

By the referee's value for the book, dollars off the value and API cost a book (350-book fits):

| referee's value | books | A2 off | A2 API | C off | C API | D off | D API |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 58 | 0.64 | 8.7¢ | 0.61 | 10.3¢ | 0.59 | 11.3¢ |
| $10–$30 | 115 | 1.70 | 13.7¢ | 1.50 | 21.1¢ | 1.59 | 20.0¢ |
| $30–$100 | 60 | 3.73 | 42.6¢ | 3.73 | 41.7¢ | 3.73 | 39.5¢ |
| $100– | 17 | 16.18 | 51.1¢ | 16.18 | 51.1¢ | 16.18 | 45.2¢ |

On 3 books a policy asked Sol 6.2 high where it never ran (round 4 ran it only above a $20 trigger); the replay charges the call and learns nothing from it.

Check of the harness: A scored on FOPAL's price loses $1.28 a book and spends 14.1¢; `../report.md` has $1.28 and 14.1¢ for the same policy.

## What the fit learned from the new books

| segment | fit | prior median | prior spread | sol61-low bias, spread | terra61-medium bias, spread | sol62-high bias, spread | asks above, listings below, mismatch |
|---|---|---|---|---|---|---|---|
| ISBN | 250 | $8.23 | 0.64 | ×1.22, 0.160 | ×1.23, 0.165 | ×1.08, 0.143 | 0.37, 0.30, 0.07 |
| ISBN | 350 | $8.55 | 0.67 | ×1.17, 0.159 | ×1.19, 0.166 | ×1.04, 0.143 | 0.36, 0.31, 0.06 |
| modern | 250 | $11 | 0.67 | ×1.19, 0.238 | ×1.22, 0.199 | ×1.05, 0.242 | 0.61, 0.24, 0.10 |
| modern | 350 | $11 | 0.65 | ×1.13, 0.206 | ×1.15, 0.182 | ×1.00, 0.247 | 0.56, 0.28, 0.08 |
| pre-1950 | 250 | $21 | 0.73 | ×1.36, 0.176 | ×1.36, 0.183 | ×1.20, 0.205 | 0.88, 0.40, 0.04 |
| pre-1950 | 350 | $21 | 0.76 | ×1.31, 0.181 | ×1.33, 0.186 | ×1.18, 0.213 | 0.84, 0.41, 0.03 |

The 100 new books: 35 with an ISBN, 49 modern without one, 16 before 1950. sol61-low on 95, terra61-medium on 100, sol62-high on 15; a BookFinder lookup on 97, a delivered price on 73.

The expert's price by hand (56 books) reads ×1.12 the value with a log spread of 0.39; the books.csv price reads ×1.39 with 0.48.

## BookFinder's two agents

The panel's lookups came from the benchmark's browser agent, the 100 new books' from the live one. The fit pools their delivered prices as one source; cost and answer rate are the agent's own.

| agent | segment | lookups | delivered price | cost a lookup | median price ÷ value | log spread |
|---|---|---|---|---|---|---|
| benchmark | ISBN | 72 | 71 (99%) | 6.7¢ | ×1.01 | 0.58 |
| benchmark | modern | 99 | 89 (90%) | 6.5¢ | ×1.18 | 0.67 |
| benchmark | pre-1950 | 79 | 56 (71%) | 9.1¢ | ×1.36 | 0.86 |
| benchmark | all | 250 | 216 (86%) | 7.4¢ | ×1.13 | 0.71 |
| live (bu-4.0-mini) | ISBN | 32 | 32 (100%) | 1.2¢ | ×1.15 | 0.42 |
| live (bu-4.0-mini) | modern | 49 | 33 (67%) | 1.1¢ | ×1.16 | 0.43 |
| live (bu-4.0-mini) | pre-1950 | 16 | 8 (50%) | 1.2¢ | ×1.01 | 0.42 |
| live (bu-4.0-mini) | all | 97 | 73 (75%) | 1.1¢ | ×1.13 | 0.42 |

On the 30 books with both a delivered price and the expert's price by hand, their misses of the appraisers' value correlate at 0.11. The model treats the two as independent, which this supports.

## What each source is worth

Expected error plus API cost a book in the fitted model, with the four sources and with one removed (the policy solved again each time).

| policy | all four | without bookfinder | without sol61-low | without terra61-medium | without sol62-high |
|---|---|---|---|---|---|
| **A** | 1.26 | +0.01 | +0.23 | +0.28 | +0.08 |
| **A2** | 1.28 | +0.01 | +0.25 | +0.29 | +0.08 |
| **B** | 1.52 | +0.00 | +0.24 | +0.30 | +0.06 |
| **C** | 1.52 | +0.00 | +0.27 | +0.32 | +0.05 |
| **D** | 1.50 | +0.02 | +0.26 | +0.31 | +0.05 |

## The policies, read off simulated books

### A: FOPAL prices, 250 books (the policy in the app)

Planned cost a call: terra61-medium 4.8¢, sol61-low 6.2¢, bookfinder 7.2¢, sol62-high 25.6¢.

#### ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 92% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 62% | 100% | 71% | 4% | 0% | 0.095 | 0.28 | terra61-medium → sol61-low |
| $10–$30 | 35% | 100% | 100% | 13% | 5% | 0.132 | 0.77 | terra61-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 86% | 99% | 0.425 | 4.89 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 100% | 82% | 9% | 4% | 0.115 | 0.55 | |

#### no ISBN, 1950+ or undated

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 80% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 47% | 100% | 80% | 2% | 0% | 0.099 | 0.39 | terra61-medium → sol61-low |
| $10–$30 | 46% | 100% | 100% | 14% | 8% | 0.141 | 1.30 | terra61-medium → sol61-low |
| $30–$100 | 7% | 100% | 100% | 77% | 97% | 0.413 | 6.33 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 100% | 91% | 12% | 10% | 0.139 | 1.20 | |

#### pre-1950, no ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 68% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 17% | 100% | 90% | 0% | 0% | 0.104 | 0.38 | terra61-medium → sol61-low |
| $10–$30 | 53% | 100% | 100% | 4% | 15% | 0.152 | 1.37 | terra61-medium → sol61-low |
| $30–$100 | 29% | 100% | 100% | 12% | 99% | 0.373 | 5.07 | terra61-medium → sol61-low → sol62-high |
| $100– | 2% | 100% | 100% | 89% | 100% | 0.430 | 11.12 | terra61-medium → sol62-high → sol61-low → bookfinder |
| all | 100% | 100% | 98% | 7% | 38% | 0.212 | 2.42 | |

### C: exact prices, 350 books

Planned cost a call: terra61-medium 4.8¢, sol61-low 6.3¢, bookfinder 7.2¢, sol62-high 25.7¢.

#### ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 92% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 60% | 100% | 99% | 0% | 0% | 0.110 | 0.54 | terra61-medium → sol61-low |
| $10–$30 | 37% | 100% | 100% | 0% | 60% | 0.264 | 1.17 | terra61-medium → sol61-low → sol62-high |
| $30–$100 | 3% | 100% | 100% | 67% | 100% | 0.416 | 2.85 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 100% | 99% | 2% | 25% | 0.177 | 0.84 | |

#### no ISBN, 1950+ or undated

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 81% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 46% | 100% | 99% | 0% | 0% | 0.110 | 0.71 | terra61-medium → sol61-low |
| $10–$30 | 48% | 100% | 100% | 12% | 21% | 0.174 | 1.65 | terra61-medium → sol61-low |
| $30–$100 | 6% | 100% | 100% | 91% | 100% | 0.434 | 3.80 | terra61-medium → sol62-high → sol61-low → bookfinder |
| all | 100% | 100% | 100% | 12% | 16% | 0.161 | 1.36 | |

#### pre-1950, no ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 68% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 17% | 100% | 100% | 0% | 0% | 0.110 | 0.76 | terra61-medium → sol61-low |
| $10–$30 | 52% | 100% | 100% | 0% | 50% | 0.240 | 1.67 | terra61-medium → sol61-low |
| $30–$100 | 29% | 100% | 100% | 5% | 100% | 0.371 | 4.09 | terra61-medium → sol62-high → sol61-low |
| $100– | 2% | 100% | 100% | 100% | 100% | 0.440 | 11.73 | terra61-medium → sol62-high → sol61-low → bookfinder |
| all | 100% | 100% | 100% | 3% | 57% | 0.260 | 2.41 | |

### D: exact prices, 350 books, BookFinder as the live agent

Planned cost a call: bookfinder 1.1¢, terra61-medium 4.8¢, sol61-low 6.3¢, sol62-high 25.7¢.

#### ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 95% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | bookfinder | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 60% | 98% | 100% | 98% | 0% | 0.120 | 0.51 | terra61-medium → sol61-low → bookfinder |
| $10–$30 | 37% | 100% | 100% | 100% | 46% | 0.240 | 1.16 | terra61-medium → sol61-low → bookfinder |
| $30–$100 | 3% | 100% | 100% | 100% | 100% | 0.379 | 2.82 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 99% | 100% | 99% | 20% | 0.172 | 0.82 | |

#### no ISBN, 1950+ or undated

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 65% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | bookfinder | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 46% | 92% | 100% | 99% | 0% | 0.120 | 0.69 | terra61-medium → bookfinder → sol61-low |
| $10–$30 | 48% | 100% | 100% | 100% | 18% | 0.169 | 1.61 | terra61-medium → bookfinder → sol61-low |
| $30–$100 | 6% | 100% | 100% | 100% | 100% | 0.379 | 3.82 | terra61-medium → bookfinder → sol61-low → sol62-high |
| all | 100% | 97% | 100% | 100% | 15% | 0.160 | 1.33 | |

#### pre-1950, no ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 50% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | bookfinder | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 17% | 4% | 100% | 100% | 0% | 0.111 | 0.76 | terra61-medium → sol61-low |
| $10–$30 | 52% | 92% | 100% | 100% | 48% | 0.244 | 1.67 | terra61-medium → sol61-low → bookfinder |
| $30–$100 | 29% | 100% | 100% | 100% | 100% | 0.379 | 4.08 | terra61-medium → bookfinder → sol62-high → sol61-low |
| $100– | 2% | 100% | 100% | 100% | 100% | 0.379 | 11.68 | terra61-medium → bookfinder → sol62-high → sol61-low |
| all | 100% | 79% | 100% | 100% | 56% | 0.263 | 2.41 | |

Policy C written to `exact/policy_exact.json` (the app's policy.json layout, plus `priceRule`).
Policy D written to `exact/policy_exact_live_bookfinder.json` (the app's policy.json layout, plus `priceRule`).
