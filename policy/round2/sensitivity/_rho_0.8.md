# Cascade policy from 30 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.36, listings below value spread 0.24, mismatch share 0.09). Within-family error correlation ρ = 0.80. Mean LLM bias ×1.16. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1448-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | elig. | $4.97 | $4.36 | $4.01 | $3.58–$4.43 |
| b02 | Scribes, Warriors and Kings: The City of | elig. | $6.07 | $5.50 | $6.15 | $5.56–$6.80 |
| b03 | Christmas in America | elig. | $8.49 | $6.79 | $7.15 | $6.46–$8.00 |
| b04 | Edgar Degas: Life and Work | elig. | $17 | $22 | $22 | $20–$24 |
| b05 | Horizon: A Magazine of the Arts, Summer  | elig. | $11 | $14 | $7.06 | $6.30–$7.80 |
| b06 | The Poetic Home: Designing the 19th-Cent | elig. | $23 | $23 | $23 | $21–$25 |
| b07 | Nature's Palette: A Color Reference Syst | elig. | $25 | $24 | $20 | $18–$22 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $60 | $54–$68 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $137 | $122–$151 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $247 | $220–$273 |
| b11 | Thomas Heatherwick Making  | elig. | $13 | $12 | $13 | $11–$14 |
| b12 | Проблемы теории и практики социализма | elig. | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | elig. | $25 | — | $15 | $13–$16 |
| b14 | the User Illusion: cutting consciousness | elig. | $30 | $12 | $15 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | elig. | $50 | $6.22 | $9.78 | $8.85–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | elig. | $70 | $73 | $35 | $31–$38 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | elig. | $82 | $67 | $38 | $34–$42 |
| b18 | Ruins of Ancient Rome: the drawings of F | elig. | $100 | $99 | $106 | $96–$119 |
| b19 | Chinese Gold, Silver, and Porcelain: the | elig. | $119 | $38 | $32 | $29–$36 |
| b20 | Le Corbusier Le Grand | elig. | $447 | $89 | $102 | $93–$113 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $11 | $10–$12 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $18 | $16–$20 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $19 | $17–$21 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $14 | $13–$16 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $26 | $23–$29 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $60 | $54–$68 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $31 | $28–$35 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $49 | $44–$54 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $38 | $34–$42 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $1,020 | $911–$1,142 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 26 | ×1.01 | 12/26 |
| Good+ without shipping (v2) | 26 | ×0.89 | 18/26 |
| Good+ without shipping (round 1) | 7 | ×0.82 | 4/7 |
| cheapest copy, any condition, incl. shipping | 28 | ×0.97 | 14/28 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.00, range $0.00–$43.
BookFinder has a Good+ ceiling for 26/30 books (16 eligible, 10 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.01; tightest b15 ×0.64, b24 ×0.72, b14 ×0.84, b20 ×0.87.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 3 of 26.
- b30 My Travels in Europe and America, 1893: consensus $1,020 vs ceiling $28 (×36.48); P(the listing is a mismatch) = 1.00
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $10 vs ceiling $6.22 (×1.67); P(the listing is a mismatch) = 0.06
- b24 The Works of William Shakespeare: Complete: consensus $14 vs ceiling $9.99 (×1.45); P(the listing is a mismatch) = 0.03

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.32 | 0.34 | -0.10 | -0.8 | -0.09 | -1.7 | 2.2 |
| haiku55-low | ×1.31 | 0.50 | -0.09 | -0.5 | -0.17 | **-2.2** | 1.9 |
| terra61-low | ×1.20 | 0.37 | -0.18 | -1.3 | -0.06 | -1.0 | 1.3 |
| sonnet55-low | ×0.98 | 0.78 | -0.31 | -1.1 | -0.50 | **-4.1** | 0.1 |
| haiku55-medium | ×1.29 | 0.44 | -0.25 | -1.6 | -0.18 | **-2.6** | 2.1 |
| sol61-low | ×1.22 | 0.22 | -0.05 | -0.6 | -0.02 | -0.6 | 2.6 |
| terra61-medium | ×1.19 | 0.26 | -0.06 | -0.7 | -0.00 | -0.0 | 3.2 |
| haiku55-high | ×1.26 | 0.39 | -0.14 | -1.0 | -0.08 | -1.3 | 2.9 |
| terra61-high | ×1.17 | 0.20 | +0.10 | +1.3 | +0.05 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.27 | 0.38 | -0.21 | -1.5 | -0.09 | -1.5 | 5.6 |
| sol62-medium | ×0.99 | 0.23 | -0.11 | -1.3 | +0.00 | +0.1 | 5.8 |
| sol62-high | ×1.01 | 0.17 | -0.02 | -0.3 | -0.01 | -0.3 | 10.3 |
| astra62-high | ×0.96 | 0.22 | +0.05 | +0.6 | +0.10 | **+2.9** | 7.0 |
| bf1_good | **×0.66** | 0.62 | +nan | +nan | +0.21 | +1.1 | — |
| reference | **×1.58** | 0.59 | -0.02 | -0.1 | -0.01 | -0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b30 ×1.25; b22 ×1.25; b08 ×1.25; b13 ×1.25; b23 ×1.25

**Flags**

- b27's BookFinder ceiling ($153) looks like a mismatch (P = 0.98; annotators say $31)
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $1,020)
- haiku55-low's error drifts with value (slope -0.17, z -2.2)
- sonnet55-low's error drifts with value (slope -0.50, z -4.1)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.18, z -2.6)
- astra62-high's error drifts with value (slope +0.10, z +2.9)
- bf1_good is biased ×0.66
- reference is biased ×1.58

