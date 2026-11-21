# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `flat` (mismatch share 0.02). Within-family error correlation ρ = 0.45. Mean LLM bias ×5.18. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $0.98 | $0.89–$1.07 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $1.43 | $1.31–$1.56 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $1.51 | $1.38–$1.67 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $5.22 | $4.78–$5.70 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $1.47 | $1.33–$1.60 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $5.49 | $5.03–$6.07 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $4.38 | $4.01–$4.84 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $13 | $12–$14 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $29 | $26–$32 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $43 | $38–$47 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $2.79 | $2.55–$3.04 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $4.97 | $4.55–$5.49 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $3.20 | $2.93–$3.54 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $3.41 | $3.12–$3.72 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $2.55 | $2.34–$2.79 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $9.78 | $8.85–$11 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $7.90 | $7.24–$8.74 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $25 | $23–$28 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $7.80 | $7.06–$8.52 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $24 | $22–$26 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $2.37 | $2.14–$2.62 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $3.81 | $3.45–$4.22 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $3.67 | $3.32–$4.01 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $3.04 | $2.75–$3.32 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $5.63 | $5.09–$6.23 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $13 | $12–$14 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $7.24 | $6.63–$8.00 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $12 | $11–$13 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $8.41 | $7.61–$9.30 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $207 | $187–$229 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $0.92 | $0.83–$1.03 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $1.11 | $1.00–$1.25 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $2.31 | $2.04–$2.58 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $1.43 | $1.28–$1.58 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $1.54 | $1.38–$1.75 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $1.19 | $1.06–$1.33 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $3.96 | $3.54–$4.43 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $1.30 | $1.14–$1.45 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $4.38 | $3.91–$4.90 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $3.04 | $2.72–$3.45 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $2.86 | $2.55–$3.20 |
| b42 | Egon Schiele | modern | $15 | $24 | $1.54 | $1.38–$1.73 |
| b43 | Modern Painting | modern | $40 | $22 | $5.03 | $4.49–$5.63 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $6.71 | $5.99–$7.52 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $3.24 | $2.89–$3.63 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $4.66 | $4.11–$5.22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $6.71 | $5.99–$7.42 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $2.17 | $1.94–$2.46 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $5.29 | $4.72–$5.99 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $13 | $11–$14 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $6.80 | $6.07–$7.61 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $9.42 | $8.41–$11 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $8.74 | $7.90–$9.78 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $4.43 | $4.06–$4.84 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $22 | $20–$25 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $6.97 | $6.15–$7.80 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $7.06 | $6.30–$7.90 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $11 | $9.66–$12 |
| b59 | Night Walk | modern | $150 | — | $16 | $14–$17 |
| b60 | Moonlight | ISBN | $150 | $49 | $24 | $22–$27 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $4.27 | $3.81–$4.78 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $30 | $26–$33 |
| b63 | the Double Helix | modern | $110 | $9.91 | $7.80 | $6.97–$8.85 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $22 | $20–$24 |
| b65 | a President's Odyssey | modern | $250 | $11 | $10 | $9.30–$12 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $2.86 | $2.55–$3.20 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $2.89 | $2.58–$3.24 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $4.97 | $4.43–$5.56 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $1.86 | $1.67–$2.09 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $8.00 | $7.15–$9.07 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $12 | $10–$13 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $9.78 | $8.74–$11 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $13 | $12–$15 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $9.66 | $8.63–$11 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $3.81 | $3.41–$4.27 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $8.63 | $7.71–$9.66 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $30 | $27–$33 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $14 | $12–$16 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $16 | $14–$18 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $28 | $25–$31 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $43 | $38–$48 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $26 | $24–$30 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $35 | $31–$39 |
| b84 | Katooticut | pre-1950 | $200 | — | $22 | $20–$25 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $16 | $14–$18 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $11 | $9.54–$12 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $11 | $9.91–$12 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $36 | $32–$40 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $54 | $48–$60 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $101 | $90–$113 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×4.74 | 2/78 |
| Good+ without shipping (v2) | 78 | ×3.64 | 6/78 |
| Good+ without shipping (round 1) | 7 | ×3.42 | 0/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×4.22 | 2/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×4.75; tightest b54 ×0.90, b65 ×1.10, b63 ×1.27, b87 ×1.98.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 1 of 78.
- b30 My Travels in Europe and America, 1893: consensus $207 vs ceiling $28 (×7.40); P(the listing is a mismatch) = 1.00

