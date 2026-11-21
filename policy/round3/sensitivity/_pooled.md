# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.61, listings below value spread 0.40, mismatch share 0.08). Within-family error correlation ρ = 0.44. Mean LLM bias ×1.19. One set of source parameters for every book (--pooled). Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.32 | $3.91–$4.78 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $6.30 | $5.70–$7.06 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.46 | $5.85–$7.15 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $23 | $21–$25 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.38 | $5.77–$7.15 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $24 | $21–$26 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $19 | $17–$21 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $58 | $52–$64 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $130 | $118–$146 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $187 | $167–$207 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $11–$13 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $14 | $12–$15 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $11 | $9.54–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $42 | $38–$46 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $34 | $31–$38 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $108 | $96–$119 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $33 | $30–$37 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $101 | $90–$112 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $11 | $9.66–$12 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $17 | $16–$19 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $16 | $14–$18 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $13 | $12–$15 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $25 | $22–$28 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $56 | $51–$62 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $32 | $29–$36 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $50 | $45–$55 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $38 | $33–$41 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $934 | $834–$1,033 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.96 | $3.49–$4.49 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.72 | $4.17–$5.35 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.54 | $8.41–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $6.07 | $5.35–$6.88 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.55 | $5.77–$7.42 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $5.09 | $4.49–$5.77 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $17 | $15–$19 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.63 | $4.97–$6.38 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $19 | $16–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $11–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $10–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.97 | $6.15–$7.90 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$24 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $28 | $25–$32 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $14 | $12–$16 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $20 | $17–$22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $29 | $25–$33 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.42 | $8.31–$11 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $23 | $20–$26 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $57 | $50–$64 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $30 | $26–$34 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $40 | $35–$45 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $37 | $33–$41 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $18–$24 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $93 | $82–$105 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $30 | $26–$33 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $31 | $27–$36 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $44 | $38–$49 |
| b59 | Night Walk | modern | $150 | — | $68 | $60–$77 |
| b60 | Moonlight | ISBN | $150 | $49 | $97 | $86–$110 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $19 | $16–$21 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $124 | $109–$140 |
| b63 | the Double Helix | modern | $110 | $9.91 | $31 | $27–$36 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $93 | $82–$105 |
| b65 | a President's Odyssey | modern | $250 | $11 | $43 | $38–$49 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $13 | $11–$14 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $13 | $11–$14 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $22 | $20–$25 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $8.41 | $7.42–$9.54 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $36 | $32–$41 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $53 | $46–$60 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $44 | $38–$49 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $58 | $51–$65 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $42 | $38–$48 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $17 | $15–$19 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $38 | $34–$44 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $133 | $118–$151 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $56 | $49–$64 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $75 | $66–$85 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $119 | $105–$135 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $182 | $161–$207 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $118 | $104–$133 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $153 | $135–$174 |
| b84 | Katooticut | pre-1950 | $200 | — | $100 | $88–$113 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $69 | $61–$79 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $48 | $42–$54 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $48 | $42–$54 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $153 | $135–$174 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $238 | $210–$269 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $440 | $388–$498 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.11 | 31/78 |
| Good+ without shipping (v2) | 78 | ×0.86 | 49/78 |
| Good+ without shipping (round 1) | 7 | ×0.78 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.02 | 40/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.12; tightest b63 ×0.32, b87 ×0.46, b60 ×0.50, b73 ×0.56.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 17 of 78.
- b30 My Travels in Europe and America, 1893: consensus $934 vs ceiling $28 (×33.41); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.22); P(the listing is a mismatch) = 0.98
- b65 a President's Odyssey: consensus $44 vs ceiling $11 (×3.80); P(the listing is a mismatch) = 0.72
- b63 the Double Helix: consensus $32 vs ceiling $9.91 (×3.25); P(the listing is a mismatch) = 0.44
- b87 the Gospel of the Red Man: an indian bible: consensus $50 vs ceiling $22 (×2.28); P(the listing is a mismatch) = 0.08
- b60 Moonlight: consensus $101 vs ceiling $49 (×2.06); P(the listing is a mismatch) = 0.05
- b73 Helena's Household: tale of Rome in the first cent: consensus $60 vs ceiling $33 (×1.82); P(the listing is a mismatch) = 0.03
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $72 vs ceiling $41 (×1.76); P(the listing is a mismatch) = 0.03
- b78 the Celtic Temperament: and other essays: consensus $58 vs ceiling $33 (×1.75); P(the listing is a mismatch) = 0.03
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.74); P(the listing is a mismatch) = 0.03
- b81 the Judicial Murder of Mary E. Surratt: consensus $187 vs ceiling $125 (×1.50); P(the listing is a mismatch) = 0.02
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $43 vs ceiling $29 (×1.49); P(the listing is a mismatch) = 0.02
- b53 the NASA Atlas of the Solar System: consensus $38 vs ceiling $27 (×1.37); P(the listing is a mismatch) = 0.02
- b80 the United States with Excursions to Mexico, Cuba,: consensus $122 vs ceiling $89 (×1.37); P(the listing is a mismatch) = 0.01
- b24 The Works of William Shakespeare: Complete: consensus $14 vs ceiling $9.99 (×1.36); P(the listing is a mismatch) = 0.01
- b70 the Odyssey of Homer: translated into English blan: consensus $37 vs ceiling $28 (×1.30); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $17 vs ceiling $13 (×1.29); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.08. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.35 | 0.32 | -0.04 | -0.3 | -0.07 | -1.3 | 2.2 |
| haiku55-low | ×1.34 | 0.49 | -0.03 | -0.1 | -0.16 | -2.0 | 1.9 |
| terra61-low | ×1.23 | 0.32 | -0.12 | -1.0 | -0.03 | -0.6 | 1.3 |
| sonnet55-low | ×1.01 | 0.77 | -0.25 | -0.9 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.32 | 0.41 | -0.19 | -1.2 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.23 | 0.19 | +0.06 | +1.5 | +0.02 | +0.9 | 2.6 |
| terra61-medium | ×1.22 | 0.18 | -0.02 | -0.5 | +0.01 | +0.8 | 3.1 |
| haiku55-high | ×1.29 | 0.38 | -0.08 | -0.6 | -0.06 | -1.0 | 2.9 |
| terra61-high | ×1.20 | 0.24 | +0.16 | +1.8 | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.30 | 0.35 | -0.15 | -1.2 | -0.06 | -1.2 | 5.6 |
| sol62-medium | ×1.06 | 0.19 | -0.04 | -1.0 | +0.03 | +1.6 | 5.8 |
| sol62-high | ×1.06 | 0.19 | +0.08 | +1.8 | +0.03 | +1.7 | 10.4 |
| astra62-high | ×0.99 | 0.23 | +0.11 | +1.3 | +0.12 | **+3.1** | 7.0 |
| bf1_good | **×0.66** | 0.64 | +nan | +nan | +0.17 | +0.9 | — |
| reference | **×1.61** | 0.55 | -0.03 | -0.3 | +0.00 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b49 ×1.30; b57 ×1.30; b63 ×1.30; b65 ×1.30; b54 ×1.30

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $934)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.72; annotators say $23)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 0.98; annotators say $21)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 0.72; annotators say $44)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.1)
- bf1_good is biased ×0.66
- reference is biased ×1.61