## The policy

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | bias | σ | expected loss + cost after |
|---|---|---|---|---|---|
| 0 | (price from the prior) | — | — | — | 5.31 |
| 1 | sol62-high | 0.241 | ×1.01 | 0.17 | 1.76 |
| 2 | terra61-high | 0.081 | ×1.17 | 0.20 | 1.45 |
| 3 | sol61-low | 0.061 | ×1.22 | 0.22 | 1.30 |
| 4 | luna6-low | 0.023 | ×1.32 | 0.34 | 1.25 |
| 5 | haiku55-high | 0.030 | ×1.26 | 0.39 | 1.22 |
| 6 | astra62-high | 0.429 | ×0.96 | 0.22 | 1.20 |
| 7 | terra61-low | 0.022 | ×1.20 | 0.37 | 1.19 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-low: +0.013
- luna6-low: +0.037
- haiku55-high: +0.019
- sol61-low: +0.097
- terra61-high: +0.092
- sol62-high: +0.070
- astra62-high: +0.020

### BookFinder-eligible books

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-low | luna6-low | haiku55-high | sol61-low | terra61-high | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 54% | 41% | 63% | 21% | 100% | 65% | 0% | 0% | 0.144 | 0.31 | sol61-low → terra61-high → luna6-low |
| $10–$30 | 42% | 43% | 96% | 65% | 100% | 100% | 8% | 2% | 0.221 | 0.87 | sol61-low → terra61-high → luna6-low → haiku55-high |
| $30–$100 | 3% | 78% | 99% | 98% | 100% | 100% | 100% | 26% | 0.566 | 5.04 | sol61-low → terra61-high → sol62-high → haiku55-high → luna6-low → terra61-low |
| all | 100% | 43% | 78% | 42% | 100% | 81% | 7% | 2% | 0.191 | 0.71 | |

### Pre-1950 books without an ISBN

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-low | luna6-low | haiku55-high | sol61-low | terra61-high | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 19% | 34% | 71% | 26% | 100% | 79% | 0% | 0% | 0.157 | 0.40 | sol61-low → terra61-high → luna6-low |
| $10–$30 | 52% | 51% | 100% | 76% | 100% | 100% | 21% | 5% | 0.273 | 1.48 | sol61-low → terra61-high → luna6-low → haiku55-high |
| $30–$100 | 27% | 89% | 100% | 98% | 100% | 100% | 100% | 34% | 0.602 | 4.54 | sol61-low → luna6-low → terra61-high → sol62-high → haiku55-high → terra61-low |
| $100– | 2% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 0.888 | 9.81 | sol61-low → terra61-high → haiku55-high → sol62-high → astra62-high → terra61-low → luna6-low |
| all | 100% | 58% | 94% | 72% | 100% | 96% | 39% | 14% | 0.349 | 2.22 | |

Candidates the menu passed over: haiku55-low ($0.020, σ 0.50), sonnet55-low ($0.018, σ 0.78), haiku55-medium ($0.023, σ 0.44), terra61-medium ($0.049, σ 0.26), haiku55-xhigh ($0.066, σ 0.38), sol62-medium ($0.125, σ 0.23)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs and scored against its posterior from the sources that policy did not use.