Learned share of mismatched ceilings: 0.02. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | **×5.86** | 0.32 | -0.01 | -0.1 | -0.07 | -1.3 | 2.2 |
| haiku55-low | **×5.84** | 0.49 | +0.01 | +0.0 | -0.16 | -2.0 | 1.9 |
| terra61-low | **×5.34** | 0.32 | -0.08 | -0.7 | -0.03 | -0.5 | 1.3 |
| sonnet55-low | **×4.37** | 0.77 | -0.21 | -0.8 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | **×5.76** | 0.42 | -0.16 | -1.0 | -0.16 | **-2.4** | 2.1 |
| sol61-low | **×5.31** | 0.19 | +0.09 | **+2.4** | +0.02 | +1.0 | 2.6 |
| terra61-medium | **×5.28** | 0.18 | +0.01 | +0.4 | +0.02 | +0.9 | 3.1 |
| haiku55-high | **×5.62** | 0.38 | -0.05 | -0.3 | -0.06 | -1.0 | 2.9 |
| terra61-high | **×5.20** | 0.24 | +0.19 | **+2.2** | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | **×5.66** | 0.35 | -0.12 | -0.9 | -0.06 | -1.1 | 5.6 |
| sol62-medium | **×4.57** | 0.18 | -0.01 | -0.1 | +0.03 | +1.8 | 5.8 |
| sol62-high | **×4.60** | 0.20 | +0.11 | **+2.6** | +0.03 | +1.7 | 10.4 |
| astra62-high | **×4.29** | 0.23 | +0.14 | +1.6 | +0.12 | **+3.2** | 7.0 |
| bf1_good | **×2.86** | 0.63 | +nan | +nan | +0.17 | +0.9 | — |
| reference | **×6.97** | 0.55 | +0.00 | +0.0 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b81 ×1.27; b82 ×1.27; b40 ×1.27; b48 ×1.27; b35 ×1.27

**Flags**

- values sit well below the typical ceiling (median ×4.75): the tightest listings, not the typical one, are setting the scale
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $207)
- luna6-low is biased ×5.86
- haiku55-low is biased ×5.84
- terra61-low is biased ×5.34
- sonnet55-low is biased ×4.37
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium is biased ×5.76
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low is biased ×5.31
- sol61-low errs differently on pre-1950 books (+0.09 log, z +2.4)
- terra61-medium is biased ×5.28
- haiku55-high is biased ×5.62
- terra61-high is biased ×5.20
- terra61-high errs differently on pre-1950 books (+0.19 log, z +2.2)
- haiku55-xhigh is biased ×5.66
- sol62-medium is biased ×4.57
- sol62-high is biased ×4.60
- sol62-high errs differently on pre-1950 books (+0.11 log, z +2.6)
- astra62-high is biased ×4.29
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- bf1_good is biased ×2.86
- reference is biased ×6.97

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×5.28, σ 0.18 | ×5.06, σ 0.17 | ×5.55, σ 0.16 | ×5.31, σ 0.19 |
| terra61-medium | ×5.26, σ 0.17 | ×5.25, σ 0.18 | ×5.31, σ 0.15 | ×5.28, σ 0.18 |
| sol62-medium | ×4.49, σ 0.15 | ×4.64, σ 0.15 | ×4.56, σ 0.20 | ×4.57, σ 0.18 |
| sol62-high | ×4.51, σ 0.15 | ×4.39, σ 0.18 | ×4.85, σ 0.20 | ×4.60, σ 0.20 |
| value prior (median, spread) | $2, ×1.9 | $2, ×1.8 | $4, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 98% of ISBN books, 86% of no ISBN, 1950+ or undated books, 75% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 0.52 |
| 1 | terra61-medium | 0.048 | 0.19 |
| 2 | sol61-low | 0.063 | 0.17 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.042
- sol61-low: +0.021

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|
| $0.00–$10 | 99% | 100% | 11% | 0.055 | 0.06 | terra61-medium |
| $10–$30 | 1% | 100% | 100% | 0.111 | 0.57 | terra61-medium → sol61-low |
| all | 100% | 100% | 12% | 0.056 | 0.06 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|
| $0.00–$10 | 99% | 100% | 19% | 0.060 | 0.08 | terra61-medium |
| $10–$30 | 1% | 100% | 100% | 0.111 | 0.62 | terra61-medium → sol61-low |
| all | 100% | 100% | 20% | 0.061 | 0.09 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|
| $0.00–$10 | 85% | 100% | 31% | 0.068 | 0.15 | terra61-medium |
| $10–$30 | 15% | 100% | 100% | 0.111 | 0.79 | terra61-medium → sol61-low |
| $30–$100 | 1% | 100% | 100% | 0.111 | 7.13 | terra61-medium → sol61-low |
| all | 100% | 100% | 41% | 0.074 | 0.29 | |