## Sources by segment

One set of source parameters for every book (`--pooled`).

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 96% of ISBN books, 75% of no ISBN, 1950+ or undated books, 73% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.41 |
| 1 | terra61-medium | 0.048 | 1.64 |
| 2 | sol61-low | 0.063 | 1.29 |
| 3 | sol62-medium | 0.131 | 1.17 |
| 4 | sol62-high | 0.260 | 1.16 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.199
- sol61-low: +0.151
- sol62-medium: +0.037
- sol62-high: +0.012

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 60% | 100% | 73% | 10% | 0% | 0.108 | 0.30 | terra61-medium → sol61-low |
| $10–$30 | 37% | 100% | 100% | 49% | 2% | 0.180 | 0.84 | terra61-medium → sol61-low |
| $30–$100 | 3% | 100% | 100% | 100% | 31% | 0.323 | 4.52 | terra61-medium → sol61-low → sol62-medium |
| all | 100% | 100% | 84% | 28% | 2% | 0.141 | 0.63 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 49% | 100% | 77% | 13% | 0% | 0.114 | 0.32 | terra61-medium → sol61-low |
| $10–$30 | 47% | 100% | 100% | 52% | 2% | 0.183 | 0.91 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 4% | 100% | 100% | 100% | 28% | 0.314 | 5.20 | terra61-medium → sol61-low → sol62-medium |
| all | 100% | 100% | 89% | 35% | 2% | 0.155 | 0.79 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 20% | 100% | 86% | 16% | 0% | 0.123 | 0.34 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 68% | 5% | 0.214 | 1.29 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 27% | 100% | 100% | 100% | 40% | 0.346 | 4.95 | terra61-medium → sol61-low → sol62-medium |
| $100– | 2% | 100% | 100% | 100% | 100% | 0.502 | 7.41 | terra61-medium → sol62-medium → sol61-low → sol62-high |
| all | 100% | 100% | 97% | 67% | 16% | 0.238 | 2.22 | |

