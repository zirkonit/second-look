# Cascade policy from 30 books

Scale anchor: `llm`; BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.28, listings below value spread 0.33, mismatch share 0.09). Within-family error correlation ρ = 0.48. Mean LLM bias ×1.00. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1448-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | elig. | $4.97 | $4.36 | $5.09 | $4.61–$5.70 |
| b02 | Scribes, Warriors and Kings: The City of | elig. | $6.07 | $5.50 | $7.52 | $6.80–$8.41 |
| b03 | Christmas in America | elig. | $8.49 | $6.79 | $7.90 | $7.06–$8.74 |
| b04 | Edgar Degas: Life and Work | elig. | $17 | $22 | $27 | $24–$30 |
| b05 | Horizon: A Magazine of the Arts, Summer  | elig. | $11 | $14 | $8.10 | $7.24–$8.96 |
| b06 | The Poetic Home: Designing the 19th-Cent | elig. | $23 | $23 | $27 | $24–$30 |
| b07 | Nature's Palette: A Color Reference Syst | elig. | $25 | $24 | $23 | $20–$25 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $69 | $63–$78 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $157 | $140–$176 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $226 | $204–$253 |
| b11 | Thomas Heatherwick Making  | elig. | $13 | $12 | $15 | $13–$16 |
| b12 | Проблемы теории и практики социализма | elig. | $25 | $25 | $24 | $22–$27 |
| b13 | The Thames and Hudson Manual of Bookbind | elig. | $25 | — | $16 | $15–$18 |
| b14 | the User Illusion: cutting consciousness | elig. | $30 | $12 | $17 | $15–$19 |
| b15 | Sufi: Expressions of the Mystic Quest (A | elig. | $50 | $6.22 | $12 | $11–$14 |
| b16 | Кузьма Сергеевич Петров-Водкин | elig. | $70 | $73 | $48 | $43–$54 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | elig. | $82 | $67 | $43 | $38–$48 |
| b18 | Ruins of Ancient Rome: the drawings of F | elig. | $100 | $99 | $124 | $110–$138 |
| b19 | Chinese Gold, Silver, and Porcelain: the | elig. | $119 | $38 | $39 | $35–$44 |
| b20 | Le Corbusier Le Grand | elig. | $447 | $89 | $119 | $106–$133 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $13 | $12–$15 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $21 | $19–$23 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $19 | $17–$22 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $16 | $14–$18 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $30 | $26–$33 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $68 | $61–$76 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $37 | $33–$41 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $57 | $51–$63 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $44 | $40–$49 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $1,113 | $994–$1,247 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 26 | ×0.87 | 16/26 |
| Good+ without shipping (v2) | 26 | ×0.74 | 23/26 |
| Good+ without shipping (round 1) | 7 | ×0.65 | 5/7 |
| cheapest copy, any condition, incl. shipping | 28 | ×0.84 | 18/28 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.00, range $0.00–$43.
BookFinder has a Good+ ceiling for 26/30 books (16 eligible, 10 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×0.87; tightest b15 ×0.51, b24 ×0.63, b02 ×0.73, b14 ×0.73.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 10 of 26.
- b30 My Travels in Europe and America, 1893: consensus $1,113 vs ceiling $28 (×39.83); P(the listing is a mismatch) = 1.00
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $13 vs ceiling $6.22 (×2.05); P(the listing is a mismatch) = 0.07
- b24 The Works of William Shakespeare: Complete: consensus $16 vs ceiling $9.99 (×1.64); P(the listing is a mismatch) = 0.02
- b02 Scribes, Warriors and Kings: The City of Copan and: consensus $7.71 vs ceiling $5.50 (×1.40); P(the listing is a mismatch) = 0.01
- b14 the User Illusion: cutting consciousness down to s: consensus $17 vs ceiling $12 (×1.38); P(the listing is a mismatch) = 0.01
- b20 Le Corbusier Le Grand: consensus $122 vs ceiling $89 (×1.37); P(the listing is a mismatch) = 0.01
- b28 The American Conflict, vol. II: A History of the G: consensus $57 vs ceiling $45 (×1.28); P(the listing is a mismatch) = 0.01
- b18 Ruins of Ancient Rome: the drawings of French arch: consensus $125 vs ceiling $99 (×1.26); P(the listing is a mismatch) = 0.01
- b11 Thomas Heatherwick Making : consensus $15 vs ceiling $12 (×1.26); P(the listing is a mismatch) = 0.01
- b04 Edgar Degas: Life and Work: consensus $27 vs ceiling $22 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.14 | 0.32 | -0.04 | -0.4 | -0.06 | -1.3 | 2.2 |
| haiku55-low | ×1.13 | 0.49 | -0.03 | -0.2 | -0.15 | -2.0 | 1.9 |
| terra61-low | ×1.03 | 0.33 | -0.12 | -1.0 | -0.03 | -0.5 | 1.3 |
| sonnet55-low | ×0.85 | 0.76 | -0.25 | -0.9 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.12 | 0.41 | -0.20 | -1.3 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.05 | 0.21 | +0.01 | +0.1 | +0.00 | +0.1 | 2.6 |
| terra61-medium | ×1.03 | 0.24 | -0.01 | -0.1 | +0.03 | +0.7 | 3.2 |
| haiku55-high | ×1.09 | 0.37 | -0.09 | -0.6 | -0.06 | -0.9 | 2.9 |
| terra61-high | ×1.01 | 0.24 | +0.15 | +1.8 | +0.07 | +1.8 | 5.1 |
| haiku55-xhigh | ×1.10 | 0.35 | -0.16 | -1.2 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×0.85 | 0.21 | -0.06 | -0.7 | +0.03 | +0.9 | 5.8 |
| sol62-high | ×0.87 | 0.18 | +0.04 | +0.5 | +0.01 | +0.4 | 10.3 |
| astra62-high | ×0.83 | 0.23 | +0.10 | +1.2 | +0.12 | **+3.3** | 7.0 |
| bf1_good | **×0.55** | 0.63 | +nan | +nan | +0.21 | +1.1 | — |
| reference | ×1.36 | 0.59 | +0.04 | +0.2 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b30 ×1.25; b09 ×1.25; b16 ×1.25; b19 ×1.25; b23 ×1.25

**Flags**

- b27's BookFinder ceiling ($153) looks like a mismatch (P = 1.00; annotators say $37)
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $1,113)
- many ceilings violated: the LLMs run high, or BookFinder matched cheaper editions
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.3)
- bf1_good is biased ×0.55