Candidates the menu passed over: sol62-medium ($0.131), sol62-high ($0.260)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 0.20 | — | 0.13 | 0.071 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 0.20 | +0.00 ± 0.00 | 0.13 | 0.070 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 0.21 | +0.01 ± 0.01 | 0.14 | 0.068 | 0% | 90 |
| cascade | 0.21 | +0.02 ± 0.01 | 0.15 | 0.064 | 0% | 90 |
| greedy, ≤3 tiers | 0.21 | +0.02 ± 0.01 | 0.15 | 0.064 | 0% | 90 |
| menu: sol61-low + terra61-medium | 0.21 | +0.02 ± 0.01 | 0.15 | 0.064 | 0% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 0.23 | +0.04 ± 0.02 | 0.17 | 0.066 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 0.24 | +0.04 ± 0.02 | 0.17 | 0.065 | 0% | 90 |
| menu: terra61-medium + sol62-high | 0.25 | +0.05 ± 0.03 | 0.20 | 0.052 | 0% | 90 |
| menu: terra61-medium | 0.27 | +0.07 ± 0.03 | 0.22 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 0.27 | +0.07 ± 0.03 | 0.22 | 0.048 | 0% | 90 |
| menu: sol61-low + sol62-high | 0.28 | +0.08 ± 0.04 | 0.21 | 0.067 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 0.28 | +0.08 ± 0.04 | 0.19 | 0.089 | 0% | 90 |
| menu: sol61-low + sol62-medium | 0.29 | +0.10 ± 0.04 | 0.21 | 0.087 | 0% | 90 |
| cascade, then BookFinder ceiling | 0.29 | +0.10 ± 0.01 | 0.15 | 0.146 | 100% | 90 |
| menu: sol61-low | 0.31 | +0.11 ± 0.05 | 0.24 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 0.31 | +0.11 ± 0.05 | 0.24 | 0.063 | 0% | 90 |
| menu: sol62-medium + sol62-high | 0.37 | +0.17 ± 0.04 | 0.24 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 0.37 | +0.18 ± 0.04 | 0.24 | 0.131 | 0% | 90 |
| menu: sol62-medium | 0.40 | +0.20 ± 0.05 | 0.27 | 0.127 | 0% | 90 |
| sol62-high (bias-corrected) | 0.49 | +0.30 ± 0.03 | 0.23 | 0.260 | 0% | 90 |
| menu: sol62-high | 0.53 | +0.33 ± 0.07 | 0.44 | 0.083 | 0% | 90 |
| prior only | 0.96 | +0.76 ± 0.22 | 0.96 | 0.000 | 0% | 90 |
| bookfinder alone (prior on a miss) | 1.04 | +0.84 ± 0.22 | 0.96 | 0.081 | 100% | 90 |
| fixed routing | 8.64 | +8.45 ± 1.71 | 8.54 | 0.105 | 84% | 90 |
| sol62-high (raw) | 9.34 | +9.15 ± 1.46 | 9.08 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 9.44 | +9.24 ± 1.57 | 9.31 | 0.131 | 0% | 90 |
| terra61-medium (raw) | 11.96 | +11.77 ± 1.88 | 11.92 | 0.048 | 0% | 90 |
| sol61-low (raw) | 12.65 | +12.45 ± 1.98 | 12.59 | 0.063 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: terra61-medium | 0.33 | — | 0.28 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 0.33 | +0.00 ± 0.00 | 0.28 | 0.050 | 0% | 30 |
| cascade | 0.35 | +0.02 ± 0.01 | 0.28 | 0.069 | 0% | 30 |
| greedy, ≤3 tiers | 0.35 | +0.02 ± 0.01 | 0.28 | 0.069 | 0% | 30 |
| menu: sol61-low + terra61-medium | 0.35 | +0.02 ± 0.01 | 0.28 | 0.069 | 0% | 30 |
| menu: terra61-medium + sol62-high | 0.36 | +0.03 ± 0.03 | 0.30 | 0.053 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 0.36 | +0.03 ± 0.06 | 0.29 | 0.077 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 0.36 | +0.03 ± 0.06 | 0.29 | 0.078 | 0% | 30 |
| menu: sol61-low | 0.37 | +0.03 ± 0.09 | 0.30 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 0.37 | +0.03 ± 0.09 | 0.30 | 0.062 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 0.37 | +0.04 ± 0.03 | 0.30 | 0.072 | 0% | 30 |
| terra61-low (bias-corrected) | 0.38 | +0.05 ± 0.08 | 0.36 | 0.022 | 0% | 30 |
| menu: sol61-low + sol62-high | 0.39 | +0.06 ± 0.09 | 0.32 | 0.065 | 0% | 30 |
| terra61-high (bias-corrected) | 0.39 | +0.06 ± 0.06 | 0.31 | 0.083 | 0% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 0.41 | +0.07 ± 0.06 | 0.34 | 0.066 | 0% | 30 |
| menu: terra61-medium + sol62-medium | 0.42 | +0.08 ± 0.07 | 0.35 | 0.065 | 0% | 30 |
| cascade, then BookFinder ceiling | 0.43 | +0.10 ± 0.01 | 0.28 | 0.152 | 100% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 0.44 | +0.10 ± 0.10 | 0.36 | 0.079 | 0% | 30 |
| luna6-low (bias-corrected) | 0.44 | +0.11 ± 0.15 | 0.42 | 0.023 | 0% | 30 |
| menu: sol61-low + sol62-medium | 0.45 | +0.12 ± 0.11 | 0.37 | 0.077 | 0% | 30 |
| haiku55-xhigh (bias-corrected) | 0.52 | +0.18 ± 0.14 | 0.45 | 0.068 | 0% | 30 |
| menu: sol62-high | 0.52 | +0.19 ± 0.11 | 0.44 | 0.085 | 0% | 30 |
| sol62-high (bias-corrected) | 0.53 | +0.19 ± 0.04 | 0.28 | 0.244 | 0% | 30 |
| sol62-medium (bias-corrected) | 0.55 | +0.21 ± 0.15 | 0.42 | 0.127 | 0% | 30 |
| haiku55-high (bias-corrected) | 0.56 | +0.23 ± 0.17 | 0.54 | 0.029 | 0% | 30 |
| haiku55-medium (bias-corrected) | 0.57 | +0.23 ± 0.22 | 0.54 | 0.023 | 0% | 30 |
| menu: sol62-medium + sol62-high | 0.58 | +0.25 ± 0.14 | 0.46 | 0.119 | 0% | 30 |
| menu: sol62-medium | 0.61 | +0.28 ± 0.16 | 0.49 | 0.117 | 0% | 30 |
| haiku55-low (bias-corrected) | 0.65 | +0.31 ± 0.26 | 0.63 | 0.020 | 0% | 30 |
| astra62-high (bias-corrected) | 0.79 | +0.46 ± 0.12 | 0.36 | 0.425 | 0% | 30 |
| prior only | 0.89 | +0.56 ± 0.34 | 0.89 | 0.000 | 0% | 30 |
| sonnet55-low (bias-corrected) | 0.96 | +0.63 ± 0.34 | 0.94 | 0.018 | 0% | 30 |
| bookfinder alone (prior on a miss) | 0.97 | +0.64 ± 0.34 | 0.89 | 0.082 | 100% | 30 |
| fixed routing | 6.87 | +6.54 ± 2.46 | 6.77 | 0.101 | 79% | 30 |
| sol62-medium (raw) | 8.94 | +8.61 ± 2.99 | 8.81 | 0.127 | 0% | 30 |
| sol62-high (raw) | 9.00 | +8.67 ± 2.49 | 8.75 | 0.244 | 0% | 30 |
| astra62-high (raw) | 9.31 | +8.98 ± 3.05 | 8.89 | 0.425 | 0% | 30 |
| terra61-high (raw) | 11.59 | +11.26 ± 3.38 | 11.51 | 0.083 | 0% | 30 |
| terra61-medium (raw) | 13.01 | +12.68 ± 3.51 | 12.96 | 0.050 | 0% | 30 |
| sol61-low (raw) | 13.08 | +12.75 ± 3.32 | 13.02 | 0.062 | 0% | 30 |
| sonnet55-low (raw) | 13.71 | +13.38 ± 3.41 | 13.69 | 0.018 | 0% | 30 |
| terra61-low (raw) | 13.75 | +13.41 ± 3.78 | 13.72 | 0.022 | 0% | 30 |
| luna6-low (raw) | 14.02 | +13.68 ± 3.42 | 13.99 | 0.023 | 0% | 30 |
| haiku55-xhigh (raw) | 15.27 | +14.94 ± 3.98 | 15.20 | 0.068 | 0% | 30 |
| haiku55-low (raw) | 15.63 | +15.30 ± 3.69 | 15.61 | 0.020 | 0% | 30 |
| haiku55-high (raw) | 15.83 | +15.50 ± 4.59 | 15.81 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 15.89 | +15.55 ± 3.97 | 15.86 | 0.023 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium + sol62-medium | 0.32 | — | 0.25 | 0.070 | 0% | 90 |
| cascade | 0.32 | +0.00 ± 0.02 | 0.25 | 0.064 | 0% | 90 |
| greedy, ≤3 tiers | 0.32 | +0.00 ± 0.02 | 0.25 | 0.064 | 0% | 90 |
| menu: sol61-low + terra61-medium | 0.32 | +0.00 ± 0.02 | 0.25 | 0.064 | 0% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 0.33 | +0.01 ± 0.05 | 0.26 | 0.066 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 0.33 | +0.01 ± 0.05 | 0.27 | 0.065 | 0% | 90 |
| menu: terra61-medium + sol62-high | 0.33 | +0.01 ± 0.05 | 0.28 | 0.052 | 0% | 90 |
| menu: terra61-medium | 0.34 | +0.02 ± 0.05 | 0.29 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 0.34 | +0.02 ± 0.05 | 0.29 | 0.048 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 0.35 | +0.03 ± 0.02 | 0.28 | 0.071 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 0.35 | +0.04 ± 0.02 | 0.28 | 0.068 | 0% | 90 |
| menu: sol61-low + sol62-high | 0.36 | +0.05 ± 0.06 | 0.30 | 0.067 | 0% | 90 |
| menu: sol61-low | 0.38 | +0.06 ± 0.07 | 0.32 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 0.38 | +0.06 ± 0.07 | 0.32 | 0.063 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 0.38 | +0.06 ± 0.06 | 0.29 | 0.089 | 0% | 90 |
| menu: sol61-low + sol62-medium | 0.39 | +0.07 ± 0.06 | 0.30 | 0.087 | 0% | 90 |
| sol62-medium (bias-corrected) | 0.40 | +0.08 ± 0.04 | 0.27 | 0.131 | 0% | 90 |
| cascade, then BookFinder ceiling | 0.40 | +0.08 ± 0.02 | 0.26 | 0.146 | 100% | 90 |
| menu: sol62-medium + sol62-high | 0.41 | +0.10 ± 0.04 | 0.28 | 0.131 | 0% | 90 |
| menu: sol62-medium | 0.42 | +0.10 ± 0.05 | 0.29 | 0.127 | 0% | 90 |
| sol62-high (bias-corrected) | 0.52 | +0.21 ± 0.03 | 0.26 | 0.260 | 0% | 90 |
| menu: sol62-high | 0.55 | +0.23 ± 0.06 | 0.46 | 0.083 | 0% | 90 |
| prior only | 0.96 | +0.64 ± 0.19 | 0.96 | 0.000 | 0% | 90 |
| bookfinder alone (prior on a miss) | 1.04 | +0.72 ± 0.19 | 0.96 | 0.081 | 100% | 90 |
| fixed routing | 8.67 | +8.35 ± 1.70 | 8.56 | 0.105 | 84% | 90 |
| sol62-high (raw) | 9.35 | +9.03 ± 1.44 | 9.09 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 9.45 | +9.13 ± 1.55 | 9.32 | 0.131 | 0% | 90 |
| terra61-medium (raw) | 11.94 | +11.62 ± 1.85 | 11.89 | 0.048 | 0% | 90 |
| sol61-low (raw) | 12.69 | +12.38 ± 1.98 | 12.63 | 0.063 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90