Candidates the menu passed over: bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.23 | — | 1.05 | 0.184 | 4% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.24 | +0.01 ± 0.00 | 1.06 | 0.184 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.24 | +0.01 ± 0.03 | 1.11 | 0.132 | 3% | 90 |
| cascade | 1.24 | +0.01 ± 0.01 | 1.06 | 0.183 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.24 | +0.01 ± 0.01 | 1.07 | 0.173 | 4% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.27 | +0.04 ± 0.04 | 1.14 | 0.130 | 0% | 90 |
| greedy, ≤3 tiers | 1.27 | +0.04 ± 0.03 | 1.10 | 0.170 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.27 | +0.04 ± 0.03 | 1.10 | 0.170 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.30 | +0.06 ± 0.03 | 1.09 | 0.208 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.31 | +0.08 ± 0.02 | 1.04 | 0.268 | 100% | 90 |
| cascade, then BookFinder ceiling | 1.32 | +0.09 ± 0.02 | 1.06 | 0.264 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.32 | +0.09 ± 0.08 | 1.14 | 0.186 | 8% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.32 | +0.09 ± 0.02 | 1.07 | 0.258 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.34 | +0.11 ± 0.05 | 1.17 | 0.170 | 6% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.34 | +0.11 ± 0.05 | 1.18 | 0.165 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.36 | +0.13 ± 0.09 | 1.18 | 0.179 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.36 | +0.13 ± 0.08 | 1.19 | 0.168 | 8% | 90 |
| menu: terra61-medium + sol62-high | 1.38 | +0.14 ± 0.06 | 1.23 | 0.143 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.39 | +0.15 ± 0.06 | 1.23 | 0.153 | 11% | 90 |
| menu: sol61-low + sol62-medium | 1.39 | +0.15 ± 0.09 | 1.23 | 0.160 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.40 | +0.17 ± 0.08 | 1.14 | 0.257 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.41 | +0.18 ± 0.08 | 1.26 | 0.150 | 7% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.41 | +0.18 ± 0.06 | 1.17 | 0.240 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.42 | +0.18 ± 0.06 | 1.22 | 0.201 | 100% | 90 |
| menu: sol61-low + terra61-medium | 1.43 | +0.19 ± 0.11 | 1.32 | 0.104 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.44 | +0.20 ± 0.11 | 1.33 | 0.110 | 6% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.44 | +0.21 ± 0.08 | 1.20 | 0.239 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.44 | +0.21 ± 0.11 | 1.26 | 0.180 | 11% | 90 |
| menu: sol61-low + sol62-high | 1.46 | +0.23 ± 0.13 | 1.29 | 0.172 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.47 | +0.24 ± 0.08 | 1.26 | 0.218 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.48 | +0.25 ± 0.11 | 1.23 | 0.245 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.49 | +0.26 ± 0.11 | 1.31 | 0.182 | 100% | 90 |
| menu: terra61-medium + sol62-medium | 1.49 | +0.26 ± 0.11 | 1.35 | 0.144 | 0% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.54 | +0.30 ± 0.10 | 1.37 | 0.172 | 19% | 90 |
| menu: sol62-medium + sol62-high | 1.54 | +0.31 ± 0.11 | 1.38 | 0.160 | 0% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.58 | +0.35 ± 0.10 | 1.34 | 0.238 | 100% | 90 |
| menu: sol62-medium | 1.69 | +0.46 ± 0.17 | 1.56 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.69 | +0.46 ± 0.17 | 1.56 | 0.131 | 0% | 90 |
| menu: terra61-medium | 1.70 | +0.47 ± 0.20 | 1.65 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.70 | +0.47 ± 0.20 | 1.65 | 0.048 | 0% | 90 |
| menu: bookfinder + terra61-medium | 1.74 | +0.50 ± 0.20 | 1.67 | 0.063 | 16% | 90 |
| menu: bookfinder + sol62-medium | 1.78 | +0.54 ± 0.20 | 1.63 | 0.149 | 22% | 90 |
| menu: bookfinder + sol61-low | 1.79 | +0.55 ± 0.21 | 1.71 | 0.078 | 20% | 90 |
| BookFinder first, then terra61-medium | 1.81 | +0.58 ± 0.20 | 1.68 | 0.130 | 100% | 90 |
| menu: sol61-low | 1.81 | +0.58 ± 0.23 | 1.75 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.81 | +0.58 ± 0.23 | 1.75 | 0.063 | 0% | 90 |
| BookFinder first, then sol62-medium | 1.82 | +0.58 ± 0.19 | 1.60 | 0.212 | 100% | 90 |
| BookFinder first, then sol61-low | 1.84 | +0.61 ± 0.21 | 1.70 | 0.144 | 100% | 90 |
| menu: sol62-high | 1.87 | +0.64 ± 0.13 | 1.61 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.87 | +0.64 ± 0.13 | 1.61 | 0.260 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.87 | +0.64 ± 0.12 | 1.58 | 0.289 | 33% | 90 |
| BookFinder first, then sol62-high | 1.91 | +0.67 ± 0.12 | 1.57 | 0.341 | 100% | 90 |
| sol62-high (raw) | 2.21 | +0.98 ± 0.26 | 1.95 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.40 | +1.16 ± 0.42 | 2.27 | 0.131 | 0% | 90 |
| fixed routing | 3.98 | +2.74 ± 0.68 | 3.87 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.27 | +3.04 ± 0.78 | 4.22 | 0.048 | 0% | 90 |
| sol61-low (raw) | 4.87 | +3.64 ± 0.85 | 4.81 | 0.063 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.56 | +4.33 ± 1.02 | 5.48 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.56 | +4.33 ± 1.02 | 5.48 | 0.081 | 100% | 90 |
| prior only | 7.17 | +5.94 ± 1.15 | 7.17 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + sol62-high | 1.98 | — | 1.79 | 0.192 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.98 | +0.01 ± 0.01 | 1.79 | 0.195 | 4% | 30 |
| menu: sol61-low | 1.99 | +0.02 ± 0.20 | 1.93 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.99 | +0.02 ± 0.20 | 1.93 | 0.062 | 0% | 30 |
| menu: bookfinder + sol61-low | 2.03 | +0.05 ± 0.20 | 1.95 | 0.075 | 18% | 30 |
| menu: sol61-low + terra61-medium | 2.03 | +0.05 ± 0.20 | 1.93 | 0.105 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 2.03 | +0.06 ± 0.15 | 1.91 | 0.129 | 2% | 30 |
| BookFinder first, then sol61-low + sol62-high | 2.03 | +0.06 ± 0.03 | 1.76 | 0.274 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 2.04 | +0.07 ± 0.20 | 1.93 | 0.112 | 6% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.06 | +0.08 ± 0.16 | 1.86 | 0.202 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 2.06 | +0.09 ± 0.20 | 1.88 | 0.179 | 100% | 30 |
| BookFinder first, then sol61-low | 2.07 | +0.09 ± 0.20 | 1.93 | 0.144 | 100% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.07 | +0.10 ± 0.20 | 1.90 | 0.171 | 7% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 2.09 | +0.11 ± 0.16 | 1.96 | 0.128 | 0% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 2.10 | +0.12 ± 0.20 | 1.94 | 0.163 | 0% | 30 |
| menu: terra61-medium | 2.10 | +0.12 ± 0.22 | 2.05 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 2.10 | +0.12 ± 0.22 | 2.05 | 0.050 | 0% | 30 |
| menu: bookfinder + terra61-medium | 2.12 | +0.14 ± 0.22 | 2.05 | 0.062 | 15% | 30 |
| menu: sol61-low + sol62-medium | 2.12 | +0.14 ± 0.22 | 1.97 | 0.152 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 2.12 | +0.15 ± 0.22 | 1.96 | 0.159 | 7% | 30 |
| menu: terra61-medium + sol62-high | 2.13 | +0.16 ± 0.13 | 1.99 | 0.143 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 2.14 | +0.16 ± 0.13 | 1.99 | 0.145 | 4% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.15 | +0.17 ± 0.20 | 1.91 | 0.234 | 100% | 30 |
| BookFinder first, then terra61-medium | 2.16 | +0.18 ± 0.22 | 2.03 | 0.132 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.18 | +0.21 ± 0.20 | 2.01 | 0.175 | 2% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.19 | +0.21 ± 0.20 | 2.02 | 0.174 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.19 | +0.21 ± 0.14 | 1.97 | 0.224 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.19 | +0.22 ± 0.20 | 2.02 | 0.169 | 2% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 2.20 | +0.22 ± 0.22 | 1.97 | 0.223 | 100% | 30 |
| cascade | 2.20 | +0.23 ± 0.20 | 2.03 | 0.173 | 0% | 30 |
| terra61-high (bias-corrected) | 2.21 | +0.23 ± 0.26 | 2.13 | 0.083 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.25 | +0.27 ± 0.20 | 1.99 | 0.261 | 100% | 30 |
| greedy, ≤3 tiers | 2.25 | +0.28 ± 0.21 | 2.09 | 0.168 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.25 | +0.28 ± 0.21 | 2.09 | 0.168 | 0% | 30 |
| cascade, then BookFinder ceiling | 2.26 | +0.28 ± 0.21 | 2.00 | 0.256 | 100% | 30 |
| menu: sol62-high | 2.26 | +0.28 ± 0.17 | 2.01 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 2.26 | +0.28 ± 0.17 | 2.01 | 0.244 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.26 | +0.28 ± 0.20 | 2.00 | 0.256 | 100% | 30 |
| menu: bookfinder + sol62-high | 2.29 | +0.31 ± 0.18 | 2.01 | 0.280 | 45% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.29 | +0.31 ± 0.22 | 2.14 | 0.151 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.29 | +0.31 ± 0.22 | 2.13 | 0.154 | 3% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.36 | +0.38 ± 0.25 | 2.21 | 0.143 | 4% | 30 |
| menu: terra61-medium + sol62-medium | 2.37 | +0.39 ± 0.25 | 2.23 | 0.140 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.39 | +0.41 ± 0.23 | 2.16 | 0.223 | 100% | 30 |
| BookFinder first, then sol62-high | 2.40 | +0.42 ± 0.17 | 2.07 | 0.326 | 100% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.41 | +0.44 ± 0.36 | 2.25 | 0.161 | 15% | 30 |
| menu: sol62-medium + sol62-high | 2.42 | +0.44 ± 0.36 | 2.26 | 0.158 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.45 | +0.48 ± 0.25 | 2.24 | 0.212 | 100% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.50 | +0.52 ± 0.36 | 2.26 | 0.232 | 100% | 30 |
| menu: bookfinder + sol62-medium | 2.53 | +0.56 ± 0.46 | 2.39 | 0.143 | 18% | 30 |
| menu: sol62-medium | 2.55 | +0.57 ± 0.46 | 2.42 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.55 | +0.57 ± 0.46 | 2.42 | 0.127 | 0% | 30 |
| BookFinder first, then sol62-medium | 2.61 | +0.63 ± 0.46 | 2.40 | 0.209 | 100% | 30 |
| sol62-high (raw) | 2.70 | +0.72 ± 0.57 | 2.45 | 0.244 | 0% | 30 |
| astra62-high (bias-corrected) | 2.86 | +0.88 ± 0.45 | 2.43 | 0.425 | 0% | 30 |
| luna6-low (bias-corrected) | 2.92 | +0.94 ± 0.53 | 2.89 | 0.023 | 0% | 30 |
| terra61-low (bias-corrected) | 3.06 | +1.09 ± 0.46 | 3.04 | 0.022 | 0% | 30 |
| sol62-medium (raw) | 3.24 | +1.27 ± 1.14 | 3.12 | 0.127 | 0% | 30 |
| haiku55-xhigh (bias-corrected) | 3.45 | +1.47 ± 0.81 | 3.38 | 0.068 | 0% | 30 |
| astra62-high (raw) | 3.58 | +1.60 ± 1.17 | 3.15 | 0.425 | 0% | 30 |
| fixed routing | 3.58 | +1.60 ± 0.59 | 3.48 | 0.101 | 79% | 30 |
| haiku55-high (bias-corrected) | 3.66 | +1.69 ± 0.78 | 3.63 | 0.029 | 0% | 30 |
| haiku55-low (bias-corrected) | 4.23 | +2.25 ± 1.04 | 4.21 | 0.020 | 0% | 30 |
| haiku55-medium (bias-corrected) | 4.29 | +2.31 ± 1.02 | 4.27 | 0.023 | 0% | 30 |
| terra61-high (raw) | 4.60 | +2.63 ± 1.41 | 4.52 | 0.083 | 0% | 30 |
| bookfinder alone (prior on a miss) | 4.83 | +2.86 ± 1.37 | 4.75 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.83 | +2.86 ± 1.37 | 4.75 | 0.082 | 100% | 30 |
| sol61-low (raw) | 5.89 | +3.91 ± 1.52 | 5.83 | 0.062 | 0% | 30 |
| terra61-medium (raw) | 6.03 | +4.05 ± 1.67 | 5.98 | 0.050 | 0% | 30 |
| prior only | 6.18 | +4.20 ± 1.51 | 6.18 | 0.000 | 0% | 30 |
| sonnet55-low (bias-corrected) | 6.54 | +4.56 ± 1.37 | 6.52 | 0.018 | 0% | 30 |
| luna6-low (raw) | 6.83 | +4.85 ± 1.98 | 6.81 | 0.023 | 0% | 30 |
| terra61-low (raw) | 7.28 | +5.30 ± 2.10 | 7.26 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 8.27 | +6.29 ± 2.32 | 8.20 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 8.81 | +6.84 ± 3.14 | 8.79 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 9.65 | +7.68 ± 2.82 | 9.63 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 9.88 | +7.90 ± 2.53 | 9.86 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.17 | +9.19 ± 3.05 | 11.15 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: terra61-medium + sol62-high | 1.81 | — | 1.66 | 0.143 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.83 | +0.02 ± 0.12 | 1.66 | 0.168 | 8% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.84 | +0.03 ± 0.02 | 1.68 | 0.153 | 11% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.85 | +0.05 ± 0.06 | 1.65 | 0.201 | 100% | 90 |
| menu: sol61-low + sol62-medium | 1.86 | +0.05 ± 0.12 | 1.70 | 0.160 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.86 | +0.06 ± 0.14 | 1.71 | 0.150 | 7% | 90 |
| menu: sol62-medium | 1.87 | +0.07 ± 0.20 | 1.74 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.87 | +0.07 ± 0.20 | 1.74 | 0.131 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.93 | +0.12 ± 0.12 | 1.69 | 0.239 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.93 | +0.13 ± 0.14 | 1.71 | 0.218 | 100% | 90 |
| menu: sol62-medium + sol62-high | 1.97 | +0.16 ± 0.21 | 1.81 | 0.160 | 0% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.97 | +0.17 ± 0.22 | 1.80 | 0.172 | 19% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.99 | +0.18 ± 0.16 | 1.81 | 0.180 | 11% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.99 | +0.19 ± 0.12 | 1.82 | 0.173 | 4% | 90 |
| menu: sol61-low + sol62-high | 2.01 | +0.21 ± 0.17 | 1.84 | 0.172 | 0% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 2.02 | +0.21 ± 0.22 | 1.78 | 0.238 | 100% | 90 |
| menu: terra61-medium + sol62-medium | 2.02 | +0.21 ± 0.21 | 1.88 | 0.144 | 0% | 90 |
| menu: bookfinder + sol62-medium | 2.02 | +0.22 ± 0.21 | 1.87 | 0.149 | 22% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 2.03 | +0.22 ± 0.10 | 1.89 | 0.132 | 3% | 90 |
| greedy, ≤3 tiers | 2.03 | +0.22 ± 0.13 | 1.86 | 0.170 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.03 | +0.22 ± 0.13 | 1.86 | 0.170 | 0% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.03 | +0.23 ± 0.11 | 1.87 | 0.165 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 2.04 | +0.24 ± 0.16 | 1.80 | 0.245 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.05 | +0.24 ± 0.17 | 1.86 | 0.186 | 8% | 90 |
| menu: terra61-medium | 2.05 | +0.24 ± 0.26 | 2.00 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 2.05 | +0.24 ± 0.26 | 2.00 | 0.048 | 0% | 90 |
| menu: sol61-low + terra61-medium | 2.05 | +0.24 ± 0.22 | 1.94 | 0.104 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 2.05 | +0.24 ± 0.11 | 1.92 | 0.130 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.05 | +0.24 ± 0.12 | 1.88 | 0.170 | 6% | 90 |
| BookFinder first, then sol62-medium | 2.07 | +0.27 ± 0.20 | 1.86 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 2.08 | +0.27 ± 0.23 | 1.97 | 0.110 | 6% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.09 | +0.28 ± 0.11 | 1.88 | 0.208 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.10 | +0.30 ± 0.13 | 1.85 | 0.258 | 100% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 2.11 | +0.31 ± 0.18 | 1.93 | 0.179 | 0% | 90 |
| menu: bookfinder + terra61-medium | 2.12 | +0.32 ± 0.25 | 2.06 | 0.063 | 16% | 90 |
| menu: sol62-high | 2.12 | +0.32 ± 0.17 | 1.86 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 2.12 | +0.32 ± 0.17 | 1.86 | 0.260 | 0% | 90 |
| menu: bookfinder + sol61-low | 2.12 | +0.32 ± 0.20 | 2.05 | 0.078 | 20% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 2.13 | +0.32 ± 0.23 | 1.95 | 0.182 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.13 | +0.33 ± 0.12 | 1.89 | 0.240 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.14 | +0.33 ± 0.18 | 1.88 | 0.257 | 100% | 90 |
| menu: sol61-low | 2.15 | +0.34 ± 0.21 | 2.08 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.15 | +0.34 ± 0.21 | 2.08 | 0.063 | 0% | 90 |
| menu: bookfinder + sol62-high | 2.15 | +0.35 ± 0.17 | 1.86 | 0.289 | 33% | 90 |
| BookFinder first, then sol62-high | 2.18 | +0.38 ± 0.16 | 1.84 | 0.341 | 100% | 90 |
| BookFinder first, then sol61-low | 2.18 | +0.38 ± 0.20 | 2.04 | 0.144 | 100% | 90 |
| BookFinder first, then terra61-medium | 2.19 | +0.39 ± 0.26 | 2.06 | 0.130 | 100% | 90 |
| sol62-high (raw) | 2.47 | +0.66 ± 0.23 | 2.21 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.65 | +0.85 ± 0.42 | 2.52 | 0.131 | 0% | 90 |
| cascade | 2.83 | +1.02 ± 0.29 | 2.64 | 0.183 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.99 | +1.18 ± 0.32 | 2.80 | 0.184 | 0% | 90 |
| cascade, then BookFinder ceiling | 3.05 | +1.25 ± 0.32 | 2.79 | 0.264 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 3.06 | +1.25 ± 0.37 | 2.87 | 0.184 | 4% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 3.12 | +1.31 ± 0.36 | 2.85 | 0.268 | 100% | 90 |
| fixed routing | 4.28 | +2.47 ± 0.65 | 4.17 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.51 | +2.70 ± 0.78 | 4.46 | 0.048 | 0% | 90 |
| sol61-low (raw) | 5.10 | +3.30 ± 0.81 | 5.04 | 0.063 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.60 | +3.80 ± 0.95 | 5.52 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.60 | +3.80 ± 0.95 | 5.52 | 0.081 | 100% | 90 |
| prior only | 7.17 | +5.37 ± 1.06 | 7.17 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90, sol62-high 84/90