## The policy

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | bias | σ | expected loss + cost after |
|---|---|---|---|---|---|
| 0 | (price from the prior) | — | — | — | 6.60 |
| 1 | sol62-high | 0.241 | ×0.87 | 0.18 | 2.25 |
| 2 | sol61-low | 0.061 | ×1.05 | 0.21 | 1.80 |
| 3 | terra61-medium | 0.049 | ×1.03 | 0.24 | 1.60 |
| 4 | luna6-low | 0.023 | ×1.14 | 0.32 | 1.52 |
| 5 | haiku55-high | 0.030 | ×1.09 | 0.37 | 1.47 |
| 6 | astra62-high | 0.429 | ×0.83 | 0.23 | 1.46 |
| 7 | sol62-medium | 0.125 | ×0.85 | 0.21 | 1.43 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- luna6-low: +0.065
- haiku55-high: +0.039
- terra61-medium: +0.107
- sol61-low: +0.154
- sol62-medium: +0.022
- sol62-high: +0.025
- astra62-high: +0.023

### BookFinder-eligible books

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 45% | 78% | 28% | 81% | 100% | 8% | 0% | 0% | 0.137 | 0.34 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 50% | 99% | 69% | 100% | 100% | 42% | 4% | 2% | 0.226 | 0.94 | sol61-low → terra61-medium → luna6-low → haiku55-high |
| $30–$100 | 6% | 100% | 98% | 100% | 100% | 55% | 92% | 21% | 0.544 | 5.75 | sol61-low → luna6-low → terra61-medium → sol62-high → haiku55-high |
| all | 100% | 90% | 52% | 92% | 100% | 28% | 8% | 2% | 0.205 | 0.96 | |

### Pre-1950 books without an ISBN

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | sol62-high | astra62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 14% | 74% | 23% | 87% | 100% | 6% | 0% | 0% | 0.135 | 0.39 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 52% | 99% | 73% | 100% | 100% | 64% | 12% | 6% | 0.289 | 1.50 | sol61-low → terra61-medium → luna6-low → sol62-medium → haiku55-high |
| $30–$100 | 32% | 100% | 100% | 100% | 100% | 56% | 99% | 32% | 0.606 | 4.59 | sol61-low → terra61-medium → luna6-low → sol62-high → haiku55-high |
| $100– | 2% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 0.958 | 9.87 | sol61-low → terra61-medium → luna6-low → sol62-high → sol62-medium → astra62-high → haiku55-high |
| all | 100% | 96% | 75% | 98% | 100% | 54% | 40% | 16% | 0.384 | 2.52 | |

Candidates the menu passed over: haiku55-low ($0.020, σ 0.49), terra61-low ($0.022, σ 0.33), sonnet55-low ($0.018, σ 0.76), haiku55-medium ($0.023, σ 0.41), terra61-high ($0.081, σ 0.24), haiku55-xhigh ($0.066, σ 0.35)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs and scored against its posterior from the sources that policy did not use.

