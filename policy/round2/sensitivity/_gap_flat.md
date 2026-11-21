# Cascade policy from 30 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `flat` (mismatch share 0.06). Within-family error correlation ρ = 0.48. Mean LLM bias ×1.93. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1448-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | elig. | $4.97 | $4.36 | $2.68 | $2.40–$3.00 |
| b02 | Scribes, Warriors and Kings: The City of | elig. | $6.07 | $5.50 | $4.01 | $3.58–$4.49 |
| b03 | Christmas in America | elig. | $8.49 | $6.79 | $4.11 | $3.67–$4.61 |
| b04 | Edgar Degas: Life and Work | elig. | $17 | $22 | $14 | $13–$16 |
| b05 | Horizon: A Magazine of the Arts, Summer  | elig. | $11 | $14 | $3.96 | $3.54–$4.43 |
| b06 | The Poetic Home: Designing the 19th-Cent | elig. | $23 | $23 | $14 | $13–$16 |
| b07 | Nature's Palette: A Color Reference Syst | elig. | $25 | $24 | $12 | $10–$13 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $36 | $32–$40 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $82 | $73–$91 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $118 | $105–$132 |
| b11 | Thomas Heatherwick Making  | elig. | $13 | $12 | $7.71 | $6.88–$8.63 |
| b12 | Проблемы теории и практики социализма | elig. | $25 | $25 | $12 | $11–$14 |
| b13 | The Thames and Hudson Manual of Bookbind | elig. | $25 | — | $8.41 | $7.52–$9.42 |
| b14 | the User Illusion: cutting consciousness | elig. | $30 | $12 | $8.85 | $7.90–$9.91 |
| b15 | Sufi: Expressions of the Mystic Quest (A | elig. | $50 | $6.22 | $6.38 | $5.77–$6.97 |
| b16 | Кузьма Сергеевич Петров-Водкин | elig. | $70 | $73 | $24 | $22–$27 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | elig. | $82 | $67 | $21 | $19–$24 |
| b18 | Ruins of Ancient Rome: the drawings of F | elig. | $100 | $99 | $65 | $58–$73 |
| b19 | Chinese Gold, Silver, and Porcelain: the | elig. | $119 | $38 | $20 | $18–$23 |
| b20 | Le Corbusier Le Grand | elig. | $447 | $89 | $63 | $56–$70 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $6.63 | $5.92–$7.42 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $11 | $9.54–$12 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $10 | $8.85–$11 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $8.52 | $7.61–$9.54 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $15 | $14–$17 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $34 | $30–$38 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $19 | $17–$22 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $30 | $27–$33 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $23 | $21–$26 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $572 | $511–$641 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 26 | ×1.66 | 2/26 |
| Good+ without shipping (v2) | 26 | ×1.44 | 7/26 |
| Good+ without shipping (round 1) | 7 | ×1.27 | 3/7 |
| cheapest copy, any condition, incl. shipping | 28 | ×1.61 | 4/28 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.00, range $0.00–$43.
BookFinder has a Good+ ceiling for 26/30 books (16 eligible, 10 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.68; tightest b15 ×0.97, b24 ×1.17, b02 ×1.37, b14 ×1.39.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 1 of 26.
- b30 My Travels in Europe and America, 1893: consensus $572 vs ceiling $28 (×20.47); P(the listing is a mismatch) = 1.00

Learned share of mismatched ceilings: 0.06. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | **×2.19** | 0.31 | -0.04 | -0.4 | -0.06 | -1.2 | 2.2 |
| haiku55-low | **×2.18** | 0.48 | -0.03 | -0.2 | -0.15 | -1.9 | 1.9 |
| terra61-low | **×1.99** | 0.33 | -0.12 | -1.0 | -0.02 | -0.5 | 1.3 |
| sonnet55-low | **×1.63** | 0.76 | -0.25 | -0.9 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | **×2.15** | 0.41 | -0.19 | -1.3 | -0.16 | **-2.4** | 2.1 |
| sol61-low | **×2.02** | 0.20 | +0.01 | +0.2 | +0.00 | +0.1 | 2.6 |
| terra61-medium | **×1.98** | 0.24 | -0.01 | -0.1 | +0.03 | +0.7 | 3.2 |
| haiku55-high | **×2.10** | 0.37 | -0.08 | -0.6 | -0.05 | -0.9 | 2.9 |
| terra61-high | **×1.94** | 0.24 | +0.16 | +1.8 | +0.07 | +1.8 | 5.1 |
| haiku55-xhigh | **×2.11** | 0.35 | -0.15 | -1.2 | -0.06 | -1.1 | 5.6 |
| sol62-medium | **×1.64** | 0.22 | -0.05 | -0.7 | +0.03 | +0.9 | 5.8 |
| sol62-high | **×1.68** | 0.19 | +0.04 | +0.6 | +0.01 | +0.5 | 10.3 |
| astra62-high | **×1.60** | 0.24 | +0.10 | +1.2 | +0.13 | **+3.3** | 7.0 |
| bf1_good | ×1.06 | 0.64 | +nan | +nan | +0.21 | +1.0 | — |
| reference | **×2.62** | 0.59 | +0.04 | +0.2 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b23 ×1.27; b11 ×1.25; b03 ×1.25; b10 ×1.25; b16 ×1.25

**Flags**

- values sit well below the typical ceiling (median ×1.68): the tightest listings, not the typical one, are setting the scale
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $572)
- luna6-low is biased ×2.19
- haiku55-low is biased ×2.18
- terra61-low is biased ×1.99
- sonnet55-low is biased ×1.63
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium is biased ×2.15
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low is biased ×2.02
- terra61-medium is biased ×1.98
- haiku55-high is biased ×2.10
- terra61-high is biased ×1.94
- haiku55-xhigh is biased ×2.11
- sol62-medium is biased ×1.64
- sol62-high is biased ×1.68
- astra62-high is biased ×1.60
- astra62-high's error drifts with value (slope +0.13, z +3.3)
- reference is biased ×2.62

## The policy

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | bias | σ | expected loss + cost after |
|---|---|---|---|---|---|
| 0 | (price from the prior) | — | — | — | 2.54 |
| 1 | sol61-low | 0.061 | ×2.02 | 0.20 | 0.89 |
| 2 | terra61-medium | 0.049 | ×1.98 | 0.24 | 0.75 |
| 3 | luna6-low | 0.023 | ×2.19 | 0.31 | 0.70 |
| 4 | sol62-medium | 0.125 | ×1.64 | 0.22 | 0.67 |
| 5 | haiku55-high | 0.030 | ×2.10 | 0.37 | 0.66 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- luna6-low: +0.030
- haiku55-high: +0.014
- terra61-medium: +0.045
- sol61-low: +0.076
- sol62-medium: +0.024

### BookFinder-eligible books

First call: **luna6-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 81% | 100% | 21% | 48% | 80% | 4% | 0.107 | 0.24 | luna6-low → sol61-low |
| $10–$30 | 19% | 100% | 64% | 100% | 100% | 25% | 0.183 | 0.73 | luna6-low → sol61-low → terra61-medium → haiku55-high |
| $30–$100 | 0% | 100% | 93% | 100% | 100% | 93% | 0.277 | 9.06 | luna6-low → sol61-low → terra61-medium → sol62-medium → haiku55-high |
| all | 100% | 100% | 29% | 58% | 84% | 8% | 0.122 | 0.36 | |

### Pre-1950 books without an ISBN

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | luna6-low | haiku55-high | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 44% | 73% | 22% | 74% | 100% | 6% | 0.128 | 0.32 | sol61-low → terra61-medium → luna6-low |
| $10–$30 | 46% | 99% | 70% | 100% | 100% | 47% | 0.212 | 1.02 | sol61-low → terra61-medium → luna6-low → haiku55-high |
| $30–$100 | 10% | 100% | 97% | 100% | 100% | 100% | 0.287 | 5.83 | sol61-low → terra61-medium → sol62-medium → luna6-low → haiku55-high |
| $100– | 0% | 100% | 100% | 100% | 100% | 100% | 0.288 | 12.14 | sol61-low → sol62-medium → terra61-medium → haiku55-high → luna6-low |
| all | 100% | 88% | 52% | 89% | 100% | 34% | 0.183 | 1.23 | |

Candidates the menu passed over: haiku55-low ($0.020, σ 0.48), terra61-low ($0.022, σ 0.33), sonnet55-low ($0.018, σ 0.76), haiku55-medium ($0.023, σ 0.41), terra61-high ($0.081, σ 0.24), haiku55-xhigh ($0.066, σ 0.35), sol62-high ($0.241, σ 0.19), astra62-high ($0.429, σ 0.24)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs and scored against its posterior from the sources that policy did not use.

| policy | loss + cost | loss $ | API cost $ | books |
|---|---|---|---|---|
| menu: sol61-low + sol62-high | 1.04 | 0.89 | 0.155 | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.04 | 0.92 | 0.121 | 30 |
| menu: sol61-low + sol62-medium | 1.10 | 0.94 | 0.157 | 30 |
| menu: sol62-high | 1.17 | 0.93 | 0.241 | 30 |
| sol62-high (bias-corrected) | 1.17 | 0.93 | 0.241 | 30 |
| cascade | 1.17 | 1.01 | 0.163 | 30 |
| menu: sol62-medium | 1.18 | 1.06 | 0.125 | 30 |
| sol62-medium (bias-corrected) | 1.18 | 1.06 | 0.125 | 30 |
| terra61-high (bias-corrected) | 1.19 | 1.11 | 0.081 | 30 |
| menu: luna6-low + sol62-medium + sol62-high | 1.23 | 1.06 | 0.161 | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.23 | 1.06 | 0.169 | 30 |
| menu: sol62-medium + sol62-high | 1.26 | 1.11 | 0.148 | 30 |
| cascade, then BookFinder ceiling | 1.26 | 1.02 | 0.243 | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.27 | 1.12 | 0.148 | 30 |
| greedy, ≤3 tiers | 1.32 | 1.19 | 0.122 | 30 |
| menu: sol61-low + terra61-medium + luna6-low | 1.34 | 1.22 | 0.122 | 30 |
| sol61-low (bias-corrected) | 1.41 | 1.35 | 0.061 | 30 |
| terra61-medium (bias-corrected) | 1.53 | 1.48 | 0.049 | 30 |
| astra62-high (bias-corrected) | 1.54 | 1.11 | 0.429 | 30 |
| terra61-low (bias-corrected) | 1.94 | 1.92 | 0.022 | 30 |
| haiku55-xhigh (bias-corrected) | 2.02 | 1.95 | 0.066 | 30 |
| luna6-low (bias-corrected) | 2.16 | 2.14 | 0.023 | 30 |
| haiku55-high (bias-corrected) | 2.19 | 2.16 | 0.030 | 30 |
| haiku55-medium (bias-corrected) | 2.53 | 2.51 | 0.023 | 30 |
| haiku55-low (bias-corrected) | 3.05 | 3.03 | 0.020 | 30 |
| fixed routing | 3.81 | 3.71 | 0.100 | 30 |
| sonnet55-low (bias-corrected) | 4.15 | 4.14 | 0.018 | 30 |
| prior only | 4.43 | 4.43 | 0.000 | 30 |
| sol62-medium (raw) | 5.27 | 5.15 | 0.125 | 30 |
| sol62-high (raw) | 5.40 | 5.16 | 0.241 | 30 |
| astra62-high (raw) | 5.71 | 5.28 | 0.429 | 30 |
| terra61-high (raw) | 7.75 | 7.67 | 0.081 | 30 |
| terra61-medium (raw) | 9.30 | 9.25 | 0.049 | 30 |
| sol61-low (raw) | 9.57 | 9.51 | 0.061 | 30 |
| terra61-low (raw) | 10.73 | 10.71 | 0.022 | 30 |
| luna6-low (raw) | 10.99 | 10.97 | 0.023 | 30 |
| sonnet55-low (raw) | 11.41 | 11.39 | 0.018 | 30 |
| haiku55-xhigh (raw) | 11.88 | 11.81 | 0.066 | 30 |
| haiku55-medium (raw) | 12.52 | 12.50 | 0.023 | 30 |
| haiku55-high (raw) | 12.66 | 12.63 | 0.030 | 30 |
| haiku55-low (raw) | 13.60 | 13.58 | 0.020 | 30 |

Tiers the greedy menu picked across the 30 folds: luna6-low 30/30, sol61-low 30/30, haiku55-high 29/30, terra61-medium 29/30, sol62-medium 23/30, sol62-high 7/30, terra61-high 1/30, haiku55-medium 1/30

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | elig. | $4.97 | $2.68 | luna6-low → sol61-low | $1.00 | 0.00 | 0.080 |
| b02 | elig. | $6.07 | $4.01 | luna6-low → sol61-low | $2.00 | 0.64 | 0.080 |
| b03 | elig. | $8.49 | $4.11 | luna6-low → sol61-low → terra61-medium | $1.00 | 0.77 | 0.080 |
| b04 | elig. | $17 | $14 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $7.00 | 0.95 | 0.080 |
| b05 | elig. | $11 | $3.96 | luna6-low → sol61-low → terra61-medium | $1.00 | 0.65 | 0.080 |
| b06 | elig. | $23 | $14 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $7.00 | 0.64 | 0.065 |
| b07 | elig. | $25 | $12 | luna6-low → sol61-low → terra61-medium | $5.00 | 0.56 | 0.065 |
| b08 | pre-1950 | $60 | $36 | luna6-low → sol61-low → sol62-medium → terra61-medium | $33 | 6.55 | 0.505 |
| b09 | pre-1950 | $190 | $82 | sol61-low → terra61-medium → sol62-medium → haiku55-high → luna6-low | $82 | 7.83 | 0.495 |
| b10 | pre-1950 | $600 | $118 | sol61-low → sol62-medium → terra61-high → haiku55-high → luna6-low | $114 | 11.93 | 0.485 |
| b11 | elig. | $13 | $7.71 | luna6-low → sol61-low → terra61-medium → haiku55-high | $4.00 | 0.92 | 0.048 |
| b12 | elig. | $25 | $12 | luna6-low → sol61-low → terra61-medium → haiku55-high | $5.00 | 0.85 | 0.048 |
| b13 | elig. | $25 | $8.41 | luna6-low → sol61-low → terra61-medium | $4.00 | 0.32 | 0.205 |
| b14 | elig. | $30 | $8.85 | luna6-low → sol61-low → terra61-medium | $4.00 | 0.30 | 0.048 |
| b15 | elig. | $50 | $6.38 | luna6-low → sol61-low | $3.00 | 0.10 | 0.048 |
| b16 | elig. | $70 | $24 | luna6-low → sol61-low → terra61-medium → sol62-high → haiku55-high | $11 | 1.18 | 0.077 |
| b17 | elig. | $82 | $21 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $9.00 | 2.10 | 0.077 |
| b18 | elig. | $100 | $65 | luna6-low → sol61-low → sol62-medium → terra61-medium → haiku55-high | $66 | 7.80 | 0.077 |
| b19 | elig. | $119 | $20 | luna6-low → sol61-low → terra61-medium → haiku55-high | $10 | 1.12 | 0.077 |
| b20 | elig. | $447 | $63 | luna6-low → terra61-medium → haiku55-high → sol62-medium → sol61-low | $57 | 8.37 | 0.077 |
| b21 | pre-1950 | $9.38 | $6.63 | sol61-low → terra61-medium → luna6-low | $3.00 | 0.24 | 0.157 |
| b22 | pre-1950 | $20 | $11 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $5.00 | 0.43 | 0.125 |
| b23 | pre-1950 | $23 | $10 | luna6-low → sol61-low → terra61-medium → haiku55-high → sol62-medium | $4.00 | 0.48 | 0.110 |
| b24 | pre-1950 | $25 | $8.52 | sol61-low → terra61-medium → luna6-low | $4.00 | 0.30 | 0.138 |
| b25 | pre-1950 | $35 | $15 | luna6-low → sol61-low → terra61-medium → haiku55-high | $8.00 | 1.08 | 0.238 |
| b26 | pre-1950 | $80 | $34 | luna6-low → sol61-low → terra61-medium → sol62-medium → haiku55-high | $33 | 6.52 | 0.396 |
| b27 | pre-1950 | $100 | $19 | luna6-low → sol61-low → terra61-medium → sol62-medium → haiku55-high | $9.00 | 0.91 | 0.155 |
| b28 | pre-1950 | $112 | $30 | luna6-low → sol61-low → sol62-medium → terra61-medium → haiku55-high | $32 | 17.63 | 0.440 |
| b29 | pre-1950 | $300 | $23 | luna6-low → sol61-low → terra61-medium → sol62-medium | $11 | 1.04 | 0.505 |
| b30 | pre-1950 | $530 | $572 | luna6-low → sol61-low → sol62-medium → terra61-medium → haiku55-medium | $514 | 85.47 | 0.694 |