## Frozen policies on 60 new books

EM, priors and BookFinder hit rates fit on the first 30 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source. This is the round-2 recommendation tested on books it never saw.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.43 | — | 1.25 | 0.182 | 42% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.43 | +0.00 ± 0.06 | 1.20 | 0.229 | 34% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.43 | +0.01 ± 0.05 | 1.25 | 0.184 | 0% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.45 | +0.02 ± 0.05 | 1.24 | 0.208 | 0% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.45 | +0.02 ± 0.04 | 1.23 | 0.220 | 13% | 60 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.46 | +0.03 ± 0.08 | 1.26 | 0.197 | 0% | 60 |
| menu: sol61-low + terra61-medium + sol62-high | 1.48 | +0.05 ± 0.04 | 1.31 | 0.168 | 0% | 60 |
| menu: bookfinder + sol61-low + terra61-medium | 1.49 | +0.06 ± 0.05 | 1.35 | 0.141 | 42% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.49 | +0.07 ± 0.02 | 1.27 | 0.224 | 100% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.49 | +0.07 ± 0.03 | 1.24 | 0.252 | 100% | 60 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.50 | +0.07 ± 0.06 | 1.25 | 0.249 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.52 | +0.10 ± 0.07 | 1.31 | 0.218 | 25% | 60 |
| menu: sol61-low + sol62-medium + sol62-high | 1.55 | +0.12 ± 0.11 | 1.35 | 0.193 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium | 1.56 | +0.13 ± 0.06 | 1.37 | 0.184 | 100% | 60 |
| menu: sol61-low + sol62-medium | 1.56 | +0.13 ± 0.09 | 1.39 | 0.165 | 0% | 60 |
| menu: bookfinder + sol61-low + sol62-high | 1.57 | +0.14 ± 0.09 | 1.37 | 0.198 | 50% | 60 |
| menu: sol61-low + terra61-medium | 1.59 | +0.16 ± 0.13 | 1.48 | 0.108 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.59 | +0.17 ± 0.07 | 1.35 | 0.246 | 100% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.60 | +0.17 ± 0.15 | 1.40 | 0.198 | 13% | 60 |
| BookFinder first, then terra61-medium + sol62-high | 1.61 | +0.18 ± 0.09 | 1.37 | 0.244 | 100% | 60 |
| menu: bookfinder + terra61-medium + sol62-high | 1.63 | +0.20 ± 0.08 | 1.38 | 0.245 | 42% | 60 |
| BookFinder first, then sol61-low + sol62-high | 1.63 | +0.20 ± 0.08 | 1.41 | 0.217 | 100% | 60 |
| menu: terra61-medium + sol62-high | 1.63 | +0.20 ± 0.09 | 1.43 | 0.206 | 0% | 60 |
| menu: sol61-low + sol62-high | 1.64 | +0.21 ± 0.15 | 1.44 | 0.200 | 0% | 60 |
| menu: terra61-medium + sol62-medium | 1.64 | +0.21 ± 0.15 | 1.46 | 0.174 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.64 | +0.21 ± 0.15 | 1.41 | 0.234 | 100% | 60 |
| menu: bookfinder + sol62-medium + sol62-high | 1.65 | +0.23 ± 0.08 | 1.44 | 0.213 | 61% | 60 |
| menu: sol62-medium + sol62-high | 1.66 | +0.24 ± 0.11 | 1.45 | 0.213 | 0% | 60 |
| BookFinder first, then sol62-medium + sol62-high | 1.69 | +0.26 ± 0.08 | 1.44 | 0.251 | 100% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.70 | +0.27 ± 0.18 | 1.49 | 0.206 | 34% | 60 |
| menu: bookfinder + sol61-low + sol62-medium | 1.71 | +0.28 ± 0.17 | 1.52 | 0.189 | 25% | 60 |
| menu: sol62-medium | 1.75 | +0.32 ± 0.17 | 1.62 | 0.133 | 0% | 60 |
| sol62-medium (bias-corrected) | 1.75 | +0.32 ± 0.17 | 1.62 | 0.133 | 0% | 60 |
| BookFinder first, then terra61-medium + sol62-medium | 1.76 | +0.33 ± 0.18 | 1.53 | 0.227 | 100% | 60 |
| BookFinder first, then sol61-low + sol62-medium | 1.78 | +0.35 ± 0.17 | 1.56 | 0.218 | 100% | 60 |
| menu: sol61-low | 1.94 | +0.51 ± 0.21 | 1.87 | 0.063 | 0% | 60 |
| sol61-low (bias-corrected) | 1.94 | +0.51 ± 0.21 | 1.87 | 0.063 | 0% | 60 |
| menu: bookfinder + sol62-high | 1.96 | +0.53 ± 0.14 | 1.64 | 0.319 | 59% | 60 |
| menu: bookfinder + sol61-low | 1.99 | +0.56 ± 0.20 | 1.86 | 0.123 | 74% | 60 |
| menu: sol62-high | 1.99 | +0.56 ± 0.15 | 1.72 | 0.269 | 0% | 60 |
| sol62-high (bias-corrected) | 1.99 | +0.56 ± 0.15 | 1.72 | 0.269 | 0% | 60 |
| BookFinder first, then sol61-low | 2.03 | +0.60 ± 0.20 | 1.88 | 0.144 | 100% | 60 |
| menu: bookfinder + sol62-medium | 2.04 | +0.61 ± 0.24 | 1.85 | 0.183 | 61% | 60 |
| BookFinder first, then sol62-high | 2.06 | +0.63 ± 0.15 | 1.72 | 0.337 | 100% | 60 |
| BookFinder first, then sol62-medium | 2.09 | +0.66 ± 0.24 | 1.87 | 0.214 | 100% | 60 |
| menu: terra61-medium | 2.11 | +0.69 ± 0.28 | 2.07 | 0.047 | 0% | 60 |
| terra61-medium (bias-corrected) | 2.11 | +0.69 ± 0.28 | 2.07 | 0.047 | 0% | 60 |
| menu: bookfinder + terra61-medium | 2.22 | +0.79 ± 0.26 | 2.11 | 0.111 | 73% | 60 |
| BookFinder first, then terra61-medium | 2.24 | +0.81 ± 0.25 | 2.11 | 0.128 | 100% | 60 |
| menu: bookfinder | 6.02 | +4.59 ± 1.28 | 5.94 | 0.081 | 100% | 60 |

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 46 qualify.

