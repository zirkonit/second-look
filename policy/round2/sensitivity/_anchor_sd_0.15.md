# Cascade policy from 30 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.15²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.32, listings below value spread 0.28, mismatch share 0.09). Within-family error correlation ρ = 0.48. Mean LLM bias ×1.10. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1448-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | elig. | $4.97 | $4.36 | $4.66 | $4.17–$5.16 |
| b02 | Scribes, Warriors and Kings: The City of | elig. | $6.07 | $5.50 | $6.88 | $6.15–$7.61 |
| b03 | Christmas in America | elig. | $8.49 | $6.79 | $7.24 | $6.46–$8.00 |
| b04 | Edgar Degas: Life and Work | elig. | $17 | $22 | $24 | $22–$27 |
| b05 | Horizon: A Magazine of the Arts, Summer  | elig. | $11 | $14 | $7.33 | $6.55–$8.10 |
| b06 | The Poetic Home: Designing the 19th-Cent | elig. | $23 | $23 | $25 | $22–$28 |
| b07 | Nature's Palette: A Color Reference Syst | elig. | $25 | $24 | $21 | $19–$23 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $64 | $57–$71 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $144 | $128–$161 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $207 | $187–$232 |
| b11 | Thomas Heatherwick Making  | elig. | $13 | $12 | $13 | $12–$15 |
| b12 | Проблемы теории и практики социализма | elig. | $25 | $25 | $22 | $20–$24 |
| b13 | The Thames and Hudson Manual of Bookbind | elig. | $25 | — | $15 | $13–$17 |
| b14 | the User Illusion: cutting consciousness | elig. | $30 | $12 | $15 | $14–$17 |
| b15 | Sufi: Expressions of the Mystic Quest (A | elig. | $50 | $6.22 | $11 | $9.78–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | elig. | $70 | $73 | $44 | $39–$49 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | elig. | $82 | $67 | $39 | $35–$43 |
| b18 | Ruins of Ancient Rome: the drawings of F | elig. | $100 | $99 | $113 | $101–$125 |
| b19 | Chinese Gold, Silver, and Porcelain: the | elig. | $119 | $38 | $36 | $32–$40 |
| b20 | Le Corbusier Le Grand | elig. | $447 | $89 | $109 | $97–$121 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $12 | $11–$13 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $19 | $17–$21 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $17 | $16–$20 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $14 | $13–$16 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $27 | $24–$30 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $62 | $55–$69 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $34 | $30–$38 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $51 | $46–$57 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $40 | $37–$45 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $1,007 | $899–$1,127 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 26 | ×0.95 | 14/26 |
| Good+ without shipping (v2) | 26 | ×0.82 | 20/26 |
| Good+ without shipping (round 1) | 7 | ×0.72 | 5/7 |
| cheapest copy, any condition, incl. shipping | 28 | ×0.92 | 17/28 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.00, range $0.00–$43.
BookFinder has a Good+ ceiling for 26/30 books (16 eligible, 10 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×0.95; tightest b15 ×0.57, b24 ×0.69, b02 ×0.80, b14 ×0.81.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 5 of 26.
- b30 My Travels in Europe and America, 1893: consensus $1,007 vs ceiling $28 (×36.03); P(the listing is a mismatch) = 1.00
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $12 vs ceiling $6.22 (×1.85); P(the listing is a mismatch) = 0.08
- b24 The Works of William Shakespeare: Complete: consensus $15 vs ceiling $9.99 (×1.50); P(the listing is a mismatch) = 0.02
- b02 Scribes, Warriors and Kings: The City of Copan and: consensus $7.06 vs ceiling $5.50 (×1.28); P(the listing is a mismatch) = 0.01
- b14 the User Illusion: cutting consciousness down to s: consensus $16 vs ceiling $12 (×1.27); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.25 | 0.32 | -0.05 | -0.4 | -0.06 | -1.3 | 2.2 |
| haiku55-low | ×1.24 | 0.49 | -0.03 | -0.2 | -0.15 | -2.0 | 1.9 |
| terra61-low | ×1.14 | 0.33 | -0.12 | -1.0 | -0.03 | -0.5 | 1.3 |
| sonnet55-low | ×0.93 | 0.76 | -0.25 | -0.9 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.23 | 0.41 | -0.20 | -1.3 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.15 | 0.20 | +0.01 | +0.1 | +0.00 | +0.0 | 2.6 |
| terra61-medium | ×1.13 | 0.24 | -0.01 | -0.1 | +0.03 | +0.7 | 3.2 |
| haiku55-high | ×1.20 | 0.37 | -0.09 | -0.6 | -0.06 | -0.9 | 2.9 |
| terra61-high | ×1.11 | 0.24 | +0.15 | +1.8 | +0.07 | +1.8 | 5.1 |
| haiku55-xhigh | ×1.20 | 0.35 | -0.16 | -1.2 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×0.93 | 0.21 | -0.06 | -0.7 | +0.03 | +0.9 | 5.8 |
| sol62-high | ×0.96 | 0.18 | +0.04 | +0.5 | +0.01 | +0.4 | 10.3 |
| astra62-high | ×0.91 | 0.23 | +0.10 | +1.2 | +0.12 | **+3.3** | 7.0 |
| bf1_good | **×0.60** | 0.63 | +nan | +nan | +0.21 | +1.1 | — |
| reference | ×1.49 | 0.59 | +0.04 | +0.2 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b30 ×1.25; b14 ×1.25; b15 ×1.25; b23 ×1.25; b25 ×1.25

**Flags**

- b27's BookFinder ceiling ($153) looks like a mismatch (P = 0.99; annotators say $34)
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $1,007)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.3)
- bf1_good is biased ×0.60

