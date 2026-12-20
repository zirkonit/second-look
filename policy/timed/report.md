# The policy charged for time, with parallel calls

Objective per book: error + API cost + 0.1¢ for every second waited. A batch of sources asked together costs the sum of their API costs and the longest of their waits; asked one after another they cost both sums, but the policy can stop after any answer. Fit on 350 books (the panel, the 100 rehearsal books, the expert's prices); averages weight the panel to the 1450-book library.

## Waits

| source | ISBN | modern | pre-1950 | panel books timed |
|---|---|---|---|---|
| bookfinder | 112 s | 102 s | 156 s | 250 |
| sol61-low | 24 s | 25 s | 29 s | 250 |
| terra61-medium | 26 s | 24 s | 28 s | 250 |
| sol62-high | 66 s | 82 s | 84 s | 197 |
| bookfinder, live agent (wait for its batch) | 128 s, all segments | | | 101 waits |

Expected wait of a batch, against the sum of its waits (ISBN books):

| batch | E[max] | sum |
|---|---|---|
| BF + Sol6.1 | 112 s | 136 s |
| BF + Terra | 113 s | 137 s |
| BF + Sol6.2h | 123 s | 177 s |
| Sol6.1 + Terra | 30 s | 50 s |
| Sol6.1 + Sol6.2h | 66 s | 90 s |
| Terra + Sol6.2h | 69 s | 91 s |
| BF + Sol6.1 + Terra | 113 s | 162 s |
| BF + Sol6.1 + Sol6.2h | 123 s | 202 s |
| BF + Terra + Sol6.2h | 124 s | 203 s |
| Sol6.1 + Terra + Sol6.2h | 69 s | 116 s |
| BF + Sol6.1 + Terra + Sol6.2h | 124 s | 227 s |

## Cross-validation on the panel (10 folds)

Each policy fit without the held-out books, replayed on their recorded figures and recorded waits, and scored against the posterior from every source under the same fit.

| policy | off the value, $ | off FOPAL's price, $ | API a book | seconds a book | time at 0.1¢/s | objective, own target | batches a book | sources a book |
|---|---|---|---|---|---|---|---|---|
| **E-cost** exact value: API cost only, one at a time | 1.46 | 1.21 | 18.1¢ | 78 | 7.8¢ | 1.72 | 2.33 | 2.33 |
| **E-seq** exact value: cost + time, one at a time | 1.55 | 1.27 | 15.1¢ | 63 | 6.3¢ | 1.76 | 2.16 | 2.16 |
| **E-par** exact value: cost + time, batches allowed | 1.54 | 1.27 | 15.2¢ | 44 | 4.4¢ | 1.73 | 1.16 | 2.18 |
| **E-live** exact value: cost + time, batches allowed, live BookFinder | 1.52 | 1.25 | 15.2¢ | 46 | 4.6¢ | 1.72 | 1.16 | 2.21 |
| **F-cost** FOPAL's price: API cost only, one at a time | 1.56 | 1.25 | 14.2¢ | 67 | 6.7¢ | 1.46 | 2.08 | 2.08 |
| **F-seq** FOPAL's price: cost + time, one at a time | 1.59 | 1.27 | 12.6¢ | 54 | 5.4¢ | 1.45 | 1.89 | 1.89 |
| **F-par** FOPAL's price: cost + time, batches allowed | 1.56 | 1.27 | 14.0¢ | 41 | 4.1¢ | 1.45 | 1.11 | 2.13 |
| **F-live** FOPAL's price: cost + time, batches allowed, live BookFinder | 1.54 | 1.26 | 13.9¢ | 43 | 4.3¢ | 1.44 | 1.10 | 2.16 |

Paired differences in the objective (error on the policy's own target + API + 0.1¢ a second), per book, with standard errors (negative is better):

| comparison | error | API | time | objective |
|---|---|---|---|---|
| E-seq − E-cost | +0.09 ± 0.06 | -0.03 ± 0.01 | -0.01 ± 0.00 | +0.04 ± 0.06 |
| E-par − E-seq | -0.01 ± 0.01 | +0.00 ± 0.00 | -0.02 ± 0.00 | -0.03 ± 0.01 |
| E-par − E-cost | +0.08 ± 0.06 | -0.03 ± 0.01 | -0.03 ± 0.00 | +0.02 ± 0.06 |
| E-live − E-par | -0.01 ± 0.01 | -0.00 ± 0.00 | +0.00 ± 0.00 | -0.01 ± 0.01 |
| F-seq − F-cost | +0.02 ± 0.01 | -0.02 ± 0.00 | -0.01 ± 0.00 | -0.01 ± 0.01 |
| F-par − F-seq | -0.00 ± 0.00 | +0.01 ± 0.00 | -0.01 ± 0.00 | -0.00 ± 0.00 |
| F-par − F-cost | +0.02 ± 0.01 | -0.00 ± 0.00 | -0.03 ± 0.00 | -0.01 ± 0.01 |
| F-live − F-par | -0.01 ± 0.01 | -0.00 ± 0.00 | +0.00 ± 0.00 | -0.01 ± 0.01 |

By the referee's value for the book (exact-value policies): dollars off, API, seconds:

| referee's value | books | E-cost | E-seq | E-par | E-live |
|---|---|---|---|---|---|
| $0.00–$10 | 58 | 0.61, 10.3¢, 50 s | 0.61, 10.3¢, 50 s | 0.60, 10.4¢, 32 s | 0.60, 10.4¢, 32 s |
| $10–$30 | 115 | 1.50, 21.1¢, 83 s | 1.65, 15.0¢, 61 s | 1.65, 15.0¢, 41 s | 1.65, 15.0¢, 41 s |
| $30–$100 | 60 | 3.73, 41.7¢, 185 s | 3.96, 38.5¢, 134 s | 3.95, 39.1¢, 114 s | 3.79, 38.6¢, 135 s |
| $100– | 17 | 16.18, 51.1¢, 273 s | 16.29, 47.3¢, 198 s | 16.27, 48.2¢, 158 s | 16.18, 45.1¢, 164 s |

## First move at each segment's prior

| policy | segment | first batch |
|---|---|---|
| E-cost | ISBN | Terra |
| E-cost | modern | Terra |
| E-cost | pre-1950 | Terra |
| E-seq | ISBN | Terra |
| E-seq | modern | Terra |
| E-seq | pre-1950 | Terra |
| E-par | ISBN | Terra + Sol6.1 |
| E-par | modern | Terra + Sol6.1 |
| E-par | pre-1950 | Terra + Sol6.1 |
| E-live | ISBN | Terra + Sol6.1 |
| E-live | modern | Terra + Sol6.1 |
| E-live | pre-1950 | Terra + Sol6.1 |
| F-cost | ISBN | Terra |
| F-cost | modern | Terra |
| F-cost | pre-1950 | Terra |
| F-seq | ISBN | Terra |
| F-seq | modern | Terra |
| F-seq | pre-1950 | Terra |
| F-par | ISBN | Terra + Sol6.1 |
| F-par | modern | Terra + Sol6.1 |
| F-par | pre-1950 | Terra + Sol6.1 |
| F-live | ISBN | Terra + Sol6.1 |
| F-live | modern | Terra + Sol6.1 |
| F-live | pre-1950 | Terra + Sol6.1 |

## Paths in the cross-validation

A bracket is one batch; `(none)` marks a source that returned nothing.

### E-cost

| segment | most common paths (share of the segment's panel books) |
|---|---|
| ISBN | [Terra] → [Sol6.1] 46%; [Terra] → [Sol6.1] → [Sol6.2h] 21%; [Terra] → [Sol6.1] → [Sol6.2h] → [BF] 7%; [Sol6.1] → [Terra] 7% |
| modern | [Terra] → [Sol6.1] 45%; [Terra] → [Sol6.1] → [Sol6.2h] → [BF] 14%; [Terra] → [Sol6.1] → [Sol6.2h] 10%; [Terra] → [Sol6.1] → [BF] 8% |
| pre-1950 | [Terra] → [Sol6.1] → [Sol6.2h] 52%; [Terra] → [Sol6.1] 27%; [Terra] → [Sol6.2h] → [Sol6.1] 5%; [Terra] → [Sol6.1] → [BF] → [Sol6.2h] 4% |

### E-par

| segment | most common paths (share of the segment's panel books) |
|---|---|
| ISBN | [Terra + Sol6.1] 64%; [Terra + Sol6.1] → [Sol6.2h] 29%; [Terra + Sol6.1] → [BF + Sol6.2h] 6%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 1% |
| modern | [Terra + Sol6.1] 73%; [Terra + Sol6.1] → [Sol6.2h] 16%; [Terra + Sol6.1] → [BF + Sol6.2h] 9%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 2% |
| pre-1950 | [Terra + Sol6.1] → [Sol6.2h] 52%; [Terra + Sol6.1] 43%; [Terra + Sol6.1] → [BF + Sol6.2h] 4%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 1% |

### E-live

| segment | most common paths (share of the segment's panel books) |
|---|---|
| ISBN | [Terra + Sol6.1] 64%; [Terra + Sol6.1] → [Sol6.2h] 21%; [Terra + Sol6.1] → [BF + Sol6.2h] 14%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 1% |
| modern | [Terra + Sol6.1] 73%; [Terra + Sol6.1] → [BF + Sol6.2h] 15%; [Terra + Sol6.1] → [Sol6.2h] 9%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 3% |
| pre-1950 | [Terra + Sol6.1] → [Sol6.2h] 44%; [Terra + Sol6.1] 43%; [Terra + Sol6.1] → [BF + Sol6.2h] 9%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 4% |

### F-par

| segment | most common paths (share of the segment's panel books) |
|---|---|
| ISBN | [Terra + Sol6.1] 82%; [Terra + Sol6.1] → [Sol6.2h] 11%; [Terra + Sol6.1] → [BF + Sol6.2h] 6%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 1% |
| modern | [Terra + Sol6.1] 72%; [Terra + Sol6.1] → [Sol6.2h] 13%; [Terra + Sol6.1] → [BF + Sol6.2h] 11%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 2% |
| pre-1950 | [Terra + Sol6.1] 51%; [Terra + Sol6.1] → [Sol6.2h] 44%; [Terra + Sol6.1] → [BF + Sol6.2h] 4%; [Terra + Sol6.1] → [BF (none) + Sol6.2h] 1% |

Policy E-par written to `timed/policy_timed_E-par.json`.
Policy E-live written to `timed/policy_timed_E-live.json`.
Policy F-par written to `timed/policy_timed_F-par.json`.
Policy F-live written to `timed/policy_timed_F-live.json`.