| policy | loss + cost | loss $ | API cost $ | books |
|---|---|---|---|---|
| sol62-high (raw) | 1.58 | 1.34 | 0.241 | 30 |
| menu: sol61-low + sol62-medium | 1.61 | 1.46 | 0.144 | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.62 | 1.43 | 0.194 | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.65 | 1.46 | 0.190 | 30 |
| greedy, ≤3 tiers | 1.66 | 1.46 | 0.198 | 30 |
| menu: sol62-medium | 1.66 | 1.54 | 0.125 | 30 |
| menu: sol61-low + sol62-high | 1.68 | 1.47 | 0.213 | 30 |
| menu: sol62-medium + sol62-high | 1.68 | 1.44 | 0.241 | 30 |
| sol62-medium (bias-corrected) | 1.68 | 1.56 | 0.125 | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.72 | 1.53 | 0.192 | 30 |
| menu: sol62-high | 1.73 | 1.49 | 0.241 | 30 |
| sol62-high (bias-corrected) | 1.80 | 1.56 | 0.241 | 30 |
| terra61-high (bias-corrected) | 1.83 | 1.74 | 0.081 | 30 |
| menu: luna6-low + sol62-medium + sol62-high | 1.87 | 1.64 | 0.226 | 30 |
| cascade | 2.05 | 1.80 | 0.249 | 30 |
| astra62-high (bias-corrected) | 2.08 | 1.65 | 0.429 | 30 |
| sol62-medium (raw) | 2.09 | 1.96 | 0.125 | 30 |
| cascade, then BookFinder ceiling | 2.14 | 1.81 | 0.329 | 30 |
| menu: sol61-low + terra61-medium + luna6-low | 2.33 | 2.19 | 0.133 | 30 |
| sol61-low (bias-corrected) | 2.51 | 2.45 | 0.061 | 30 |
| terra61-medium (bias-corrected) | 2.58 | 2.53 | 0.049 | 30 |
| astra62-high (raw) | 2.59 | 2.16 | 0.429 | 30 |
| fixed routing | 2.97 | 2.87 | 0.100 | 30 |
| terra61-high (raw) | 3.62 | 3.54 | 0.081 | 30 |
| terra61-low (bias-corrected) | 3.67 | 3.65 | 0.022 | 30 |
| luna6-low (bias-corrected) | 3.84 | 3.82 | 0.023 | 30 |
| haiku55-xhigh (bias-corrected) | 4.02 | 3.95 | 0.066 | 30 |
| haiku55-high (bias-corrected) | 4.41 | 4.38 | 0.030 | 30 |
| haiku55-medium (bias-corrected) | 5.11 | 5.09 | 0.023 | 30 |
| haiku55-low (bias-corrected) | 5.17 | 5.15 | 0.020 | 30 |
| terra61-medium (raw) | 5.25 | 5.20 | 0.049 | 30 |
| sol61-low (raw) | 5.35 | 5.29 | 0.061 | 30 |
| terra61-low (raw) | 6.96 | 6.94 | 0.022 | 30 |
| sonnet55-low (bias-corrected) | 7.17 | 7.15 | 0.018 | 30 |
| luna6-low (raw) | 7.47 | 7.45 | 0.023 | 30 |
| prior only | 7.66 | 7.66 | 0.000 | 30 |
| haiku55-xhigh (raw) | 8.33 | 8.27 | 0.066 | 30 |
| haiku55-high (raw) | 9.21 | 9.18 | 0.030 | 30 |
| haiku55-medium (raw) | 10.30 | 10.28 | 0.023 | 30 |
| haiku55-low (raw) | 11.27 | 11.25 | 0.020 | 30 |
| sonnet55-low (raw) | 11.39 | 11.37 | 0.018 | 30 |