## The policy

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | bias | σ | expected loss + cost after |
|---|---|---|---|---|---|
| 0 | (price from the prior) | — | — | — | 5.68 |
| 1 | sol61-low | 0.061 | ×1.15 | 0.20 | 1.97 |
| 2 | sol62-high | 0.241 | ×0.96 | 0.18 | 1.59 |
| 3 | terra61-medium | 0.049 | ×1.13 | 0.24 | 1.42 |
| 4 | luna6-low | 0.023 | ×1.25 | 0.32 | 1.34 |
| 5 | haiku55-high | 0.030 | ×1.20 | 0.37 | 1.31 |
| 6 | astra62-high | 0.429 | ×0.91 | 0.23 | 1.29 |
| 7 | sol62-medium | 0.125 | ×0.93 | 0.21 | 1.27 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- luna6-low: +0.057
- haiku55-high: +0.034
- terra61-medium: +0.094
- sol61-low: +0.137
- sol62-medium: +0.019
- sol62-high: +0.020
- astra62-high: +0.019

### BookFinder-eligible books

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 50% | 78% | 25% | 77% | 100% | 6% | 0% | 0% | 0.132 | 0.33 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 46% | 99% | 71% | 100% | 100% | 40% | 3% | 1% | 0.219 | 0.92 | sol61-low → terra61-medium → luna6-low → haiku55-high |
| $30–$100 | 4% | 100% | 99% | 100% | 100% | 49% | 95% | 22% | 0.549 | 5.81 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-high |
| all | 100% | 89% | 49% | 89% | 100% | 24% | 6% | 2% | 0.190 | 0.83 | |

### Pre-1950 books without an ISBN

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 17% | 77% | 29% | 87% | 100% | 7% | 0% | 0% | 0.139 | 0.40 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 52% | 99% | 74% | 100% | 100% | 56% | 10% | 5% | 0.271 | 1.35 | sol61-low → terra61-medium → luna6-low → haiku55-high |
| $30–$100 | 29% | 100% | 100% | 100% | 100% | 51% | 99% | 33% | 0.607 | 4.65 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-high |
| $100– | 2% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 0.958 | 9.40 | sol61-low → sol62-high → astra62-high → sol62-medium → terra61-medium → luna6-low → haiku55-high |
| all | 100% | 96% | 74% | 98% | 100% | 47% | 35% | 14% | 0.356 | 2.27 | |

Candidates the menu passed over: haiku55-low ($0.020, σ 0.49), terra61-low ($0.022, σ 0.33), sonnet55-low ($0.018, σ 0.76), haiku55-medium ($0.023, σ 0.41), terra61-high ($0.081, σ 0.24), haiku55-xhigh ($0.066, σ 0.35)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs and scored against its posterior from the sources that policy did not use.

