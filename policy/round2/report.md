# Cascade policy from 30 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.35, listings below value spread 0.25, mismatch share 0.09). Within-family error correlation ρ = 0.48. Mean LLM bias ×1.16. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1448-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | elig. | $4.97 | $4.36 | $4.43 | $4.01–$4.90 |
| b02 | Scribes, Warriors and Kings: The City of | elig. | $6.07 | $5.50 | $6.55 | $5.85–$7.24 |
| b03 | Christmas in America | elig. | $8.49 | $6.79 | $6.88 | $6.15–$7.61 |
| b04 | Edgar Degas: Life and Work | elig. | $17 | $22 | $23 | $21–$26 |
| b05 | Horizon: A Magazine of the Arts, Summer  | elig. | $11 | $14 | $6.88 | $6.15–$7.71 |
| b06 | The Poetic Home: Designing the 19th-Cent | elig. | $23 | $23 | $24 | $21–$26 |
| b07 | Nature's Palette: A Color Reference Syst | elig. | $25 | $24 | $20 | $18–$22 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $60 | $54–$68 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $137 | $122–$153 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $197 | $178–$220 |
| b11 | Thomas Heatherwick Making  | elig. | $13 | $12 | $13 | $11–$14 |
| b12 | Проблемы теории и практики социализма | elig. | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | elig. | $25 | — | $14 | $13–$16 |
| b14 | the User Illusion: cutting consciousness | elig. | $30 | $12 | $14 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | elig. | $50 | $6.22 | $10 | $9.30–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | elig. | $70 | $73 | $41 | $37–$46 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | elig. | $82 | $67 | $37 | $33–$41 |
| b18 | Ruins of Ancient Rome: the drawings of F | elig. | $100 | $99 | $108 | $96–$119 |
| b19 | Chinese Gold, Silver, and Porcelain: the | elig. | $119 | $38 | $34 | $30–$38 |
| b20 | Le Corbusier Le Grand | elig. | $447 | $89 | $104 | $93–$115 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $11 | $10–$13 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $18 | $16–$20 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $17 | $15–$19 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $14 | $12–$15 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $25 | $23–$28 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $59 | $53–$65 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $32 | $29–$36 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $49 | $44–$55 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $38 | $35–$43 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $958 | $855–$1,072 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 26 | ×1.00 | 13/26 |
| Good+ without shipping (v2) | 26 | ×0.86 | 17/26 |
| Good+ without shipping (round 1) | 7 | ×0.76 | 4/7 |
| cheapest copy, any condition, incl. shipping | 28 | ×0.98 | 16/28 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.00, range $0.00–$43.
BookFinder has a Good+ ceiling for 26/30 books (16 eligible, 10 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.00; tightest b15 ×0.60, b24 ×0.74, b02 ×0.84, b14 ×0.85.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 3 of 26.
- b30 My Travels in Europe and America, 1893: consensus $958 vs ceiling $28 (×34.26); P(the listing is a mismatch) = 1.00
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.76); P(the listing is a mismatch) = 0.09
- b24 The Works of William Shakespeare: Complete: consensus $14 vs ceiling $9.99 (×1.43); P(the listing is a mismatch) = 0.02

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.31 | 0.32 | -0.05 | -0.4 | -0.06 | -1.3 | 2.2 |
| haiku55-low | ×1.31 | 0.48 | -0.03 | -0.2 | -0.15 | -2.0 | 1.9 |
| terra61-low | ×1.20 | 0.33 | -0.12 | -1.0 | -0.03 | -0.5 | 1.3 |
| sonnet55-low | ×0.98 | 0.76 | -0.25 | -0.9 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.29 | 0.41 | -0.20 | -1.3 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.21 | 0.20 | +0.01 | +0.1 | +0.00 | +0.0 | 2.6 |
| terra61-medium | ×1.19 | 0.24 | -0.01 | -0.1 | +0.03 | +0.7 | 3.2 |
| haiku55-high | ×1.26 | 0.37 | -0.09 | -0.6 | -0.06 | -0.9 | 2.9 |
| terra61-high | ×1.17 | 0.24 | +0.15 | +1.8 | +0.07 | +1.8 | 5.1 |
| haiku55-xhigh | ×1.27 | 0.35 | -0.16 | -1.2 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×0.99 | 0.21 | -0.06 | -0.7 | +0.03 | +0.9 | 5.8 |
| sol62-high | ×1.01 | 0.18 | +0.04 | +0.5 | +0.01 | +0.4 | 10.3 |
| astra62-high | ×0.96 | 0.23 | +0.10 | +1.2 | +0.12 | **+3.3** | 7.0 |
| bf1_good | **×0.64** | 0.63 | +nan | +nan | +0.21 | +1.1 | — |
| reference | **×1.57** | 0.59 | +0.04 | +0.2 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b30 ×1.25; b13 ×1.25; b16 ×1.25; b23 ×1.25; b08 ×1.25

