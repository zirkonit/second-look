# Cascade policy from 30 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.38, listings below value spread 0.24, mismatch share 0.09). Within-family error correlation ρ = 0.00. Mean LLM bias ×1.19. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1448-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | elig. | $4.97 | $4.36 | $4.55 | $4.17–$5.03 |
| b02 | Scribes, Warriors and Kings: The City of | elig. | $6.07 | $5.50 | $6.63 | $5.99–$7.24 |
| b03 | Christmas in America | elig. | $8.49 | $6.79 | $6.80 | $6.23–$7.42 |
| b04 | Edgar Degas: Life and Work | elig. | $17 | $22 | $24 | $22–$26 |
| b05 | Horizon: A Magazine of the Arts, Summer  | elig. | $11 | $14 | $6.55 | $5.99–$7.24 |
| b06 | The Poetic Home: Designing the 19th-Cent | elig. | $23 | $23 | $24 | $22–$26 |
| b07 | Nature's Palette: A Color Reference Syst | elig. | $25 | $24 | $19 | $17–$21 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $63 | $57–$69 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $133 | $122–$147 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $182 | $165–$199 |
| b11 | Thomas Heatherwick Making  | elig. | $13 | $12 | $12 | $11–$13 |
| b12 | Проблемы теории и практики социализма | elig. | $25 | $25 | $20 | $18–$22 |
| b13 | The Thames and Hudson Manual of Bookbind | elig. | $25 | — | $14 | $12–$15 |
| b14 | the User Illusion: cutting consciousness | elig. | $30 | $12 | $14 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | elig. | $50 | $6.22 | $10 | $9.30–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | elig. | $70 | $73 | $41 | $37–$45 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | elig. | $82 | $67 | $37 | $33–$40 |
| b18 | Ruins of Ancient Rome: the drawings of F | elig. | $100 | $99 | $106 | $97–$116 |
| b19 | Chinese Gold, Silver, and Porcelain: the | elig. | $119 | $38 | $33 | $30–$37 |
| b20 | Le Corbusier Le Grand | elig. | $447 | $89 | $100 | $91–$109 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $11 | $10–$12 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $18 | $16–$19 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $16 | $14–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $14 | $12–$15 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $25 | $23–$28 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $53 | $49–$59 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $33 | $30–$36 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $47 | $43–$51 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $37 | $33–$40 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $922 | $845–$1,020 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 26 | ×1.03 | 13/26 |
| Good+ without shipping (v2) | 26 | ×0.89 | 16/26 |
| Good+ without shipping (round 1) | 7 | ×0.74 | 4/7 |
| cheapest copy, any condition, incl. shipping | 28 | ×0.98 | 16/28 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.00, range $0.00–$43.
BookFinder has a Good+ ceiling for 26/30 books (16 eligible, 10 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.03; tightest b15 ×0.61, b24 ×0.73, b02 ×0.83, b14 ×0.87.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 3 of 26.
- b30 My Travels in Europe and America, 1893: consensus $922 vs ceiling $28 (×32.99); P(the listing is a mismatch) = 1.00
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.72); P(the listing is a mismatch) = 0.08
- b24 The Works of William Shakespeare: Complete: consensus $14 vs ceiling $9.99 (×1.41); P(the listing is a mismatch) = 0.02

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.35 | 0.31 | -0.03 | -0.3 | -0.06 | -1.1 | 2.2 |
| haiku55-low | ×1.34 | 0.46 | -0.02 | -0.1 | -0.14 | -1.9 | 1.9 |
| terra61-low | ×1.23 | 0.31 | -0.11 | -0.9 | -0.02 | -0.4 | 1.3 |
| sonnet55-low | ×1.01 | 0.75 | -0.24 | -0.9 | -0.49 | **-3.9** | 0.1 |
| haiku55-medium | ×1.32 | 0.39 | -0.18 | -1.3 | -0.15 | **-2.4** | 2.1 |
| sol61-low | ×1.24 | 0.20 | +0.02 | +0.3 | +0.01 | +0.2 | 2.6 |
| terra61-medium | ×1.22 | 0.24 | +0.01 | +0.1 | +0.03 | +0.8 | 3.2 |
| haiku55-high | ×1.29 | 0.35 | -0.07 | -0.6 | -0.04 | -0.8 | 2.9 |
| terra61-high | ×1.20 | 0.24 | +0.17 | +1.9 | +0.07 | +1.9 | 5.1 |
| haiku55-xhigh | ×1.30 | 0.32 | -0.14 | -1.2 | -0.05 | -1.0 | 5.6 |
| sol62-medium | ×1.01 | 0.21 | -0.04 | -0.5 | +0.04 | +1.1 | 5.8 |
| sol62-high | ×1.04 | 0.19 | +0.05 | +0.7 | +0.02 | +0.6 | 10.3 |
| astra62-high | ×0.99 | 0.24 | +0.12 | +1.3 | +0.13 | **+3.3** | 7.0 |
| bf1_good | **×0.64** | 0.64 | +nan | +nan | +0.21 | +1.0 | — |
| reference | **×1.61** | 0.60 | +0.05 | +0.2 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b27 ×1.22; b04 ×1.21; b07 ×1.21; b16 ×1.21; b21 ×1.21