| policy | loss + cost | loss $ | API cost $ | books |
|---|---|---|---|---|
| greedy, ≤3 tiers | 1.53 | 1.36 | 0.168 | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.55 | 1.38 | 0.171 | 30 |
| menu: sol61-low + sol62-medium | 1.59 | 1.41 | 0.173 | 30 |
| sol62-high (raw) | 1.61 | 1.37 | 0.241 | 30 |
| menu: sol61-low + sol62-high | 1.62 | 1.43 | 0.188 | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.67 | 1.47 | 0.197 | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.75 | 1.56 | 0.196 | 30 |
| menu: luna6-low + sol62-medium + sol62-high | 1.78 | 1.59 | 0.187 | 30 |
| sol62-high (bias-corrected) | 1.83 | 1.59 | 0.241 | 30 |
| menu: sol62-high | 1.84 | 1.60 | 0.241 | 30 |
| menu: sol62-medium | 1.85 | 1.73 | 0.125 | 30 |
| sol62-medium (bias-corrected) | 1.86 | 1.74 | 0.125 | 30 |
| cascade | 2.04 | 1.80 | 0.241 | 30 |
| terra61-high (bias-corrected) | 2.10 | 2.02 | 0.081 | 30 |
| menu: sol62-medium + sol62-high | 2.11 | 1.90 | 0.215 | 30 |
| menu: sol61-low + terra61-medium + luna6-low | 2.13 | 2.00 | 0.133 | 30 |
| cascade, then BookFinder ceiling | 2.13 | 1.81 | 0.321 | 30 |
| sol62-medium (raw) | 2.18 | 2.05 | 0.125 | 30 |
| sol61-low (bias-corrected) | 2.23 | 2.17 | 0.061 | 30 |
| terra61-medium (bias-corrected) | 2.45 | 2.40 | 0.049 | 30 |
| astra62-high (bias-corrected) | 2.53 | 2.11 | 0.429 | 30 |
| astra62-high (raw) | 2.76 | 2.34 | 0.429 | 30 |
| terra61-high (raw) | 3.19 | 3.10 | 0.081 | 30 |
| fixed routing | 3.50 | 3.40 | 0.100 | 30 |
| terra61-low (bias-corrected) | 3.59 | 3.57 | 0.022 | 30 |
| luna6-low (bias-corrected) | 3.88 | 3.86 | 0.023 | 30 |
| haiku55-xhigh (bias-corrected) | 3.90 | 3.83 | 0.066 | 30 |
| haiku55-high (bias-corrected) | 4.56 | 4.53 | 0.030 | 30 |
| terra61-medium (raw) | 4.81 | 4.76 | 0.049 | 30 |
| sol61-low (raw) | 4.86 | 4.80 | 0.061 | 30 |
| haiku55-medium (bias-corrected) | 5.32 | 5.30 | 0.023 | 30 |
| haiku55-low (bias-corrected) | 5.81 | 5.79 | 0.020 | 30 |
| terra61-low (raw) | 6.56 | 6.54 | 0.022 | 30 |
| luna6-low (raw) | 6.85 | 6.82 | 0.023 | 30 |
| haiku55-xhigh (raw) | 7.73 | 7.67 | 0.066 | 30 |
| prior only | 8.00 | 8.00 | 0.000 | 30 |
| sonnet55-low (bias-corrected) | 8.01 | 7.99 | 0.018 | 30 |
| haiku55-high (raw) | 8.65 | 8.63 | 0.030 | 30 |
| haiku55-medium (raw) | 9.76 | 9.74 | 0.023 | 30 |
| haiku55-low (raw) | 10.82 | 10.80 | 0.020 | 30 |
| sonnet55-low (raw) | 11.43 | 11.41 | 0.018 | 30 |