## Selection

All 15 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 15 qualify.

**Selected: menu: sol61-low + terra61-medium + sol62-medium** (API 7.0¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium + sol62-medium** | +0.00 ± 0.00 | +0.03 ± 0.06 | best | 0.5 | 7.0 | yes |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | best | +0.03 ± 0.06 | +0.03 ± 0.02 | 1.3 | 7.1 | no |
| menu: sol61-low + terra61-medium | +0.02 ± 0.01 | +0.02 ± 0.01 | +0.00 ± 0.02 | 1.4 | 6.4 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.01 ± 0.01 | +0.04 ± 0.03 | +0.04 ± 0.02 | 1.5 | 6.8 | no |
| menu: terra61-medium + sol62-medium + sol62-high | +0.04 ± 0.02 | +0.07 ± 0.06 | +0.01 ± 0.05 | 1.5 | 6.6 | no |
| menu: terra61-medium + sol62-high | +0.05 ± 0.03 | +0.03 ± 0.03 | +0.01 ± 0.05 | 1.7 | 5.2 | no |
| menu: terra61-medium + sol62-medium | +0.04 ± 0.02 | +0.08 ± 0.07 | +0.01 ± 0.05 | 1.7 | 6.5 | no |
| menu: sol61-low + sol62-high | +0.08 ± 0.04 | +0.06 ± 0.09 | +0.05 ± 0.06 | 2.0 | 6.7 | no |
| menu: terra61-medium | +0.07 ± 0.03 | best | +0.02 ± 0.05 | 2.1 | 4.8 | no |
| menu: sol61-low | +0.11 ± 0.05 | +0.03 ± 0.09 | +0.06 ± 0.07 | 2.2 | 6.3 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.08 ± 0.04 | +0.10 ± 0.10 | +0.06 ± 0.06 | 2.3 | 8.9 | no |
| menu: sol61-low + sol62-medium | +0.10 ± 0.04 | +0.12 ± 0.11 | +0.07 ± 0.06 | 2.5 | 8.7 | no |
| menu: sol62-medium | +0.20 ± 0.05 | +0.28 ± 0.16 | +0.10 ± 0.05 | 3.9 | 12.7 | no |
| menu: sol62-medium + sol62-high | +0.17 ± 0.04 | +0.25 ± 0.14 | +0.10 ± 0.04 | 4.3 | 13.1 | no |
| menu: sol62-high | +0.33 ± 0.07 | +0.19 ± 0.11 | +0.23 ± 0.06 | 4.7 | 8.3 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $0.98 | terra61-medium | $1.00 | 0.00 | 0.080 |
| b02 | ISBN | $6.07 | $1.43 | terra61-medium | $1.00 | 0.00 | 0.080 |
| b03 | modern | $8.49 | $1.51 | terra61-medium | $1.00 | 0.00 | 0.080 |
| b04 | ISBN | $17 | $5.22 | terra61-medium | $2.00 | 0.03 | 0.080 |
| b05 | modern | $11 | $1.47 | terra61-medium | $1.00 | 0.00 | 0.080 |
| b06 | ISBN | $23 | $5.49 | terra61-medium → sol61-low | $2.00 | 0.11 | 0.065 |
| b07 | modern | $25 | $4.38 | terra61-medium → sol61-low | $2.00 | 0.09 | 0.065 |
| b08 | pre-1950 | $60 | $13 | terra61-medium → sol61-low | $6.00 | 0.35 | 0.505 |
| b09 | pre-1950 | $190 | $29 | terra61-medium → sol61-low | $14 | 7.42 | 0.495 |
| b10 | pre-1950 | $600 | $43 | terra61-medium → sol61-low | $45 | 3.65 | 0.485 |
| b11 | ISBN | $13 | $2.79 | terra61-medium | $1.00 | 0.00 | 0.048 |
| b12 | ISBN | $25 | $4.97 | terra61-medium → sol61-low | $3.00 | 1.00 | 0.048 |
| b13 | modern | $25 | $3.20 | terra61-medium → sol61-low | $1.00 | 0.00 | 0.205 |
| b14 | ISBN | $30 | $3.41 | terra61-medium | $1.00 | 0.01 | 0.048 |
| b15 | ISBN | $50 | $2.55 | terra61-medium | $1.00 | 0.00 | 0.048 |
| b16 | modern | $70 | $9.78 | terra61-medium → sol61-low | $6.00 | 1.82 | 0.077 |
| b17 | modern | $82 | $7.90 | terra61-medium → sol61-low | $3.00 | 0.50 | 0.077 |
| b18 | ISBN | $100 | $25 | terra61-medium → sol61-low | $13 | 1.14 | 0.077 |
| b19 | modern | $119 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.37 | 0.077 |
| b20 | modern | $447 | $24 | terra61-medium → sol61-low | $9.00 | 2.48 | 0.077 |
| b21 | pre-1950 | $9.38 | $2.37 | terra61-medium | $1.00 | 0.00 | 0.157 |
| b22 | pre-1950 | $20 | $3.81 | terra61-medium → sol61-low | $1.00 | 0.33 | 0.125 |
| b23 | pre-1950 | $23 | $3.67 | terra61-medium → sol61-low | $1.00 | 0.10 | 0.110 |
| b24 | pre-1950 | $25 | $3.04 | terra61-medium | $1.00 | 0.00 | 0.138 |
| b25 | pre-1950 | $35 | $5.63 | terra61-medium → sol61-low | $2.00 | 0.22 | 0.238 |
| b26 | pre-1950 | $80 | $13 | terra61-medium → sol61-low | $6.00 | 0.39 | 0.396 |
| b27 | pre-1950 | $100 | $7.24 | terra61-medium → sol61-low | $4.00 | 0.86 | 0.155 |
| b28 | pre-1950 | $112 | $12 | terra61-medium → sol61-low | $7.00 | 1.26 | 0.440 |
| b29 | pre-1950 | $300 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.19 | 0.505 |
| b30 | pre-1950 | $530 | $207 | terra61-medium → sol61-low | $190 | 23.75 | 0.694 |
| b31 | ISBN | $4.89 | $0.92 | terra61-medium | $1.00 | 0.00 | 0.052 |
| b32 | ISBN | $2.51 | $1.11 | terra61-medium | $1.00 | 0.00 | 0.052 |
| b33 | modern | $8.78 | $2.31 | terra61-medium | $1.00 | 0.00 | 0.052 |
| b34 | ISBN | $8.42 | $1.43 | terra61-medium | $1.00 | 0.00 | 0.052 |
| b35 | modern | $7.00 | $1.54 | terra61-medium | $1.00 | 0.00 | 0.052 |
| b36 | ISBN | $7.97 | $1.19 | terra61-medium | $1.00 | 0.00 | 0.109 |
| b37 | ISBN | $11 | $3.96 | terra61-medium | $1.00 | 0.43 | 0.109 |
| b38 | modern | $10 | $1.30 | terra61-medium | $1.00 | 0.00 | 0.239 |
| b39 | modern | $11 | $4.38 | terra61-medium → sol61-low | $2.00 | 0.17 | 0.109 |
| b40 | modern | $12 | $3.04 | terra61-medium | $1.00 | 0.00 | 0.109 |
| b41 | ISBN | $15 | $2.86 | terra61-medium | $1.00 | 0.00 | 0.101 |
| b42 | modern | $15 | $1.54 | terra61-medium | $1.00 | 0.00 | 0.101 |
| b43 | modern | $40 | $5.03 | terra61-medium → sol61-low | $2.00 | 0.03 | 0.101 |
| b44 | modern | $36 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.16 | 0.101 |
| b45 | ISBN | $25 | $3.24 | terra61-medium | $1.00 | 0.01 | 0.101 |
| b46 | modern | $24 | $4.66 | terra61-medium → sol61-low | $2.00 | 0.05 | 0.058 |
| b47 | ISBN | $45 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.14 | 0.058 |
| b48 | modern | $52 | $2.17 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b49 | modern | $52 | $5.29 | terra61-medium → sol61-low | $2.00 | 0.08 | 0.058 |
| b50 | modern | $95 | $13 | terra61-medium → sol61-low | $5.00 | 0.54 | 0.058 |
| b51 | modern | $89 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.14 | 0.074 |
| b52 | modern | $85 | $9.42 | terra61-medium → sol61-low | $4.00 | 0.29 | 0.074 |
| b53 | ISBN | $51 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.21 | 0.074 |
| b54 | modern | $60 | $4.43 | terra61-medium → sol61-low | $2.00 | 0.06 | 0.074 |
| b55 | modern | $89 | $22 | terra61-medium → sol61-low | $10 | 0.80 | 0.074 |
| b56 | modern | $96 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.13 | 0.118 |
| b57 | modern | $50 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.12 | 0.227 |
| b58 | modern | $59 | $11 | terra61-medium → sol61-low | $4.00 | 1.03 | 0.118 |
| b59 | modern | $150 | $16 | terra61-medium → sol61-low | $8.00 | 0.82 | 0.559 |
| b60 | ISBN | $150 | $24 | terra61-medium → sol61-low | $10 | 1.75 | 0.118 |
| b61 | modern | $110 | $4.27 | terra61-medium → sol61-low | $1.00 | 0.78 | 0.049 |
| b62 | ISBN | $168 | $30 | terra61-medium → sol61-low | $13 | 7.57 | 0.049 |
| b63 | modern | $110 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.37 | 0.049 |
| b64 | modern | $168 | $22 | terra61-medium → sol61-low | $9.00 | 1.35 | 0.049 |
| b65 | modern | $250 | $10 | terra61-medium → sol61-low | $4.00 | 0.75 | 0.049 |
| b66 | pre-1950 | $18 | $2.86 | terra61-medium | $1.00 | 0.00 | 0.138 |
| b67 | pre-1950 | $12 | $2.89 | terra61-medium | $1.00 | 0.00 | 0.110 |
| b68 | pre-1950 | $40 | $4.97 | terra61-medium | $2.00 | 0.03 | 0.136 |
| b69 | pre-1950 | $20 | $1.86 | terra61-medium | $1.00 | 0.00 | 0.197 |
| b70 | pre-1950 | $50 | $8.00 | terra61-medium → sol61-low | $3.00 | 0.84 | 0.543 |
| b71 | pre-1950 | $90 | $12 | terra61-medium → sol61-low | $5.00 | 0.47 | 0.354 |
| b72 | pre-1950 | $50 | $9.78 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.435 |
| b73 | pre-1950 | $55 | $13 | terra61-medium → sol61-low | $6.00 | 0.49 | 0.561 |
| b74 | pre-1950 | $50 | $9.66 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.464 |
| b75 | pre-1950 | $82 | $3.81 | terra61-medium → sol61-low | $1.00 | 0.37 | 0.171 |
| b76 | pre-1950 | $50 | $8.63 | terra61-medium → sol61-low | $4.00 | 0.21 | 0.349 |
| b77 | pre-1950 | $70 | $30 | terra61-medium → sol61-low | $31 | 6.55 | 0.418 |
| b78 | pre-1950 | $100 | $14 | terra61-medium → sol61-low | $8.00 | 1.53 | 0.574 |
| b79 | pre-1950 | $126 | $16 | terra61-medium → sol61-low | $7.00 | 0.81 | 0.378 |
| b80 | pre-1950 | $180 | $28 | terra61-medium → sol61-low | $14 | 4.68 | 0.351 |
| b81 | pre-1950 | $200 | $43 | terra61-medium → sol61-low | $42 | 3.22 | 0.486 |
| b82 | pre-1950 | $160 | $26 | terra61-medium → sol61-low | $13 | 2.85 | 0.306 |
| b83 | pre-1950 | $190 | $35 | terra61-medium → sol61-low | $35 | 3.14 | 0.618 |
| b84 | pre-1950 | $200 | $22 | terra61-medium → sol61-low | $10 | 1.07 | 0.435 |
| b85 | pre-1950 | $125 | $16 | terra61-medium → sol61-low | $7.00 | 0.74 | 0.357 |
| b86 | pre-1950 | $100 | $11 | terra61-medium → sol61-low | $5.00 | 0.30 | 0.422 |
| b87 | pre-1950 | $200 | $11 | terra61-medium → sol61-low | $5.00 | 0.32 | 0.469 |
| b88 | pre-1950 | $250 | $36 | terra61-medium → sol61-low | $38 | 3.36 | 0.631 |
| b89 | pre-1950 | $325 | $54 | terra61-medium → sol61-low | $53 | 4.41 | 0.317 |
| b90 | pre-1950 | $1,000 | $101 | terra61-medium → sol61-low | $99 | 8.01 | 0.551 |