| policy | loss + cost | loss $ | API cost $ | books |
|---|---|---|---|---|
| menu: sol61-low + terra61-medium + sol62-high | 2.10 | 1.91 | 0.193 | 30 |
| menu: sol62-medium | 2.13 | 2.00 | 0.125 | 30 |
| sol62-medium (bias-corrected) | 2.14 | 2.01 | 0.125 | 30 |
| menu: sol62-high | 2.17 | 1.93 | 0.241 | 30 |
| sol62-high (raw) | 2.17 | 1.93 | 0.241 | 30 |
| sol62-high (bias-corrected) | 2.17 | 1.93 | 0.241 | 30 |
| greedy, ≤3 tiers | 2.18 | 1.98 | 0.193 | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.21 | 2.00 | 0.206 | 30 |
| menu: sol61-low + sol62-medium | 2.21 | 2.04 | 0.175 | 30 |
| menu: sol61-low + sol62-high | 2.29 | 2.10 | 0.188 | 30 |
| menu: luna6-low + sol62-medium + sol62-high | 2.33 | 2.13 | 0.207 | 30 |
| menu: sol62-medium + sol62-high | 2.45 | 2.23 | 0.214 | 30 |
| menu: sol61-low + terra61-medium + luna6-low | 2.48 | 2.35 | 0.128 | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 2.58 | 2.36 | 0.220 | 30 |
| terra61-high (bias-corrected) | 2.70 | 2.62 | 0.081 | 30 |
| astra62-high (bias-corrected) | 2.73 | 2.30 | 0.429 | 30 |
| sol62-medium (raw) | 2.74 | 2.62 | 0.125 | 30 |
| terra61-high (raw) | 2.84 | 2.76 | 0.081 | 30 |
| cascade | 2.89 | 2.59 | 0.295 | 30 |
| cascade, then BookFinder ceiling | 3.01 | 2.63 | 0.375 | 30 |
| sol61-low (bias-corrected) | 3.08 | 3.02 | 0.061 | 30 |
| terra61-medium (bias-corrected) | 3.30 | 3.25 | 0.049 | 30 |
| astra62-high (raw) | 3.47 | 3.05 | 0.429 | 30 |
| terra61-low (bias-corrected) | 4.27 | 4.25 | 0.022 | 30 |
| terra61-medium (raw) | 4.30 | 4.25 | 0.049 | 30 |
| fixed routing | 4.31 | 4.21 | 0.100 | 30 |
| sol61-low (raw) | 4.34 | 4.28 | 0.061 | 30 |
| haiku55-xhigh (bias-corrected) | 4.41 | 4.35 | 0.066 | 30 |
| luna6-low (bias-corrected) | 4.45 | 4.43 | 0.023 | 30 |
| haiku55-medium (bias-corrected) | 5.66 | 5.64 | 0.023 | 30 |
| haiku55-high (bias-corrected) | 6.01 | 5.98 | 0.030 | 30 |
| terra61-low (raw) | 6.19 | 6.16 | 0.022 | 30 |
| luna6-low (raw) | 6.22 | 6.20 | 0.023 | 30 |
| haiku55-low (bias-corrected) | 6.40 | 6.38 | 0.020 | 30 |
| haiku55-xhigh (raw) | 6.89 | 6.82 | 0.066 | 30 |
| haiku55-high (raw) | 7.98 | 7.95 | 0.030 | 30 |
| sonnet55-low (bias-corrected) | 9.10 | 9.08 | 0.018 | 30 |
| prior only | 9.12 | 9.12 | 0.000 | 30 |
| haiku55-medium (raw) | 9.29 | 9.27 | 0.023 | 30 |
| haiku55-low (raw) | 10.28 | 10.26 | 0.020 | 30 |
| sonnet55-low (raw) | 11.75 | 11.73 | 0.018 | 30 |