**Selected: menu: bookfinder + sol61-low + sol62-medium + sol62-high** (API 18.6¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + sol62-medium + sol62-high** | +0.09 ± 0.08 | +0.10 ± 0.20 | +0.24 ± 0.17 | +0.10 ± 0.07 | 1.4 | 18.6 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.01 ± 0.01 | +0.22 ± 0.20 | +0.19 ± 0.12 | +0.17 ± 0.15 | 1.5 | 17.3 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.13 ± 0.09 | +0.12 ± 0.20 | +0.31 ± 0.18 | +0.12 ± 0.11 | 1.7 | 17.9 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.13 ± 0.08 | +0.15 ± 0.22 | +0.02 ± 0.12 | +0.28 ± 0.17 | 1.7 | 16.8 | no |
| menu: sol61-low + sol62-medium | +0.15 ± 0.09 | +0.14 ± 0.22 | +0.05 ± 0.12 | +0.13 ± 0.09 | 1.7 | 16.0 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.04 ± 0.03 | +0.28 ± 0.21 | +0.22 ± 0.13 | +0.01 ± 0.05 | 1.7 | 17.0 | no |
| menu: sol61-low + terra61-medium | +0.19 ± 0.11 | +0.05 ± 0.20 | +0.24 ± 0.22 | +0.16 ± 0.13 | 1.8 | 10.4 | no |
| menu: sol61-low + sol62-high | +0.23 ± 0.13 | best | +0.21 ± 0.17 | +0.21 ± 0.15 | 1.9 | 17.2 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.20 ± 0.11 | +0.07 ± 0.20 | +0.27 ± 0.23 | +0.06 ± 0.05 | 1.9 | 11.0 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.21 ± 0.11 | +0.01 ± 0.01 | +0.18 ± 0.16 | +0.14 ± 0.09 | 1.9 | 18.0 | no |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | +0.11 ± 0.05 | +0.31 ± 0.22 | +0.24 ± 0.12 | +0.00 ± 0.06 | 2.1 | 17.0 | no |
| menu: terra61-medium + sol62-medium + sol62-high | +0.11 ± 0.05 | +0.31 ± 0.22 | +0.23 ± 0.11 | +0.03 ± 0.08 | 2.1 | 16.5 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.01 ± 0.03 | +0.06 ± 0.15 | +0.22 ± 0.10 | best | 2.1 | 13.2 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.04 ± 0.04 | +0.11 ± 0.16 | +0.24 ± 0.11 | +0.05 ± 0.04 | 2.2 | 13.0 | no |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | +0.17 ± 0.08 | +0.17 ± 0.20 | +0.33 ± 0.18 | +0.17 ± 0.07 | 2.2 | 25.7 | no |
| menu: bookfinder + terra61-medium + sol62-medium | +0.18 ± 0.08 | +0.38 ± 0.25 | +0.06 ± 0.14 | +0.27 ± 0.18 | 2.3 | 15.0 | no |
| menu: terra61-medium + sol62-medium | +0.26 ± 0.11 | +0.39 ± 0.25 | +0.21 ± 0.21 | +0.21 ± 0.15 | 2.4 | 14.4 | no |
| menu: terra61-medium + sol62-high | +0.14 ± 0.06 | +0.16 ± 0.13 | best | +0.20 ± 0.09 | 2.4 | 14.3 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.26 ± 0.11 | +0.09 ± 0.20 | +0.32 ± 0.23 | +0.13 ± 0.06 | 2.4 | 18.2 | no |
| menu: terra61-medium | +0.47 ± 0.20 | +0.12 ± 0.22 | +0.24 ± 0.26 | +0.69 ± 0.28 | 2.4 | 4.8 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.32 | terra61-medium → sol61-low | $2.00 | 0.16 | 0.080 |
| b02 | ISBN | $6.07 | $6.30 | terra61-medium → sol61-low | $3.00 | 0.17 | 0.080 |
| b03 | modern | $8.49 | $6.46 | terra61-medium | $2.00 | 0.83 | 0.080 |
| b04 | ISBN | $17 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 0.71 | 0.080 |
| b05 | modern | $11 | $6.38 | terra61-medium → sol61-low | $2.00 | 0.77 | 0.080 |
| b06 | ISBN | $23 | $24 | terra61-medium → sol61-low → sol62-medium | $11 | 0.78 | 0.065 |
| b07 | modern | $25 | $19 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.60 | 0.065 |
| b08 | pre-1950 | $60 | $58 | terra61-medium → sol62-medium → sol61-low | $54 | 5.66 | 0.505 |
| b09 | pre-1950 | $190 | $130 | terra61-medium → sol61-low → sol62-medium → sol62-high | $122 | 11.47 | 0.495 |
| b10 | pre-1950 | $600 | $187 | terra61-medium → sol62-medium → sol61-low | $161 | 35.84 | 0.485 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.50 | 0.048 |
| b12 | ISBN | $25 | $21 | terra61-medium → sol61-low → sol62-medium | $11 | 1.49 | 0.048 |
| b13 | modern | $25 | $14 | terra61-medium → sol61-low → sol62-medium | $7.00 | 0.67 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low → sol62-medium | $7.00 | 0.49 | 0.048 |
| b15 | ISBN | $50 | $11 | terra61-medium → sol61-low | $5.00 | 0.32 | 0.048 |
| b16 | modern | $70 | $42 | terra61-medium → sol62-medium → sol61-low | $49 | 7.38 | 0.077 |
| b17 | modern | $82 | $34 | terra61-medium → sol61-low → sol62-medium → sol62-high | $30 | 5.03 | 0.077 |
| b18 | ISBN | $100 | $108 | terra61-medium → sol62-medium → sol61-low → sol62-high | $112 | 7.83 | 0.077 |
| b19 | modern | $119 | $33 | terra61-medium → sol62-medium → sol61-low | $33 | 4.07 | 0.077 |
| b20 | modern | $447 | $101 | terra61-medium → sol62-medium → sol62-high → sol61-low | $91 | 10.11 | 0.077 |
| b21 | pre-1950 | $9.38 | $11 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.27 | 0.157 |
| b22 | pre-1950 | $20 | $17 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.58 | 0.125 |
| b23 | pre-1950 | $23 | $16 | terra61-medium → sol61-low → sol62-medium | $7.00 | 0.62 | 0.110 |
| b24 | pre-1950 | $25 | $13 | terra61-medium → sol61-low | $6.00 | 0.44 | 0.138 |
| b25 | pre-1950 | $35 | $25 | terra61-medium → sol61-low → sol62-medium | $12 | 1.01 | 0.238 |
| b26 | pre-1950 | $80 | $56 | terra61-medium → sol62-medium → sol61-low → sol62-high | $58 | 4.43 | 0.396 |
| b27 | pre-1950 | $100 | $32 | terra61-medium → sol61-low → sol62-medium → sol62-high | $32 | 4.67 | 0.155 |
| b28 | pre-1950 | $112 | $50 | terra61-medium → sol62-medium → sol61-low | $55 | 4.25 | 0.440 |
| b29 | pre-1950 | $300 | $38 | terra61-medium → sol62-medium → sol61-low | $37 | 2.81 | 0.505 |
| b30 | pre-1950 | $530 | $934 | terra61-medium → sol61-low → sol62-high → sol62-medium | $982 | 65.98 | 0.694 |
| b31 | ISBN | $4.89 | $3.96 | terra61-medium → sol61-low → sol62-medium | $1.00 | 0.46 | 0.052 |
| b32 | ISBN | $2.51 | $4.72 | terra61-medium → sol61-low | $2.00 | 0.05 | 0.052 |
| b33 | modern | $8.78 | $9.54 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.66 | 0.052 |
| b34 | ISBN | $8.42 | $6.07 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.45 | 0.052 |
| b35 | modern | $7.00 | $6.55 | terra61-medium | $3.00 | 0.19 | 0.052 |
| b36 | ISBN | $7.97 | $5.09 | terra61-medium → sol61-low | $2.00 | 0.05 | 0.109 |
| b37 | ISBN | $11 | $17 | terra61-medium → sol61-low | $8.00 | 0.64 | 0.109 |
| b38 | modern | $10 | $5.63 | terra61-medium | $3.00 | 0.76 | 0.239 |
| b39 | modern | $11 | $19 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.73 | 0.109 |
| b40 | modern | $12 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.46 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.101 |
| b42 | modern | $15 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.17 | 0.101 |
| b43 | modern | $40 | $21 | terra61-medium → sol61-low → sol62-medium | $10 | 0.78 | 0.101 |
| b44 | modern | $36 | $28 | terra61-medium → sol61-low → sol62-medium → sol62-high | $13 | 4.68 | 0.101 |
| b45 | ISBN | $25 | $14 | terra61-medium → sol61-low | $6.00 | 0.54 | 0.101 |
| b46 | modern | $24 | $20 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.78 | 0.058 |
| b47 | ISBN | $45 | $29 | terra61-medium → sol61-low → sol62-medium → sol62-high | $14 | 6.24 | 0.058 |
| b48 | modern | $52 | $9.42 | terra61-medium → sol61-low | $4.00 | 0.34 | 0.058 |
| b49 | modern | $52 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 1.02 | 0.058 |
| b50 | modern | $95 | $57 | terra61-medium → sol61-low → sol62-medium | $51 | 5.47 | 0.058 |
| b51 | modern | $89 | $30 | terra61-medium → sol61-low → sol62-medium → sol62-high | $13 | 8.42 | 0.074 |
| b52 | modern | $85 | $40 | terra61-medium → sol62-medium → sol61-low | $40 | 3.15 | 0.074 |
| b53 | ISBN | $51 | $37 | terra61-medium → sol61-low → sol62-medium | $39 | 3.46 | 0.074 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low → sol62-medium | $10 | 0.80 | 0.074 |
| b55 | modern | $89 | $93 | terra61-medium → sol61-low → sol62-medium → sol62-high | $94 | 7.29 | 0.074 |
| b56 | modern | $96 | $30 | terra61-medium → sol61-low → sol62-medium → sol62-high | $14 | 7.43 | 0.118 |
| b57 | modern | $50 | $31 | terra61-medium → sol62-medium → sol61-low → sol62-high | $31 | 8.54 | 0.227 |
| b58 | modern | $59 | $44 | terra61-medium → sol62-medium → sol61-low | $47 | 4.32 | 0.118 |
| b59 | modern | $150 | $68 | terra61-medium → sol61-low → sol62-medium → sol62-high | $66 | 5.33 | 0.559 |
| b60 | ISBN | $150 | $97 | terra61-medium → sol61-low → sol62-medium → sol62-high | $99 | 8.58 | 0.118 |
| b61 | modern | $110 | $19 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.88 | 0.049 |
| b62 | ISBN | $168 | $124 | terra61-medium → sol62-medium → sol61-low → sol62-high | $121 | 9.48 | 0.049 |
| b63 | modern | $110 | $31 | terra61-medium → sol61-low → sol62-medium | $33 | 10.76 | 0.049 |
| b64 | modern | $168 | $93 | terra61-medium → sol62-medium → sol61-low → sol62-high | $89 | 7.13 | 0.049 |
| b65 | modern | $250 | $43 | terra61-medium → sol62-medium → sol61-low | $41 | 3.52 | 0.049 |
| b66 | pre-1950 | $18 | $13 | terra61-medium → sol61-low | $6.00 | 0.46 | 0.138 |
| b67 | pre-1950 | $12 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.46 | 0.110 |
| b68 | pre-1950 | $40 | $22 | terra61-medium → sol61-low → sol62-medium | $10 | 1.03 | 0.136 |
| b69 | pre-1950 | $20 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.30 | 0.197 |
| b70 | pre-1950 | $50 | $36 | terra61-medium → sol62-medium → sol61-low | $33 | 5.44 | 0.543 |
| b71 | pre-1950 | $90 | $53 | terra61-medium → sol61-low → sol62-medium | $53 | 4.18 | 0.354 |
| b72 | pre-1950 | $50 | $44 | terra61-medium → sol61-low → sol62-medium | $43 | 3.49 | 0.435 |
| b73 | pre-1950 | $55 | $58 | terra61-medium → sol62-medium → sol61-low → sol62-high | $62 | 5.53 | 0.561 |
| b74 | pre-1950 | $50 | $42 | terra61-medium → sol61-low → sol62-medium | $43 | 3.36 | 0.464 |
| b75 | pre-1950 | $82 | $17 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.68 | 0.171 |
| b76 | pre-1950 | $50 | $38 | terra61-medium → sol61-low → sol62-medium | $35 | 4.35 | 0.349 |
| b77 | pre-1950 | $70 | $133 | terra61-medium → sol61-low → sol62-medium | $137 | 10.32 | 0.418 |
| b78 | pre-1950 | $100 | $56 | terra61-medium → sol62-medium → sol61-low | $59 | 4.75 | 0.574 |
| b79 | pre-1950 | $126 | $75 | terra61-medium → sol62-medium → sol61-low → sol62-high | $75 | 6.55 | 0.378 |
| b80 | pre-1950 | $180 | $119 | terra61-medium → sol62-medium → sol61-low → sol62-high | $125 | 9.68 | 0.351 |
| b81 | pre-1950 | $200 | $182 | terra61-medium → sol62-medium → sol61-low → sol62-high | $194 | 15.51 | 0.486 |
| b82 | pre-1950 | $160 | $118 | terra61-medium → sol61-low → sol62-medium → sol62-high | $121 | 9.41 | 0.306 |
| b83 | pre-1950 | $190 | $153 | terra61-medium → sol62-high → sol61-low → sol62-medium | $157 | 12.45 | 0.618 |
| b84 | pre-1950 | $200 | $100 | terra61-medium → sol61-low → sol62-medium → sol62-high | $100 | 8.09 | 0.435 |
| b85 | pre-1950 | $125 | $69 | terra61-medium → sol62-medium → sol61-low → sol62-high | $72 | 5.69 | 0.357 |
| b86 | pre-1950 | $100 | $48 | terra61-medium → sol61-low → sol62-medium | $47 | 3.91 | 0.422 |
| b87 | pre-1950 | $200 | $48 | terra61-medium → sol61-low → sol62-medium | $48 | 3.81 | 0.469 |
| b88 | pre-1950 | $250 | $153 | terra61-medium → sol62-medium → sol61-low → sol62-high | $155 | 12.30 | 0.631 |
| b89 | pre-1950 | $325 | $238 | terra61-medium → sol62-medium → sol61-low → sol62-high | $247 | 19.08 | 0.317 |
| b90 | pre-1950 | $1,000 | $440 | terra61-medium → sol62-high → sol62-medium → sol61-low | $445 | 35.67 | 0.551 |