Tiers the greedy menu picked across the 30 folds: luna6-low 30/30, sol61-low 30/30, terra61-high 30/30, sol62-high 30/30, astra62-high 30/30, haiku55-high 29/30, terra61-low 22/30, haiku55-medium 1/30

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | elig. | $4.97 | $4.01 | sol61-low → luna6-low → terra61-low → haiku55-high → terra61-high | $2.00 | 0.41 | 0.080 |
| b02 | elig. | $6.07 | $6.15 | sol61-low → luna6-low → terra61-high → haiku55-high | $3.00 | 0.37 | 0.080 |
| b03 | elig. | $8.49 | $7.15 | luna6-low → sol61-low → terra61-low → haiku55-high | $3.00 | 0.18 | 0.080 |
| b04 | elig. | $17 | $22 | sol61-low → terra61-high → luna6-low → haiku55-high → sol62-high | $11 | 1.07 | 0.080 |
| b05 | elig. | $11 | $7.06 | sol61-low → terra61-low → luna6-low | $3.00 | 0.23 | 0.080 |
| b06 | elig. | $23 | $23 | sol61-low → terra61-high → luna6-low → haiku55-high → terra61-low | $11 | 1.09 | 0.065 |
| b07 | elig. | $25 | $20 | sol61-low → luna6-low → terra61-high → haiku55-high → terra61-low | $8.00 | 1.66 | 0.065 |
| b08 | pre-1950 | $60 | $60 | terra61-high → sol62-high → luna6-low → sol61-low → haiku55-high → terra61-low → astra62-high | $63 | 9.10 | 0.505 |
| b09 | pre-1950 | $190 | $137 | sol61-low → sol62-high → astra62-high → luna6-low → terra61-high → terra61-low → haiku55-high | $135 | 16.32 | 0.495 |
| b10 | pre-1950 | $600 | $247 | terra61-high → sol62-high → luna6-low → sol61-low → astra62-high → terra61-low → haiku55-high | $275 | 136.44 | 0.485 |
| b11 | elig. | $13 | $13 | sol61-low → luna6-low → terra61-high → haiku55-high | $7.00 | 1.88 | 0.048 |
| b12 | elig. | $25 | $21 | luna6-low → sol61-low → terra61-high → haiku55-high | $8.00 | 2.98 | 0.048 |
| b13 | elig. | $25 | $15 | sol61-low → terra61-high → luna6-low → haiku55-high → terra61-low | $7.00 | 0.68 | 0.205 |
| b14 | elig. | $30 | $15 | sol61-low → terra61-high → luna6-low | $7.00 | 0.62 | 0.048 |
| b15 | elig. | $50 | $9.78 | sol61-low → terra61-high → luna6-low → haiku55-high | $4.00 | 0.84 | 0.048 |
| b16 | elig. | $70 | $35 | sol61-low → terra61-high → sol62-high → luna6-low → astra62-high → terra61-low → haiku55-high | $31 | 22.19 | 0.077 |
| b17 | elig. | $82 | $38 | sol61-low → terra61-high → luna6-low → sol62-high | $34 | 5.17 | 0.077 |
| b18 | elig. | $100 | $106 | sol61-low → sol62-high → terra61-high → haiku55-high → astra62-high → luna6-low → terra61-low | $109 | 12.00 | 0.077 |
| b19 | elig. | $119 | $32 | sol61-low → terra61-high → luna6-low → sol62-high → terra61-low → astra62-high → haiku55-high | $31 | 7.31 | 0.077 |
| b20 | elig. | $447 | $102 | sol61-low → terra61-high → haiku55-high → sol62-high → terra61-low → luna6-low → astra62-high | $102 | 10.55 | 0.077 |
| b21 | pre-1950 | $9.38 | $11 | sol61-low → terra61-high → luna6-low | $5.00 | 0.39 | 0.157 |
| b22 | pre-1950 | $20 | $18 | sol61-low → terra61-high → luna6-low → haiku55-high → terra61-low | $8.00 | 1.07 | 0.125 |
| b23 | pre-1950 | $23 | $19 | sol61-low → terra61-high → luna6-low → haiku55-high | $8.00 | 0.76 | 0.110 |
| b24 | pre-1950 | $25 | $14 | sol61-low → terra61-high → luna6-low → terra61-low | $7.00 | 0.87 | 0.138 |
| b25 | pre-1950 | $35 | $26 | sol61-low → terra61-high → luna6-low → sol62-high | $12 | 1.91 | 0.238 |
| b26 | pre-1950 | $80 | $60 | sol61-low → luna6-low → haiku55-high → terra61-high → terra61-low → sol62-high | $56 | 5.25 | 0.396 |
| b27 | pre-1950 | $100 | $31 | sol61-low → terra61-high → sol62-high → luna6-low → haiku55-high → terra61-low → astra62-high | $31 | 9.66 | 0.155 |
| b28 | pre-1950 | $112 | $49 | sol61-low → terra61-high → haiku55-high → sol62-high → luna6-low | $49 | 4.50 | 0.440 |
| b29 | pre-1950 | $300 | $38 | sol61-low → terra61-high → sol62-high → haiku55-high → luna6-low → terra61-low | $37 | 3.81 | 0.505 |
| b30 | pre-1950 | $530 | $1,020 | sol61-low → luna6-low → astra62-high → terra61-high → haiku55-medium → sol62-high → terra61-low | $1,054 | 237.79 | 0.694 |