**Flags**

- b27's BookFinder ceiling ($153) looks like a mismatch (P = 0.99; annotators say $32)
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $958)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.3)
- bf1_good is biased ×0.64
- reference is biased ×1.57

## The policy

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | bias | σ | expected loss + cost after |
|---|---|---|---|---|---|
| 0 | (price from the prior) | — | — | — | 5.35 |
| 1 | sol61-low | 0.061 | ×1.21 | 0.20 | 1.84 |
| 2 | terra61-medium | 0.049 | ×1.19 | 0.24 | 1.50 |
| 3 | sol62-high | 0.241 | ×1.01 | 0.18 | 1.34 |
| 4 | luna6-low | 0.023 | ×1.31 | 0.32 | 1.26 |
| 5 | haiku55-high | 0.030 | ×1.26 | 0.37 | 1.23 |
| 6 | astra62-high | 0.429 | ×0.96 | 0.23 | 1.22 |
| 7 | sol62-medium | 0.125 | ×0.99 | 0.21 | 1.20 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- luna6-low: +0.053
- haiku55-high: +0.032
- terra61-medium: +0.087
- sol61-low: +0.130
- sol62-medium: +0.017
- sol62-high: +0.018
- astra62-high: +0.017

### BookFinder-eligible books

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 53% | 78% | 24% | 76% | 100% | 7% | 0% | 0% | 0.132 | 0.32 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 44% | 99% | 69% | 100% | 100% | 38% | 3% | 2% | 0.215 | 0.90 | sol61-low → terra61-medium → luna6-low |
| $30–$100 | 4% | 100% | 99% | 100% | 100% | 50% | 96% | 26% | 0.566 | 5.24 | sol61-low → terra61-medium → luna6-low → sol62-high → haiku55-high |
| all | 100% | 88% | 46% | 87% | 100% | 22% | 5% | 2% | 0.184 | 0.75 | |

### Pre-1950 books without an ISBN

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 19% | 81% | 31% | 87% | 100% | 11% | 0% | 0% | 0.145 | 0.40 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 53% | 99% | 74% | 100% | 100% | 53% | 11% | 6% | 0.274 | 1.40 | sol61-low → terra61-medium → luna6-low → haiku55-high |
| $30–$100 | 26% | 100% | 100% | 100% | 100% | 51% | 98% | 30% | 0.593 | 5.07 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-high |
| $100– | 1% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 0.958 | 9.47 | sol61-low → sol62-high → astra62-high → sol62-medium → terra61-medium → luna6-low → haiku55-high |
| all | 100% | 96% | 73% | 98% | 100% | 45% | 33% | 13% | 0.343 | 2.29 | |

Candidates the menu passed over: haiku55-low ($0.020, σ 0.48), terra61-low ($0.022, σ 0.33), sonnet55-low ($0.018, σ 0.76), haiku55-medium ($0.023, σ 0.41), terra61-high ($0.081, σ 0.24), haiku55-xhigh ($0.066, σ 0.35)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs and scored against its posterior from the sources that policy did not use.