**Flags**

- b27's BookFinder ceiling ($153) looks like a mismatch (P = 0.96; annotators say $33)
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $922)
- sonnet55-low's error drifts with value (slope -0.49, z -3.9)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.15, z -2.4)
- astra62-high's error drifts with value (slope +0.13, z +3.3)
- bf1_good is biased ×0.64
- reference is biased ×1.61

## The policy

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | bias | σ | expected loss + cost after |
|---|---|---|---|---|---|
| 0 | (price from the prior) | — | — | — | 5.09 |
| 1 | sol61-low | 0.061 | ×1.24 | 0.20 | 1.76 |
| 2 | terra61-medium | 0.049 | ×1.22 | 0.24 | 1.44 |
| 3 | sol62-medium | 0.125 | ×1.01 | 0.21 | 1.29 |
| 4 | sol62-high | 0.241 | ×1.04 | 0.19 | 1.21 |
| 5 | terra61-high | 0.081 | ×1.20 | 0.24 | 1.16 |
| 6 | terra61-low | 0.022 | ×1.23 | 0.31 | 1.12 |
| 7 | luna6-low | 0.023 | ×1.35 | 0.31 | 1.09 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-low: +0.032
- luna6-low: +0.032
- terra61-medium: +0.049
- sol61-low: +0.090
- terra61-high: +0.025
- sol62-medium: +0.038
- sol62-high: +0.036

### BookFinder-eligible books

First call: **terra61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-low | luna6-low | terra61-medium | sol61-low | terra61-high | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 53% | 100% | 72% | 54% | 94% | 12% | 1% | 0% | 0.134 | 0.31 | terra61-low → sol61-low → luna6-low |
| $10–$30 | 43% | 100% | 93% | 100% | 100% | 48% | 14% | 2% | 0.216 | 0.79 | terra61-low → sol61-low → terra61-medium → luna6-low |
| $30–$100 | 3% | 100% | 100% | 100% | 100% | 87% | 99% | 96% | 0.583 | 4.94 | terra61-low → sol61-low → terra61-medium → luna6-low → sol62-medium → sol62-high → terra61-high |
| all | 100% | 100% | 82% | 75% | 97% | 31% | 10% | 4% | 0.185 | 0.67 | |

### Pre-1950 books without an ISBN

First call: **terra61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-low | luna6-low | terra61-medium | sol61-low | terra61-high | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 20% | 100% | 75% | 68% | 96% | 15% | 1% | 0% | 0.145 | 0.37 | terra61-low → sol61-low → terra61-medium → luna6-low |
| $10–$30 | 53% | 100% | 95% | 100% | 100% | 62% | 30% | 10% | 0.265 | 1.20 | terra61-low → sol61-low → terra61-medium → luna6-low |
| $30–$100 | 25% | 100% | 100% | 100% | 100% | 92% | 100% | 99% | 0.593 | 4.39 | terra61-low → sol61-low → terra61-medium → luna6-low → sol62-medium → sol62-high → terra61-high |
| $100– | 1% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 0.603 | 7.80 | terra61-low → sol61-low → terra61-medium → sol62-medium → sol62-high → terra61-high → luna6-low |
| all | 100% | 100% | 93% | 94% | 99% | 61% | 43% | 31% | 0.329 | 1.92 | |

Candidates the menu passed over: haiku55-low ($0.020, σ 0.46), sonnet55-low ($0.018, σ 0.75), haiku55-medium ($0.023, σ 0.39), haiku55-high ($0.030, σ 0.35), haiku55-xhigh ($0.066, σ 0.32), astra62-high ($0.429, σ 0.24)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs and scored against its posterior from the sources that policy did not use.