Tiers the greedy menu picked across the 30 folds: luna6-low 30/30, sol61-low 30/30, astra62-high 30/30, haiku55-high 29/30, terra61-medium 29/30, sol62-high 29/30, sol62-medium 24/30, terra61-high 6/30, haiku55-medium 1/30

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | elig. | $4.97 | $4.66 | sol61-low → luna6-low → terra61-medium | $2.00 | 0.16 | 0.080 |
| b02 | elig. | $6.07 | $6.88 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $3.00 | 0.18 | 0.080 |
| b03 | elig. | $8.49 | $7.24 | sol61-low → terra61-medium → luna6-low | $3.00 | 0.29 | 0.080 |
| b04 | elig. | $17 | $24 | sol61-low → terra61-medium → luna6-low → sol62-medium → haiku55-high | $13 | 2.00 | 0.080 |
| b05 | elig. | $11 | $7.33 | sol61-low → terra61-medium → luna6-low | $3.00 | 0.39 | 0.080 |
| b06 | elig. | $23 | $25 | sol61-low → terra61-medium → sol62-medium → luna6-low → haiku55-high | $12 | 1.55 | 0.065 |
| b07 | elig. | $25 | $21 | sol61-low → luna6-low → terra61-medium → sol62-medium | $9.00 | 1.21 | 0.065 |
| b08 | pre-1950 | $60 | $64 | sol61-low → luna6-low → sol62-high → terra61-medium → haiku55-high → astra62-high | $63 | 7.58 | 0.505 |
| b09 | pre-1950 | $190 | $144 | sol61-low → astra62-high → haiku55-high → sol62-medium → sol62-high → terra61-medium → luna6-low | $141 | 16.90 | 0.495 |
| b10 | pre-1950 | $600 | $207 | sol61-low → terra61-high → sol62-medium → astra62-high → haiku55-high → luna6-low | $227 | 50.28 | 0.485 |
| b11 | elig. | $13 | $13 | sol61-low → luna6-low → terra61-medium → haiku55-high | $7.00 | 1.29 | 0.048 |
| b12 | elig. | $25 | $22 | luna6-low → sol61-low → terra61-medium → sol62-medium → haiku55-high | $10 | 1.11 | 0.048 |
| b13 | elig. | $25 | $15 | sol61-low → terra61-medium → luna6-low | $7.00 | 0.58 | 0.205 |
| b14 | elig. | $30 | $15 | sol61-low → terra61-medium → luna6-low → haiku55-high | $7.00 | 0.62 | 0.048 |
| b15 | elig. | $50 | $11 | sol61-low → terra61-medium → luna6-low | $5.00 | 0.41 | 0.048 |
| b16 | elig. | $70 | $44 | sol61-low → luna6-low → terra61-high → sol62-high → haiku55-high → terra61-medium | $38 | 13.39 | 0.077 |
| b17 | elig. | $82 | $39 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-high | $35 | 8.39 | 0.077 |
| b18 | elig. | $100 | $113 | sol61-low → sol62-high → haiku55-high → sol62-medium → terra61-medium → astra62-high → luna6-low | $117 | 24.89 | 0.077 |
| b19 | elig. | $119 | $36 | sol61-low → terra61-medium → sol62-high → luna6-low → haiku55-high → terra61-high | $34 | 4.69 | 0.077 |
| b20 | elig. | $447 | $109 | sol61-low → sol62-high → astra62-high → sol62-medium → terra61-medium → luna6-low → haiku55-high | $109 | 14.98 | 0.077 |
| b21 | pre-1950 | $9.38 | $12 | sol61-low → terra61-medium → luna6-low → haiku55-high | $5.00 | 0.55 | 0.157 |
| b22 | pre-1950 | $20 | $19 | sol61-low → terra61-medium → luna6-low → haiku55-high | $8.00 | 1.53 | 0.125 |
| b23 | pre-1950 | $23 | $17 | sol61-low → luna6-low → terra61-medium → sol62-medium → haiku55-high | $8.00 | 0.75 | 0.110 |
| b24 | pre-1950 | $25 | $14 | sol61-low → luna6-low → terra61-medium → haiku55-high | $7.00 | 0.61 | 0.138 |
| b25 | pre-1950 | $35 | $27 | sol61-low → luna6-low → terra61-medium → sol62-medium → haiku55-high → sol62-high | $13 | 3.80 | 0.238 |
| b26 | pre-1950 | $80 | $62 | sol61-low → haiku55-high → terra61-medium → sol62-high → luna6-low → sol62-medium | $59 | 5.88 | 0.396 |
| b27 | pre-1950 | $100 | $34 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-medium → sol62-high | $34 | 6.04 | 0.155 |
| b28 | pre-1950 | $112 | $51 | sol61-low → luna6-low → terra61-medium → sol62-high → haiku55-high → sol62-medium | $56 | 9.58 | 0.440 |
| b29 | pre-1950 | $300 | $40 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-high → terra61-high | $40 | 3.95 | 0.505 |
| b30 | pre-1950 | $530 | $1,007 | sol61-low → sol62-high → terra61-medium → sol62-medium → astra62-high → luna6-low → haiku55-medium | $1,035 | 323.84 | 0.694 |