| policy | loss + cost | loss $ | API cost $ | books |
|---|---|---|---|---|
| menu: sol61-low + sol62-medium | 1.37 | 1.23 | 0.144 | 30 |
| greedy, ≤3 tiers | 1.40 | 1.24 | 0.167 | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.41 | 1.24 | 0.171 | 30 |
| menu: sol61-low + sol62-high | 1.50 | 1.31 | 0.186 | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.50 | 1.34 | 0.164 | 30 |
| menu: luna6-low + sol62-medium + sol62-high | 1.60 | 1.41 | 0.188 | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.61 | 1.43 | 0.174 | 30 |
| sol62-high (raw) | 1.64 | 1.40 | 0.241 | 30 |
| menu: sol62-medium | 1.67 | 1.55 | 0.125 | 30 |
| sol62-medium (bias-corrected) | 1.67 | 1.55 | 0.125 | 30 |
| cascade | 1.77 | 1.55 | 0.225 | 30 |
| menu: sol62-high | 1.81 | 1.57 | 0.241 | 30 |
| sol62-high (bias-corrected) | 1.81 | 1.57 | 0.241 | 30 |
| menu: sol61-low + terra61-medium + luna6-low | 1.87 | 1.74 | 0.133 | 30 |
| terra61-high (bias-corrected) | 1.90 | 1.82 | 0.081 | 30 |
| cascade, then BookFinder ceiling | 1.93 | 1.62 | 0.306 | 30 |
| menu: sol62-medium + sol62-high | 2.09 | 1.88 | 0.203 | 30 |
| sol61-low (bias-corrected) | 2.11 | 2.05 | 0.061 | 30 |
| sol62-medium (raw) | 2.16 | 2.03 | 0.125 | 30 |
| astra62-high (bias-corrected) | 2.21 | 1.78 | 0.429 | 30 |
| terra61-medium (bias-corrected) | 2.23 | 2.18 | 0.049 | 30 |
| astra62-high (raw) | 2.71 | 2.28 | 0.429 | 30 |
| fixed routing | 3.29 | 3.19 | 0.100 | 30 |
| terra61-low (bias-corrected) | 3.40 | 3.38 | 0.022 | 30 |
| luna6-low (bias-corrected) | 3.51 | 3.48 | 0.023 | 30 |
| terra61-high (raw) | 3.55 | 3.47 | 0.081 | 30 |
| haiku55-xhigh (bias-corrected) | 3.83 | 3.76 | 0.066 | 30 |
| haiku55-high (bias-corrected) | 4.19 | 4.16 | 0.030 | 30 |
| haiku55-medium (bias-corrected) | 5.03 | 5.01 | 0.023 | 30 |
| haiku55-low (bias-corrected) | 5.13 | 5.11 | 0.020 | 30 |
| terra61-medium (raw) | 5.15 | 5.10 | 0.049 | 30 |
| sol61-low (raw) | 5.24 | 5.18 | 0.061 | 30 |
| terra61-low (raw) | 6.86 | 6.83 | 0.022 | 30 |
| luna6-low (raw) | 7.16 | 7.13 | 0.023 | 30 |
| sonnet55-low (bias-corrected) | 7.27 | 7.25 | 0.018 | 30 |
| prior only | 7.68 | 7.68 | 0.000 | 30 |
| haiku55-xhigh (raw) | 8.10 | 8.04 | 0.066 | 30 |
| haiku55-high (raw) | 8.98 | 8.95 | 0.030 | 30 |
| haiku55-medium (raw) | 9.93 | 9.91 | 0.023 | 30 |
| haiku55-low (raw) | 11.01 | 10.99 | 0.020 | 30 |
| sonnet55-low (raw) | 11.32 | 11.30 | 0.018 | 30 |