| policy | loss + cost | loss $ | API cost $ | books |
|---|---|---|---|---|
| greedy, ≤3 tiers | 1.40 | 1.20 | 0.203 | 30 |
| menu: sol61-low + sol62-medium | 1.46 | 1.32 | 0.144 | 30 |
| menu: sol61-low + sol62-high | 1.49 | 1.30 | 0.186 | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.51 | 1.35 | 0.166 | 30 |
| menu: sol61-low + terra61-medium + luna6-low | 1.70 | 1.57 | 0.133 | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.79 | 1.60 | 0.189 | 30 |
| sol62-high (raw) | 1.82 | 1.58 | 0.241 | 30 |
| menu: luna6-low + sol62-medium + sol62-high | 1.85 | 1.62 | 0.223 | 30 |
| menu: sol62-medium | 1.85 | 1.73 | 0.125 | 30 |
| sol62-medium (bias-corrected) | 1.86 | 1.73 | 0.125 | 30 |
| sol62-high (bias-corrected) | 1.89 | 1.65 | 0.241 | 30 |
| terra61-high (bias-corrected) | 1.92 | 1.84 | 0.081 | 30 |
| menu: sol62-high | 1.92 | 1.68 | 0.241 | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.02 | 1.79 | 0.227 | 30 |
| sol61-low (bias-corrected) | 2.03 | 1.97 | 0.061 | 30 |
| menu: sol62-medium + sol62-high | 2.24 | 1.99 | 0.252 | 30 |
| cascade | 2.28 | 2.07 | 0.211 | 30 |
| terra61-medium (bias-corrected) | 2.30 | 2.25 | 0.049 | 30 |
| astra62-high (bias-corrected) | 2.32 | 1.89 | 0.429 | 30 |
| sol62-medium (raw) | 2.33 | 2.21 | 0.125 | 30 |
| cascade, then BookFinder ceiling | 2.43 | 2.14 | 0.291 | 30 |
| astra62-high (raw) | 2.64 | 2.21 | 0.429 | 30 |
| terra61-low (bias-corrected) | 3.30 | 3.28 | 0.022 | 30 |
| luna6-low (bias-corrected) | 3.43 | 3.41 | 0.023 | 30 |
| fixed routing | 3.45 | 3.35 | 0.100 | 30 |
| terra61-high (raw) | 3.57 | 3.49 | 0.081 | 30 |
| haiku55-xhigh (bias-corrected) | 3.63 | 3.56 | 0.066 | 30 |
| haiku55-high (bias-corrected) | 3.96 | 3.93 | 0.030 | 30 |
| haiku55-medium (bias-corrected) | 4.84 | 4.82 | 0.023 | 30 |
| haiku55-low (bias-corrected) | 5.04 | 5.02 | 0.020 | 30 |
| terra61-medium (raw) | 5.15 | 5.10 | 0.049 | 30 |
| sol61-low (raw) | 5.18 | 5.12 | 0.061 | 30 |
| terra61-low (raw) | 6.87 | 6.85 | 0.022 | 30 |
| luna6-low (raw) | 7.02 | 7.00 | 0.023 | 30 |
| sonnet55-low (bias-corrected) | 7.24 | 7.22 | 0.018 | 30 |
| prior only | 7.63 | 7.63 | 0.000 | 30 |
| haiku55-xhigh (raw) | 8.02 | 7.95 | 0.066 | 30 |
| haiku55-high (raw) | 8.90 | 8.87 | 0.030 | 30 |
| haiku55-medium (raw) | 9.83 | 9.81 | 0.023 | 30 |
| haiku55-low (raw) | 10.96 | 10.94 | 0.020 | 30 |
| sonnet55-low (raw) | 11.29 | 11.27 | 0.018 | 30 |