Tiers the greedy menu picked across the 30 folds: luna6-low 30/30, sol61-low 30/30, sol62-high 30/30, astra62-high 30/30, haiku55-high 29/30, terra61-medium 29/30, sol62-medium 23/30, terra61-high 8/30, haiku55-medium 1/30

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | elig. | $4.97 | $5.09 | sol61-low → terra61-medium → luna6-low → haiku55-high | $3.00 | 1.03 | 0.080 |
| b02 | elig. | $6.07 | $7.52 | sol61-low → luna6-low → terra61-medium | $4.00 | 0.81 | 0.080 |
| b03 | elig. | $8.49 | $7.90 | sol61-low → terra61-medium | $3.00 | 0.55 | 0.080 |
| b04 | elig. | $17 | $27 | sol61-low → terra61-medium → luna6-low → sol62-medium → haiku55-high → sol62-high → astra62-high | $13 | 3.89 | 0.080 |
| b05 | elig. | $11 | $8.10 | sol61-low → terra61-medium | $3.00 | 0.89 | 0.080 |
| b06 | elig. | $23 | $27 | sol61-low → terra61-medium → luna6-low → sol62-medium → haiku55-high → sol62-high | $13 | 4.94 | 0.065 |
| b07 | elig. | $25 | $23 | sol61-low → luna6-low → terra61-medium → sol62-medium → haiku55-high | $10 | 1.34 | 0.065 |
| b08 | pre-1950 | $60 | $69 | sol61-low → haiku55-high → sol62-high → luna6-low → terra61-high → terra61-medium → astra62-high | $71 | 8.20 | 0.505 |
| b09 | pre-1950 | $190 | $157 | sol61-low → sol62-medium → terra61-medium → haiku55-high → sol62-high → astra62-high → luna6-low | $155 | 18.81 | 0.495 |
| b10 | pre-1950 | $600 | $226 | sol61-low → sol62-medium → luna6-low → haiku55-high → astra62-high → terra61-high → sol62-high | $260 | 83.83 | 0.485 |
| b11 | elig. | $13 | $15 | sol61-low → terra61-medium → luna6-low → haiku55-high | $7.00 | 0.83 | 0.048 |
| b12 | elig. | $25 | $24 | luna6-low → sol61-low → terra61-medium → sol62-medium → haiku55-high | $11 | 1.64 | 0.048 |
| b13 | elig. | $25 | $16 | sol61-low → terra61-medium → luna6-low → haiku55-high | $7.00 | 0.90 | 0.205 |
| b14 | elig. | $30 | $17 | sol61-low → luna6-low → terra61-medium → haiku55-high → sol62-medium | $8.00 | 0.70 | 0.048 |
| b15 | elig. | $50 | $12 | sol61-low → terra61-medium → luna6-low → haiku55-high | $5.00 | 0.79 | 0.048 |
| b16 | elig. | $70 | $48 | sol61-low → luna6-low → haiku55-high → terra61-high → sol62-high → terra61-medium | $41 | 14.84 | 0.077 |
| b17 | elig. | $82 | $43 | sol61-low → terra61-medium → luna6-low → sol62-high → haiku55-high | $38 | 9.26 | 0.077 |
| b18 | elig. | $100 | $124 | sol61-low → sol62-high → sol62-medium → luna6-low → astra62-high → terra61-medium → haiku55-high | $128 | 28.35 | 0.077 |
| b19 | elig. | $119 | $39 | sol61-low → terra61-medium → sol62-high → luna6-low → haiku55-high → terra61-high | $38 | 3.94 | 0.077 |
| b20 | elig. | $447 | $119 | sol61-low → terra61-medium → sol62-high → astra62-high → haiku55-high → luna6-low → sol62-medium | $117 | 16.74 | 0.077 |
| b21 | pre-1950 | $9.38 | $13 | sol61-low → terra61-medium → luna6-low | $6.00 | 0.48 | 0.157 |
| b22 | pre-1950 | $20 | $21 | sol61-low → luna6-low → terra61-medium → sol62-medium → haiku55-high | $10 | 0.92 | 0.125 |
| b23 | pre-1950 | $23 | $19 | sol61-low → luna6-low → terra61-medium → sol62-medium | $9.00 | 0.82 | 0.110 |
| b24 | pre-1950 | $25 | $16 | sol61-low → luna6-low → terra61-medium → haiku55-high | $8.00 | 0.86 | 0.138 |
| b25 | pre-1950 | $35 | $30 | sol61-low → terra61-medium → luna6-low → sol62-high → haiku55-high → astra62-high | $14 | 11.06 | 0.238 |
| b26 | pre-1950 | $80 | $68 | sol61-low → terra61-medium → sol62-high → sol62-medium → haiku55-high → luna6-low | $65 | 6.33 | 0.396 |
| b27 | pre-1950 | $100 | $37 | sol61-low → terra61-medium → luna6-low → haiku55-high → sol62-medium → sol62-high | $37 | 5.43 | 0.155 |
| b28 | pre-1950 | $112 | $57 | sol61-low → luna6-low → sol62-high → terra61-medium → haiku55-high → sol62-medium | $61 | 10.81 | 0.440 |
| b29 | pre-1950 | $300 | $44 | sol61-low → luna6-low → haiku55-high → terra61-medium → sol62-high → terra61-high | $43 | 4.24 | 0.505 |
| b30 | pre-1950 | $530 | $1,113 | sol61-low → sol62-high → terra61-medium → sol62-medium → astra62-high → luna6-low → haiku55-medium | $1,143 | 358.55 | 0.694 |