Tiers the greedy menu picked across the 30 folds: luna6-low 30/30, sol61-low 30/30, astra62-high 30/30, haiku55-high 29/30, terra61-medium 29/30, sol62-high 29/30, sol62-medium 23/30, terra61-high 6/30, haiku55-medium 1/30

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | elig. | $4.97 | $4.43 | sol61-low → luna6-low → terra61-medium | $2.00 | 0.26 | 0.080 |
| b02 | elig. | $6.07 | $6.55 | luna6-low → sol61-low → terra61-medium → haiku55-high | $3.00 | 0.22 | 0.080 |
| b03 | elig. | $8.49 | $6.88 | sol61-low → terra61-medium → luna6-low → haiku55-high | $3.00 | 0.18 | 0.080 |
| b04 | elig. | $17 | $23 | sol61-low → luna6-low → terra61-medium → sol62-medium → haiku55-high | $12 | 1.45 | 0.080 |
| b05 | elig. | $11 | $6.88 | sol61-low → terra61-medium → luna6-low | $3.00 | 0.26 | 0.080 |
| b06 | elig. | $23 | $24 | sol61-low → terra61-medium → sol62-medium → luna6-low → haiku55-high | $12 | 1.25 | 0.065 |
| b07 | elig. | $25 | $20 | sol61-low → luna6-low → terra61-medium → haiku55-high → sol62-medium | $9.00 | 0.90 | 0.065 |
| b08 | pre-1950 | $60 | $60 | sol61-low → luna6-low → terra61-medium → sol62-high → haiku55-high → sol62-medium | $57 | 11.37 | 0.505 |
| b09 | pre-1950 | $190 | $137 | sol61-low → sol62-high → terra61-medium → haiku55-high → astra62-high → luna6-low → sol62-medium | $134 | 16.14 | 0.495 |
| b10 | pre-1950 | $600 | $197 | sol61-low → haiku55-high → luna6-low → sol62-medium → astra62-high → terra61-high | $214 | 47.18 | 0.485 |
| b11 | elig. | $13 | $13 | sol61-low → luna6-low → terra61-medium → haiku55-high | $6.00 | 0.67 | 0.048 |
| b12 | elig. | $25 | $21 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $9.00 | 1.22 | 0.048 |
| b13 | elig. | $25 | $14 | sol61-low → terra61-medium → luna6-low → haiku55-high | $6.00 | 0.75 | 0.205 |
| b14 | elig. | $30 | $14 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-medium | $7.00 | 0.55 | 0.048 |
| b15 | elig. | $50 | $10 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-medium | $5.00 | 0.58 | 0.048 |
| b16 | elig. | $70 | $41 | sol61-low → terra61-medium → luna6-low → sol62-high → haiku55-high | $39 | 3.68 | 0.077 |
| b17 | elig. | $82 | $37 | sol61-low → terra61-medium → luna6-low → sol62-medium → haiku55-high → sol62-high → astra62-high | $34 | 9.28 | 0.077 |
| b18 | elig. | $100 | $108 | sol61-low → luna6-low → sol62-high → sol62-medium → astra62-high → terra61-medium → haiku55-high | $113 | 23.51 | 0.077 |
| b19 | elig. | $119 | $34 | sol61-low → terra61-medium → sol62-high → luna6-low → haiku55-high | $33 | 5.70 | 0.077 |
| b20 | elig. | $447 | $104 | sol61-low → sol62-high → astra62-high → sol62-medium → terra61-medium → haiku55-high → luna6-low | $105 | 14.08 | 0.077 |
| b21 | pre-1950 | $9.38 | $11 | sol61-low → terra61-medium → luna6-low | $5.00 | 0.39 | 0.157 |
| b22 | pre-1950 | $20 | $18 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-medium | $8.00 | 1.06 | 0.125 |
| b23 | pre-1950 | $23 | $17 | sol61-low → terra61-medium → luna6-low → haiku55-high | $8.00 | 0.78 | 0.110 |
| b24 | pre-1950 | $25 | $14 | sol61-low → terra61-medium → luna6-low → haiku55-high | $7.00 | 0.74 | 0.138 |
| b25 | pre-1950 | $35 | $25 | sol61-low → luna6-low → terra61-medium → sol62-medium | $12 | 1.73 | 0.238 |
| b26 | pre-1950 | $80 | $59 | sol61-low → haiku55-high → luna6-low → terra61-medium → sol62-high → sol62-medium | $55 | 5.58 | 0.396 |
| b27 | pre-1950 | $100 | $32 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-medium → sol62-high | $32 | 6.94 | 0.155 |
| b28 | pre-1950 | $112 | $49 | sol61-low → luna6-low → terra61-medium → sol62-high → haiku55-high → sol62-medium | $53 | 8.85 | 0.440 |
| b29 | pre-1950 | $300 | $38 | sol61-low → terra61-medium → sol62-high → haiku55-high → luna6-low → terra61-high | $37 | 3.95 | 0.505 |
| b30 | pre-1950 | $530 | $958 | sol61-low → astra62-high → sol62-medium → sol62-high → terra61-medium → luna6-low → haiku55-medium | $978 | 305.72 | 0.694 |