Tiers the greedy menu picked across the 30 folds: terra61-low 30/30, luna6-low 30/30, terra61-medium 30/30, sol61-low 30/30, sol62-medium 30/30, sol62-high 30/30, terra61-high 29/30, haiku55-high 1/30

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | elig. | $4.97 | $4.55 | luna6-low → sol61-low → terra61-low | $2.00 | 0.06 | 0.080 |
| b02 | elig. | $6.07 | $6.63 | terra61-low → sol61-low → luna6-low → terra61-medium | $4.00 | 1.32 | 0.080 |
| b03 | elig. | $8.49 | $6.80 | terra61-low → sol61-low → luna6-low → terra61-medium | $2.00 | 1.45 | 0.080 |
| b04 | elig. | $17 | $24 | terra61-low → sol61-low → luna6-low → terra61-medium → sol62-medium → terra61-high | $12 | 1.37 | 0.080 |
| b05 | elig. | $11 | $6.55 | terra61-low → sol61-low → luna6-low | $3.00 | 0.10 | 0.080 |
| b06 | elig. | $23 | $24 | terra61-low → sol61-low → luna6-low → terra61-medium | $11 | 1.55 | 0.065 |
| b07 | elig. | $25 | $19 | terra61-low → sol61-low → terra61-medium → luna6-low → terra61-high | $8.00 | 1.71 | 0.065 |
| b08 | pre-1950 | $60 | $63 | terra61-low → sol61-low → sol62-medium → sol62-high → terra61-medium → luna6-low → terra61-high | $59 | 13.46 | 0.505 |
| b09 | pre-1950 | $190 | $133 | sol61-low → sol62-high → sol62-medium → luna6-low → terra61-medium → terra61-high → terra61-low | $128 | 18.84 | 0.495 |
| b10 | pre-1950 | $600 | $182 | sol61-low → terra61-medium → sol62-medium → terra61-high → sol62-high → luna6-low → terra61-low | $192 | 19.00 | 0.485 |
| b11 | elig. | $13 | $12 | sol61-low → terra61-medium → terra61-low → luna6-low | $6.00 | 0.51 | 0.048 |
| b12 | elig. | $25 | $20 | luna6-low → sol61-low → terra61-medium → terra61-low → terra61-high | $10 | 1.37 | 0.048 |
| b13 | elig. | $25 | $14 | luna6-low → sol61-low → terra61-medium → terra61-low → terra61-high | $7.00 | 1.03 | 0.205 |
| b14 | elig. | $30 | $14 | terra61-low → sol61-low → terra61-medium → luna6-low → terra61-high → sol62-medium | $7.00 | 0.58 | 0.048 |
| b15 | elig. | $50 | $10 | terra61-low → sol61-low → terra61-medium → luna6-low | $5.00 | 0.69 | 0.048 |
| b16 | elig. | $70 | $41 | terra61-low → sol61-low → terra61-medium → terra61-high → sol62-high → sol62-medium → luna6-low | $39 | 6.16 | 0.077 |
| b17 | elig. | $82 | $37 | sol61-low → luna6-low → terra61-medium → terra61-low → sol62-medium → sol62-high | $32 | 11.00 | 0.077 |
| b18 | elig. | $100 | $106 | terra61-low → luna6-low → sol62-high → terra61-high → terra61-medium → sol62-medium → sol61-low | $109 | 13.23 | 0.077 |
| b19 | elig. | $119 | $33 | luna6-low → terra61-medium → sol61-low → terra61-low → sol62-medium → sol62-high → terra61-high | $33 | 6.29 | 0.077 |
| b20 | elig. | $447 | $100 | luna6-low → terra61-low → sol62-high → terra61-high → sol61-low → terra61-medium → sol62-medium | $100 | 9.78 | 0.077 |
| b21 | pre-1950 | $9.38 | $11 | sol61-low → terra61-medium → terra61-low → luna6-low | $5.00 | 0.34 | 0.157 |
| b22 | pre-1950 | $20 | $18 | luna6-low → sol61-low → terra61-medium → terra61-low | $7.00 | 1.86 | 0.125 |
| b23 | pre-1950 | $23 | $16 | terra61-low → sol61-low → terra61-medium → luna6-low | $7.00 | 0.70 | 0.110 |
| b24 | pre-1950 | $25 | $14 | terra61-low → sol61-low → terra61-medium → luna6-low | $7.00 | 0.57 | 0.138 |
| b25 | pre-1950 | $35 | $25 | terra61-low → sol61-low → terra61-medium → luna6-low → terra61-high | $12 | 2.85 | 0.238 |
| b26 | pre-1950 | $80 | $53 | luna6-low → sol61-low → sol62-high → haiku55-high → sol62-medium → terra61-low → terra61-medium | $56 | 10.97 | 0.396 |
| b27 | pre-1950 | $100 | $33 | terra61-low → sol61-low → sol62-medium → terra61-medium → luna6-low → sol62-high → terra61-high | $32 | 8.09 | 0.155 |
| b28 | pre-1950 | $112 | $47 | luna6-low → terra61-medium → sol62-medium → terra61-high → sol62-high → sol61-low → terra61-low | $53 | 13.91 | 0.440 |
| b29 | pre-1950 | $300 | $37 | sol61-low → terra61-medium → sol62-medium → luna6-low → terra61-high → terra61-low → sol62-high | $37 | 5.44 | 0.505 |
| b30 | pre-1950 | $530 | $922 | sol61-low → terra61-medium → terra61-high → sol62-medium → sol62-high → terra61-low → luna6-low | $1,025 | 347.10 | 0.694 |
