# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.63, listings below value spread 0.33, mismatch share 0.09). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.24. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 20 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.11 | $3.72–$4.49 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.92 | $5.42–$6.55 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.30 | $5.70–$6.97 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $22 | $20–$24 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.15 | $5.63–$6.80 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $23 | $21–$25 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $17–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $55 | $49–$60 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $124 | $112–$137 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $178 | $161–$197 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $10–$13 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $20 | $19–$22 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $13 | $12–$15 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $10 | $9.19–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $41 | $37–$45 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $33 | $30–$37 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $104 | $94–$115 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $33 | $30–$36 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $99 | $89–$108 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $10 | $9.07–$11 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $16 | $15–$18 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $15 | $14–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $13 | $11–$14 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $24 | $21–$26 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $53 | $48–$59 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $31 | $28–$34 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $49 | $44–$54 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $36 | $32–$39 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $866 | $783–$958 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.81 | $3.41–$4.27 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.55 | $4.06–$5.09 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.42 | $8.31–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.92 | $5.22–$6.63 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.46 | $5.77–$7.24 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.90 | $4.38–$5.49 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $14–$18 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.42 | $4.84–$6.15 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $18 | $16–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $11–$14 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $10–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.63 | $5.92–$7.52 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$24 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $28 | $25–$31 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $13 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $27 | $24–$31 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.07 | $8.10–$10 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $22 | $20–$25 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $55 | $48–$61 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $29 | $26–$33 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $39 | $35–$44 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $35 | $31–$39 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $20 | $18–$23 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $91 | $82–$102 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $29 | $26–$33 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $30 | $27–$34 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $44 | $39–$49 |
| b59 | Night Walk | modern | $150 | — | $65 | $58–$74 |
| b60 | Moonlight | ISBN | $150 | $49 | $94 | $84–$105 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $18 | $16–$20 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $121 | $108–$135 |
| b63 | the Double Helix | modern | $110 | $9.91 | $32 | $28–$36 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $91 | $81–$102 |
| b65 | a President's Odyssey | modern | $250 | $11 | $43 | $38–$49 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $11–$14 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $11–$14 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $21 | $19–$24 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $8.00 | $7.06–$8.96 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $33 | $30–$38 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $49 | $44–$55 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $41 | $37–$46 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $55 | $49–$61 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $40 | $36–$45 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $16 | $14–$18 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $37 | $33–$41 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $125 | $112–$142 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $56 | $50–$63 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $70 | $62–$79 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $115 | $102–$128 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $174 | $155–$197 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $112 | $100–$125 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $146 | $130–$165 |
| b84 | Katooticut | pre-1950 | $200 | — | $95 | $84–$106 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $66 | $59–$74 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $46 | $40–$51 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $45 | $40–$51 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $147 | $132–$167 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $226 | $202–$253 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $423 | $373–$474 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.14 | 28/78 |
| Good+ without shipping (v2) | 78 | ×0.88 | 48/78 |
| Good+ without shipping (round 1) | 7 | ×0.82 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.04 | 36/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.15; tightest b87 ×0.48, b60 ×0.52, b78 ×0.59, b73 ×0.60.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 15 of 78.
- b30 My Travels in Europe and America, 1893: consensus $866 vs ceiling $28 (×30.99); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $20 vs ceiling $3.98 (×5.09); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $43 vs ceiling $11 (×3.76); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $32 vs ceiling $9.91 (×3.25); P(the listing is a mismatch) = 1.00
- b87 the Gospel of the Red Man: an indian bible: consensus $47 vs ceiling $22 (×2.14); P(the listing is a mismatch) = 0.06
- b60 Moonlight: consensus $99 vs ceiling $49 (×2.01); P(the listing is a mismatch) = 0.03
- b78 the Celtic Temperament: and other essays: consensus $57 vs ceiling $33 (×1.73); P(the listing is a mismatch) = 0.02
- b73 Helena's Household: tale of Rome in the first cent: consensus $56 vs ceiling $33 (×1.71); P(the listing is a mismatch) = 0.02
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $10 vs ceiling $6.22 (×1.67); P(the listing is a mismatch) = 0.01
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $68 vs ceiling $41 (×1.66); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $178 vs ceiling $125 (×1.42); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $40 vs ceiling $29 (×1.40); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $36 vs ceiling $27 (×1.32); P(the listing is a mismatch) = 0.01
- b80 the United States with Excursions to Mexico, Cuba,: consensus $116 vs ceiling $89 (×1.30); P(the listing is a mismatch) = 0.01
- b24 The Works of William Shakespeare: Complete: consensus $13 vs ceiling $9.99 (×1.27); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.41 | 0.32 | -0.02 | -0.2 | -0.07 | -1.3 | 2.2 |
| haiku55-low | ×1.40 | 0.49 | -0.01 | -0.1 | -0.16 | -2.0 | 1.9 |
| terra61-low | ×1.28 | 0.32 | -0.10 | -0.9 | -0.03 | -0.6 | 1.3 |
| sonnet55-low | ×1.05 | 0.77 | -0.23 | -0.8 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.38 | 0.42 | -0.18 | -1.1 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.27 | 0.19 | +0.08 | **+2.1** | +0.02 | +1.0 | 2.6 |
| terra61-medium | ×1.27 | 0.18 | +0.00 | +0.1 | +0.02 | +1.0 | 3.1 |
| haiku55-high | ×1.35 | 0.38 | -0.07 | -0.5 | -0.06 | -1.0 | 2.9 |
| terra61-high | ×1.25 | 0.24 | +0.18 | +2.0 | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.36 | 0.35 | -0.14 | -1.1 | -0.07 | -1.2 | 5.6 |
| sol62-medium | ×1.10 | 0.19 | -0.02 | -0.4 | +0.03 | +1.8 | 5.8 |
| sol62-high | ×1.10 | 0.19 | +0.10 | **+2.4** | +0.03 | +1.8 | 10.4 |
| astra62-high | ×1.03 | 0.23 | +0.12 | +1.4 | +0.12 | **+3.2** | 7.0 |
| bf1_good | ×0.69 | 0.63 | +nan | +nan | +0.17 | +0.9 | — |
| reference | **×1.67** | 0.55 | -0.01 | -0.1 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b49 ×1.29; b52 ×1.27; b39 ×1.27; b64 ×1.27; b86 ×1.27

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $866)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.72; annotators say $22)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $20)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $32)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $43)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low errs differently on pre-1950 books (+0.08 log, z +2.1)
- sol62-high errs differently on pre-1950 books (+0.10 log, z +2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- reference is biased ×1.67

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 20 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.28, σ 0.18 | ×1.22, σ 0.18 | ×1.31, σ 0.17 | ×1.27, σ 0.19 |
| terra61-medium | ×1.28, σ 0.17 | ×1.26, σ 0.18 | ×1.27, σ 0.16 | ×1.27, σ 0.18 |
| sol62-medium | ×1.09, σ 0.16 | ×1.11, σ 0.16 | ×1.09, σ 0.20 | ×1.10, σ 0.19 |
| sol62-high | ×1.10, σ 0.17 | ×1.06, σ 0.18 | ×1.15, σ 0.20 | ×1.10, σ 0.19 |
| bookfinder | ×1.13, σ 0.41 (up 0.48 / down 0.32), mismatch 0.03, hit 97% | ×1.37, σ 0.48 (up 0.66 / down 0.26), mismatch 0.15, hit 72% | ×1.28, σ 0.55 (up 0.70 / down 0.39), mismatch 0.06, hit 74% | up 0.63 / down 0.33, mismatch 0.09 |
| value prior (median, spread) | $8, ×1.9 | $10, ×1.8 | $19, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 72% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.12 |
| 1 | terra61-medium | 0.048 | 1.45 |
| 2 | sol61-low | 0.063 | 1.14 |
| 3 | sol62-medium | 0.131 | 1.05 |
| 4 | sol62-high | 0.260 | 1.04 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.183
- sol61-low: +0.139
- sol62-medium: +0.041
- sol62-high: +0.012

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 62% | 100% | 70% | 14% | 0% | 0.111 | 0.27 | terra61-medium → sol61-low |
| $10–$30 | 36% | 100% | 100% | 59% | 2% | 0.194 | 0.75 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 3% | 100% | 100% | 100% | 31% | 0.324 | 4.82 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 82% | 33% | 2% | 0.146 | 0.56 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 50% | 100% | 82% | 17% | 0% | 0.122 | 0.29 | terra61-medium → sol61-low |
| $10–$30 | 46% | 100% | 100% | 65% | 2% | 0.200 | 0.84 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 4% | 100% | 100% | 100% | 17% | 0.287 | 4.69 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 91% | 42% | 1% | 0.164 | 0.71 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 22% | 100% | 71% | 4% | 0% | 0.098 | 0.34 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 37% | 6% | 0.174 | 1.20 | terra61-medium → sol61-low |
| $30–$100 | 25% | 100% | 100% | 100% | 24% | 0.304 | 4.74 | terra61-medium → sol62-medium → sol61-low |
| $100– | 2% | 100% | 100% | 100% | 100% | 0.502 | 6.56 | terra61-medium → sol62-medium → sol61-low → sol62-high |
| all | 100% | 100% | 94% | 47% | 11% | 0.196 | 2.00 | |

Candidates the menu passed over: bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium + sol62-high | 1.11 | — | 0.97 | 0.135 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.11 | +0.01 ± 0.01 | 0.98 | 0.133 | 4% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.12 | +0.02 ± 0.05 | 0.94 | 0.177 | 2% | 90 |
| cascade | 1.14 | +0.03 ± 0.04 | 0.97 | 0.172 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.14 | +0.04 ± 0.04 | 0.97 | 0.175 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.15 | +0.05 ± 0.04 | 0.99 | 0.167 | 2% | 90 |
| greedy, ≤3 tiers | 1.16 | +0.05 ± 0.04 | 0.99 | 0.165 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.16 | +0.05 ± 0.04 | 0.99 | 0.165 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.16 | +0.05 ± 0.03 | 0.91 | 0.254 | 100% | 90 |
| menu: sol61-low + terra61-medium | 1.18 | +0.07 ± 0.04 | 1.07 | 0.108 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.18 | +0.07 ± 0.02 | 0.97 | 0.211 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.18 | +0.07 ± 0.04 | 1.07 | 0.113 | 7% | 90 |
| cascade, then BookFinder ceiling | 1.19 | +0.09 ± 0.05 | 0.94 | 0.253 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.19 | +0.09 ± 0.03 | 0.95 | 0.241 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.25 | +0.14 ± 0.04 | 1.06 | 0.190 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.25 | +0.14 ± 0.09 | 1.06 | 0.187 | 5% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.26 | +0.16 ± 0.10 | 1.08 | 0.183 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.27 | +0.17 ± 0.09 | 1.10 | 0.171 | 4% | 90 |
| menu: sol61-low + sol62-medium | 1.29 | +0.18 ± 0.10 | 1.12 | 0.167 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.29 | +0.19 ± 0.06 | 1.12 | 0.178 | 4% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.30 | +0.19 ± 0.06 | 1.12 | 0.175 | 0% | 90 |
| menu: terra61-medium + sol62-high | 1.30 | +0.20 ± 0.07 | 1.17 | 0.130 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.31 | +0.20 ± 0.07 | 1.17 | 0.134 | 11% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.33 | +0.22 ± 0.09 | 1.06 | 0.268 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.33 | +0.23 ± 0.07 | 1.15 | 0.184 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.34 | +0.23 ± 0.06 | 1.09 | 0.249 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.34 | +0.24 ± 0.08 | 1.18 | 0.163 | 7% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.35 | +0.24 ± 0.09 | 1.09 | 0.253 | 100% | 90 |
| menu: terra61-medium + sol62-medium | 1.37 | +0.26 ± 0.08 | 1.21 | 0.158 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.39 | +0.28 ± 0.08 | 1.16 | 0.230 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.43 | +0.32 ± 0.13 | 1.26 | 0.167 | 12% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.43 | +0.33 ± 0.09 | 1.26 | 0.176 | 20% | 90 |
| menu: sol61-low + sol62-high | 1.44 | +0.33 ± 0.14 | 1.28 | 0.156 | 0% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.46 | +0.35 ± 0.09 | 1.22 | 0.238 | 100% | 90 |
| menu: sol62-medium + sol62-high | 1.47 | +0.36 ± 0.10 | 1.32 | 0.154 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.48 | +0.37 ± 0.12 | 1.26 | 0.216 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.54 | +0.44 ± 0.15 | 1.39 | 0.150 | 20% | 90 |
| BookFinder first, then sol62-medium | 1.57 | +0.46 ± 0.15 | 1.36 | 0.212 | 100% | 90 |
| menu: sol62-medium | 1.61 | +0.50 ± 0.16 | 1.48 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.61 | +0.50 ± 0.16 | 1.48 | 0.131 | 0% | 90 |
| menu: terra61-medium | 1.61 | +0.50 ± 0.22 | 1.56 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.61 | +0.50 ± 0.22 | 1.56 | 0.048 | 0% | 90 |
| menu: bookfinder + terra61-medium | 1.63 | +0.53 ± 0.21 | 1.57 | 0.063 | 21% | 90 |
| menu: bookfinder + sol61-low | 1.66 | +0.55 ± 0.19 | 1.57 | 0.085 | 24% | 90 |
| menu: sol61-low | 1.67 | +0.57 ± 0.20 | 1.61 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.67 | +0.57 ± 0.20 | 1.61 | 0.063 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.68 | +0.58 ± 0.12 | 1.41 | 0.268 | 11% | 90 |
| BookFinder first, then terra61-medium | 1.68 | +0.58 ± 0.21 | 1.55 | 0.130 | 100% | 90 |
| menu: sol62-high | 1.69 | +0.59 ± 0.13 | 1.43 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.69 | +0.59 ± 0.13 | 1.43 | 0.260 | 0% | 90 |
| BookFinder first, then sol61-low | 1.69 | +0.59 ± 0.18 | 1.55 | 0.144 | 100% | 90 |
| BookFinder first, then sol62-high | 1.73 | +0.62 ± 0.12 | 1.39 | 0.341 | 100% | 90 |
| sol62-high (raw) | 2.48 | +1.37 ± 0.33 | 2.22 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.63 | +1.52 ± 0.49 | 2.50 | 0.131 | 0% | 90 |
| fixed routing | 3.98 | +2.88 ± 0.73 | 3.88 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.78 | +3.67 ± 0.86 | 4.73 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.14 | +4.04 ± 0.96 | 5.06 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.14 | +4.04 ± 0.96 | 5.06 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.41 | +4.30 ± 0.93 | 5.35 | 0.063 | 0% | 90 |
| prior only | 6.97 | +5.87 ± 1.07 | 6.97 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low | 1.82 | — | 1.76 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.82 | +0.00 ± 0.00 | 1.76 | 0.062 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.85 | +0.03 ± 0.27 | 1.72 | 0.129 | 0% | 30 |
| BookFinder first, then sol61-low | 1.85 | +0.03 ± 0.08 | 1.70 | 0.144 | 100% | 30 |
| menu: sol61-low + terra61-medium | 1.85 | +0.03 ± 0.26 | 1.75 | 0.105 | 0% | 30 |
| menu: bookfinder + sol61-low | 1.85 | +0.03 ± 0.02 | 1.77 | 0.081 | 25% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.85 | +0.03 ± 0.26 | 1.75 | 0.108 | 5% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.87 | +0.05 ± 0.28 | 1.75 | 0.119 | 5% | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.92 | +0.09 ± 0.14 | 1.70 | 0.219 | 100% | 30 |
| menu: sol61-low + sol62-high | 1.92 | +0.09 ± 0.11 | 1.76 | 0.155 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.92 | +0.10 ± 0.28 | 1.73 | 0.187 | 100% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.93 | +0.11 ± 0.11 | 1.76 | 0.164 | 10% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.93 | +0.11 ± 0.29 | 1.74 | 0.199 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.95 | +0.12 ± 0.34 | 1.79 | 0.159 | 2% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.96 | +0.14 ± 0.35 | 1.79 | 0.171 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.97 | +0.15 ± 0.35 | 1.80 | 0.173 | 2% | 30 |
| terra61-high (bias-corrected) | 1.98 | +0.16 ± 0.33 | 1.90 | 0.083 | 0% | 30 |
| cascade | 1.99 | +0.17 ± 0.33 | 1.84 | 0.156 | 0% | 30 |
| menu: sol61-low + sol62-medium | 1.99 | +0.17 ± 0.36 | 1.83 | 0.160 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.99 | +0.17 ± 0.33 | 1.84 | 0.157 | 0% | 30 |
| menu: terra61-medium | 2.00 | +0.18 ± 0.20 | 1.95 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 2.00 | +0.18 ± 0.20 | 1.95 | 0.050 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 2.00 | +0.18 ± 0.36 | 1.84 | 0.163 | 4% | 30 |
| menu: bookfinder + terra61-medium | 2.01 | +0.18 ± 0.20 | 1.94 | 0.065 | 22% | 30 |
| BookFinder first, then terra61-medium | 2.01 | +0.19 ± 0.25 | 1.88 | 0.132 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 2.01 | +0.19 ± 0.22 | 1.89 | 0.120 | 7% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.01 | +0.19 ± 0.35 | 1.86 | 0.153 | 1% | 30 |
| greedy, ≤3 tiers | 2.02 | +0.20 ± 0.35 | 1.87 | 0.152 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.02 | +0.20 ± 0.35 | 1.87 | 0.152 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.02 | +0.20 ± 0.27 | 1.82 | 0.198 | 100% | 30 |
| cascade, then BookFinder ceiling | 2.03 | +0.21 ± 0.34 | 1.79 | 0.238 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.04 | +0.22 ± 0.34 | 1.79 | 0.250 | 100% | 30 |
| menu: sol62-high | 2.05 | +0.22 ± 0.28 | 1.80 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 2.05 | +0.22 ± 0.28 | 1.80 | 0.244 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.05 | +0.22 ± 0.35 | 1.79 | 0.254 | 100% | 30 |
| menu: bookfinder + sol62-high | 2.05 | +0.22 ± 0.28 | 1.80 | 0.250 | 10% | 30 |
| menu: terra61-medium + sol62-high | 2.06 | +0.23 ± 0.22 | 1.93 | 0.123 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 2.08 | +0.25 ± 0.36 | 1.83 | 0.242 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.11 | +0.29 ± 0.35 | 1.87 | 0.245 | 100% | 30 |
| BookFinder first, then sol62-high | 2.12 | +0.29 ± 0.28 | 1.79 | 0.326 | 100% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.19 | +0.36 ± 0.35 | 2.02 | 0.170 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.19 | +0.37 ± 0.35 | 2.02 | 0.174 | 5% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.27 | +0.45 ± 0.35 | 2.01 | 0.259 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.28 | +0.46 ± 0.38 | 2.11 | 0.164 | 7% | 30 |
| menu: terra61-medium + sol62-medium | 2.31 | +0.49 ± 0.38 | 2.15 | 0.159 | 0% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.33 | +0.51 ± 0.48 | 2.10 | 0.232 | 100% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.35 | +0.53 ± 0.38 | 2.11 | 0.248 | 100% | 30 |
| menu: sol62-medium + sol62-high | 2.37 | +0.55 ± 0.48 | 2.22 | 0.150 | 0% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.38 | +0.56 ± 0.48 | 2.21 | 0.165 | 17% | 30 |
| BookFinder first, then sol62-medium | 2.47 | +0.64 ± 0.59 | 2.26 | 0.209 | 100% | 30 |
| menu: sol62-medium | 2.50 | +0.68 ± 0.60 | 2.37 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.50 | +0.68 ± 0.60 | 2.37 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 2.52 | +0.69 ± 0.59 | 2.37 | 0.143 | 18% | 30 |
| astra62-high (bias-corrected) | 2.57 | +0.74 ± 0.55 | 2.14 | 0.425 | 0% | 30 |
| terra61-low (bias-corrected) | 2.75 | +0.93 ± 0.46 | 2.73 | 0.022 | 0% | 30 |
| luna6-low (bias-corrected) | 2.76 | +0.93 ± 0.61 | 2.73 | 0.023 | 0% | 30 |
| sol62-high (raw) | 2.80 | +0.98 ± 0.84 | 2.56 | 0.244 | 0% | 30 |
| sol62-medium (raw) | 3.28 | +1.46 ± 1.39 | 3.15 | 0.127 | 0% | 30 |
| fixed routing | 3.41 | +1.58 ± 0.80 | 3.31 | 0.101 | 79% | 30 |
| haiku55-xhigh (bias-corrected) | 3.43 | +1.61 ± 0.93 | 3.36 | 0.068 | 0% | 30 |
| astra62-high (raw) | 3.52 | +1.69 ± 1.42 | 3.09 | 0.425 | 0% | 30 |
| haiku55-high (bias-corrected) | 3.60 | +1.78 ± 0.91 | 3.57 | 0.029 | 0% | 30 |
| haiku55-medium (bias-corrected) | 3.62 | +1.80 ± 0.95 | 3.60 | 0.023 | 0% | 30 |
| haiku55-low (bias-corrected) | 3.92 | +2.10 ± 1.14 | 3.90 | 0.020 | 0% | 30 |
| bookfinder alone (prior on a miss) | 4.50 | +2.68 ± 1.39 | 4.42 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.50 | +2.68 ± 1.39 | 4.42 | 0.082 | 100% | 30 |
| terra61-high (raw) | 4.98 | +3.15 ± 1.65 | 4.89 | 0.083 | 0% | 30 |
| sonnet55-low (bias-corrected) | 5.80 | +3.98 ± 1.34 | 5.78 | 0.018 | 0% | 30 |
| prior only | 5.97 | +4.15 ± 1.53 | 5.97 | 0.000 | 0% | 30 |
| sol61-low (raw) | 6.36 | +4.54 ± 1.71 | 6.30 | 0.062 | 0% | 30 |
| terra61-medium (raw) | 6.43 | +4.61 ± 1.92 | 6.38 | 0.050 | 0% | 30 |
| luna6-low (raw) | 7.35 | +5.52 ± 2.15 | 7.32 | 0.023 | 0% | 30 |
| terra61-low (raw) | 7.63 | +5.81 ± 2.35 | 7.61 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 8.80 | +6.98 ± 2.55 | 8.73 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 9.35 | +7.53 ± 3.33 | 9.32 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 10.02 | +8.19 ± 2.96 | 9.99 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 10.24 | +8.42 ± 2.68 | 10.22 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.21 | +9.39 ± 2.97 | 11.19 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: terra61-medium + sol62-high | 1.74 | — | 1.61 | 0.130 | 0% | 90 |
| menu: sol61-low + terra61-medium | 1.74 | +0.01 ± 0.13 | 1.64 | 0.108 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.75 | +0.01 ± 0.14 | 1.64 | 0.113 | 7% | 90 |
| menu: bookfinder + sol62-medium | 1.76 | +0.02 ± 0.20 | 1.61 | 0.150 | 20% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.77 | +0.03 ± 0.03 | 1.63 | 0.134 | 11% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.77 | +0.03 ± 0.06 | 1.59 | 0.184 | 100% | 90 |
| BookFinder first, then sol62-medium | 1.77 | +0.04 ± 0.20 | 1.56 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.80 | +0.06 ± 0.11 | 1.63 | 0.171 | 4% | 90 |
| menu: sol61-low + sol62-medium | 1.80 | +0.06 ± 0.12 | 1.64 | 0.167 | 0% | 90 |
| menu: sol62-medium | 1.81 | +0.07 ± 0.21 | 1.68 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.81 | +0.07 ± 0.21 | 1.68 | 0.131 | 0% | 90 |
| menu: sol62-medium + sol62-high | 1.82 | +0.08 ± 0.17 | 1.67 | 0.154 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.85 | +0.11 ± 0.11 | 1.68 | 0.163 | 7% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.85 | +0.11 ± 0.15 | 1.66 | 0.190 | 100% | 90 |
| menu: terra61-medium + sol62-medium | 1.86 | +0.12 ± 0.11 | 1.70 | 0.158 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.87 | +0.13 ± 0.11 | 1.62 | 0.253 | 100% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.87 | +0.13 ± 0.20 | 1.69 | 0.176 | 20% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.88 | +0.14 ± 0.11 | 1.74 | 0.135 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.88 | +0.14 ± 0.11 | 1.75 | 0.133 | 4% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.89 | +0.15 ± 0.20 | 1.65 | 0.238 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.89 | +0.15 ± 0.12 | 1.66 | 0.230 | 100% | 90 |
| menu: sol62-high | 1.92 | +0.18 ± 0.16 | 1.66 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.92 | +0.18 ± 0.16 | 1.66 | 0.260 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.93 | +0.19 ± 0.16 | 1.66 | 0.268 | 11% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.94 | +0.20 ± 0.15 | 1.77 | 0.167 | 2% | 90 |
| menu: sol61-low + sol62-high | 1.94 | +0.21 ± 0.15 | 1.79 | 0.156 | 0% | 90 |
| menu: terra61-medium | 1.95 | +0.21 ± 0.25 | 1.90 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.95 | +0.21 ± 0.25 | 1.90 | 0.048 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.95 | +0.21 ± 0.14 | 1.78 | 0.167 | 12% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.95 | +0.21 ± 0.14 | 1.76 | 0.187 | 5% | 90 |
| greedy, ≤3 tiers | 1.95 | +0.21 ± 0.15 | 1.78 | 0.165 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.95 | +0.21 ± 0.15 | 1.78 | 0.165 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.97 | +0.23 ± 0.14 | 1.73 | 0.241 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.97 | +0.23 ± 0.12 | 1.76 | 0.211 | 100% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.98 | +0.24 ± 0.15 | 1.79 | 0.183 | 0% | 90 |
| BookFinder first, then sol62-high | 1.98 | +0.24 ± 0.16 | 1.64 | 0.341 | 100% | 90 |
| menu: bookfinder + terra61-medium | 1.99 | +0.25 ± 0.24 | 1.93 | 0.063 | 21% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.01 | +0.28 ± 0.11 | 1.84 | 0.175 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.02 | +0.28 ± 0.11 | 1.84 | 0.178 | 4% | 90 |
| BookFinder first, then sol61-low + sol62-high | 2.02 | +0.28 ± 0.14 | 1.81 | 0.216 | 100% | 90 |
| menu: sol61-low | 2.03 | +0.29 ± 0.18 | 1.97 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.03 | +0.29 ± 0.18 | 1.97 | 0.063 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.04 | +0.30 ± 0.14 | 1.77 | 0.268 | 100% | 90 |
| menu: bookfinder + sol61-low | 2.04 | +0.30 ± 0.17 | 1.95 | 0.085 | 24% | 90 |
| BookFinder first, then terra61-medium | 2.04 | +0.31 ± 0.24 | 1.91 | 0.130 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.07 | +0.33 ± 0.11 | 1.82 | 0.249 | 100% | 90 |
| BookFinder first, then sol61-low | 2.07 | +0.33 ± 0.16 | 1.93 | 0.144 | 100% | 90 |
| cascade | 2.14 | +0.40 ± 0.20 | 1.97 | 0.172 | 0% | 90 |
| cascade, then BookFinder ceiling | 2.25 | +0.51 ± 0.21 | 1.99 | 0.253 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.66 | +0.92 ± 0.28 | 2.49 | 0.175 | 0% | 90 |
| sol62-high (raw) | 2.67 | +0.93 ± 0.28 | 2.41 | 0.260 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.76 | +1.03 ± 0.32 | 2.59 | 0.177 | 2% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.83 | +1.09 ± 0.32 | 2.58 | 0.254 | 100% | 90 |
| sol62-medium (raw) | 2.85 | +1.11 ± 0.49 | 2.72 | 0.131 | 0% | 90 |
| fixed routing | 4.22 | +2.48 ± 0.67 | 4.11 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.94 | +3.21 ± 0.84 | 4.90 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.18 | +3.44 ± 0.88 | 5.10 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.18 | +3.44 ± 0.88 | 5.10 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.60 | +3.86 ± 0.88 | 5.53 | 0.063 | 0% | 90 |
| prior only | 6.97 | +5.23 ± 0.98 | 6.97 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90, sol62-high 54/90

## Frozen policies on 60 new books

EM, priors and BookFinder hit rates fit on the first 30 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source. This is the round-2 recommendation tested on books it never saw.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium | 1.32 | — | 1.21 | 0.108 | 0% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.39 | +0.07 ± 0.05 | 1.21 | 0.184 | 0% | 60 |
| menu: bookfinder + sol61-low + terra61-medium | 1.40 | +0.08 ± 0.05 | 1.26 | 0.138 | 37% | 60 |
| menu: terra61-medium + sol62-medium | 1.43 | +0.11 ± 0.10 | 1.25 | 0.174 | 0% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.45 | +0.13 ± 0.09 | 1.23 | 0.224 | 26% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.45 | +0.13 ± 0.07 | 1.27 | 0.182 | 27% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.46 | +0.14 ± 0.06 | 1.25 | 0.214 | 15% | 60 |
| BookFinder first, then sol61-low + terra61-medium | 1.47 | +0.15 ± 0.08 | 1.29 | 0.186 | 100% | 60 |
| menu: sol61-low + terra61-medium + sol62-high | 1.49 | +0.17 ± 0.09 | 1.31 | 0.173 | 0% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.50 | +0.18 ± 0.08 | 1.29 | 0.203 | 0% | 60 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.50 | +0.18 ± 0.08 | 1.25 | 0.258 | 100% | 60 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.51 | +0.19 ± 0.11 | 1.30 | 0.205 | 0% | 60 |
| menu: sol61-low + sol62-medium | 1.52 | +0.20 ± 0.12 | 1.34 | 0.179 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.54 | +0.22 ± 0.11 | 1.32 | 0.221 | 100% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.56 | +0.24 ± 0.07 | 1.29 | 0.263 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.56 | +0.24 ± 0.11 | 1.34 | 0.214 | 14% | 60 |
| menu: bookfinder + sol61-low + sol62-high | 1.56 | +0.24 ± 0.15 | 1.37 | 0.193 | 41% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.56 | +0.24 ± 0.20 | 1.37 | 0.196 | 17% | 60 |
| menu: bookfinder + terra61-medium + sol62-high | 1.57 | +0.25 ± 0.11 | 1.33 | 0.244 | 50% | 60 |
| menu: bookfinder + sol62-medium + sol62-high | 1.60 | +0.28 ± 0.11 | 1.38 | 0.221 | 58% | 60 |
| BookFinder first, then terra61-medium + sol62-high | 1.60 | +0.28 ± 0.12 | 1.35 | 0.257 | 100% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.61 | +0.29 ± 0.22 | 1.41 | 0.196 | 26% | 60 |
| menu: terra61-medium + sol62-high | 1.61 | +0.29 ± 0.12 | 1.36 | 0.247 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.61 | +0.29 ± 0.13 | 1.35 | 0.268 | 100% | 60 |
| menu: sol61-low + sol62-high | 1.64 | +0.32 ± 0.20 | 1.44 | 0.200 | 0% | 60 |
| menu: sol61-low + sol62-medium + sol62-high | 1.64 | +0.32 ± 0.16 | 1.44 | 0.203 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-high | 1.65 | +0.33 ± 0.16 | 1.42 | 0.235 | 100% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.66 | +0.34 ± 0.20 | 1.41 | 0.244 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-medium | 1.66 | +0.34 ± 0.21 | 1.47 | 0.190 | 13% | 60 |
| BookFinder first, then terra61-medium + sol62-medium | 1.67 | +0.35 ± 0.22 | 1.44 | 0.231 | 100% | 60 |
| BookFinder first, then sol62-medium + sol62-high | 1.67 | +0.35 ± 0.12 | 1.42 | 0.251 | 100% | 60 |
| menu: sol61-low | 1.71 | +0.39 ± 0.21 | 1.65 | 0.063 | 0% | 60 |
| sol61-low (bias-corrected) | 1.71 | +0.39 ± 0.21 | 1.65 | 0.063 | 0% | 60 |
| menu: sol62-medium + sol62-high | 1.73 | +0.41 ± 0.16 | 1.55 | 0.176 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-medium | 1.73 | +0.41 ± 0.22 | 1.49 | 0.244 | 100% | 60 |
| menu: bookfinder + sol61-low | 1.74 | +0.42 ± 0.17 | 1.62 | 0.118 | 68% | 60 |
| menu: bookfinder + terra61-medium | 1.81 | +0.49 ± 0.20 | 1.70 | 0.114 | 79% | 60 |
| menu: bookfinder + sol62-high | 1.83 | +0.51 ± 0.15 | 1.51 | 0.316 | 57% | 60 |
| BookFinder first, then sol61-low | 1.83 | +0.51 ± 0.18 | 1.69 | 0.144 | 100% | 60 |
| menu: sol62-medium | 1.84 | +0.52 ± 0.26 | 1.71 | 0.133 | 0% | 60 |
| sol62-medium (bias-corrected) | 1.84 | +0.52 ± 0.26 | 1.71 | 0.133 | 0% | 60 |
| BookFinder first, then terra61-medium | 1.84 | +0.53 ± 0.20 | 1.72 | 0.128 | 100% | 60 |
| menu: bookfinder + sol62-medium | 1.90 | +0.58 ± 0.28 | 1.71 | 0.183 | 61% | 60 |
| BookFinder first, then sol62-high | 1.93 | +0.61 ± 0.17 | 1.59 | 0.337 | 100% | 60 |
| menu: terra61-medium | 1.95 | +0.63 ± 0.31 | 1.90 | 0.047 | 0% | 60 |
| terra61-medium (bias-corrected) | 1.95 | +0.63 ± 0.31 | 1.90 | 0.047 | 0% | 60 |
| BookFinder first, then sol62-medium | 1.95 | +0.63 ± 0.28 | 1.74 | 0.214 | 100% | 60 |
| menu: sol62-high | 2.01 | +0.69 ± 0.21 | 1.74 | 0.269 | 0% | 60 |
| sol62-high (bias-corrected) | 2.01 | +0.69 ± 0.21 | 1.74 | 0.269 | 0% | 60 |
| menu: bookfinder | 5.70 | +4.38 ± 1.25 | 5.61 | 0.081 | 100% | 60 |

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 46 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-medium** (API 16.7¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-medium** | +0.05 ± 0.04 | +0.19 ± 0.35 | +0.20 ± 0.15 | +0.24 ± 0.20 | 1.4 | 16.7 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.05 ± 0.04 | +0.20 ± 0.35 | +0.21 ± 0.15 | +0.07 ± 0.05 | 1.6 | 16.5 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.01 ± 0.01 | +0.05 ± 0.28 | +0.14 ± 0.11 | +0.13 ± 0.07 | 1.8 | 13.3 | no |
| menu: sol61-low + terra61-medium | +0.07 ± 0.04 | +0.03 ± 0.26 | +0.01 ± 0.13 | best | 1.8 | 10.8 | no |
| menu: sol61-low + sol62-medium | +0.18 ± 0.10 | +0.17 ± 0.36 | +0.06 ± 0.12 | +0.20 ± 0.12 | 1.8 | 16.7 | no |
| menu: sol61-low + terra61-medium + sol62-high | best | +0.03 ± 0.27 | +0.14 ± 0.11 | +0.17 ± 0.09 | 1.8 | 13.5 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.07 ± 0.04 | +0.03 ± 0.26 | +0.01 ± 0.14 | +0.08 ± 0.05 | 1.8 | 11.3 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.17 ± 0.09 | +0.18 ± 0.36 | +0.06 ± 0.11 | +0.34 ± 0.21 | 1.9 | 17.1 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.16 ± 0.10 | +0.14 ± 0.35 | +0.24 ± 0.15 | +0.32 ± 0.16 | 2.0 | 18.3 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.14 ± 0.09 | +0.15 ± 0.35 | +0.21 ± 0.14 | +0.24 ± 0.11 | 2.1 | 18.7 | no |
| menu: terra61-medium | +0.50 ± 0.22 | +0.18 ± 0.20 | +0.21 ± 0.25 | +0.63 ± 0.31 | 2.3 | 4.8 | no |
| menu: sol61-low + sol62-high | +0.33 ± 0.14 | +0.09 ± 0.11 | +0.21 ± 0.15 | +0.32 ± 0.20 | 2.3 | 15.6 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.32 ± 0.13 | +0.11 ± 0.11 | +0.21 ± 0.14 | +0.24 ± 0.15 | 2.4 | 16.7 | no |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | +0.22 ± 0.09 | +0.22 ± 0.35 | +0.30 ± 0.14 | +0.29 ± 0.13 | 2.4 | 26.8 | no |
| menu: bookfinder + terra61-medium | +0.53 ± 0.21 | +0.18 ± 0.20 | +0.25 ± 0.24 | +0.49 ± 0.20 | 2.5 | 6.3 | no |
| BookFinder first, then sol61-low + sol62-medium | +0.24 ± 0.09 | +0.25 ± 0.36 | +0.13 ± 0.11 | +0.41 ± 0.22 | 2.7 | 25.3 | no |
| BookFinder first, then terra61-medium | +0.58 ± 0.21 | +0.19 ± 0.25 | +0.31 ± 0.24 | +0.53 ± 0.20 | 2.8 | 13.0 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.20 ± 0.07 | +0.19 ± 0.22 | +0.03 ± 0.03 | +0.25 ± 0.11 | 2.8 | 13.4 | no |
| menu: sol61-low | +0.57 ± 0.20 | best | +0.29 ± 0.18 | +0.39 ± 0.21 | 2.8 | 6.3 | no |
| menu: terra61-medium + sol62-high | +0.20 ± 0.07 | +0.23 ± 0.22 | best | +0.29 ± 0.12 | 2.8 | 13.0 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.11 | terra61-medium → sol61-low | $2.00 | 0.41 | 0.080 |
| b02 | ISBN | $6.07 | $5.92 | terra61-medium → sol61-low | $3.00 | 0.53 | 0.080 |
| b03 | modern | $8.49 | $6.30 | terra61-medium | $2.00 | 0.64 | 0.080 |
| b04 | ISBN | $17 | $22 | terra61-medium → sol61-low → sol62-medium | $10 | 0.65 | 0.080 |
| b05 | modern | $11 | $6.15 | terra61-medium → sol61-low | $2.00 | 0.54 | 0.080 |
| b06 | ISBN | $23 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 0.66 | 0.065 |
| b07 | modern | $25 | $18 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.67 | 0.065 |
| b08 | pre-1950 | $60 | $55 | terra61-medium → sol61-low → sol62-medium | $52 | 4.38 | 0.505 |
| b09 | pre-1950 | $190 | $124 | terra61-medium → sol62-medium → sol61-low → sol62-high | $116 | 10.09 | 0.495 |
| b10 | pre-1950 | $600 | $178 | terra61-medium → sol62-high → sol61-low → sol62-medium | $165 | 27.79 | 0.485 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.30 | 0.048 |
| b12 | ISBN | $25 | $20 | terra61-medium → sol62-medium → sol61-low | $11 | 1.77 | 0.048 |
| b13 | modern | $25 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.36 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low | $6.00 | 0.42 | 0.048 |
| b15 | ISBN | $50 | $10 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.048 |
| b16 | modern | $70 | $41 | terra61-medium → sol61-low → sol62-medium | $47 | 7.64 | 0.077 |
| b17 | modern | $82 | $33 | terra61-medium → sol61-low → sol62-medium → sol62-high | $14 | 15.61 | 0.077 |
| b18 | ISBN | $100 | $104 | terra61-medium → sol62-medium → sol61-low | $106 | 6.84 | 0.077 |
| b19 | modern | $119 | $33 | terra61-medium → sol62-medium → sol61-low | $32 | 5.54 | 0.077 |
| b20 | modern | $447 | $99 | terra61-medium → sol61-low → sol62-medium → sol62-high | $90 | 8.30 | 0.077 |
| b21 | pre-1950 | $9.38 | $10 | terra61-medium → sol61-low | $4.00 | 0.50 | 0.157 |
| b22 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.67 | 0.125 |
| b23 | pre-1950 | $23 | $15 | terra61-medium → sol61-low | $7.00 | 0.40 | 0.110 |
| b24 | pre-1950 | $25 | $13 | terra61-medium → sol61-low | $6.00 | 0.36 | 0.138 |
| b25 | pre-1950 | $35 | $24 | terra61-medium → sol61-low | $12 | 0.93 | 0.238 |
| b26 | pre-1950 | $80 | $53 | terra61-medium → sol61-low → sol62-medium | $56 | 4.26 | 0.396 |
| b27 | pre-1950 | $100 | $31 | terra61-medium → sol61-low → sol62-medium → sol62-high | $31 | 7.03 | 0.155 |
| b28 | pre-1950 | $112 | $49 | terra61-medium → sol61-low → sol62-medium | $54 | 4.17 | 0.440 |
| b29 | pre-1950 | $300 | $36 | terra61-medium → sol61-low → sol62-medium | $34 | 2.83 | 0.505 |
| b30 | pre-1950 | $530 | $866 | terra61-medium → sol62-medium → sol61-low → sol62-high | $899 | 56.87 | 0.694 |
| b31 | ISBN | $4.89 | $3.81 | terra61-medium → sol61-low | $1.00 | 0.30 | 0.052 |
| b32 | ISBN | $2.51 | $4.55 | terra61-medium → sol61-low | $2.00 | 0.09 | 0.052 |
| b33 | modern | $8.78 | $9.42 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.85 | 0.052 |
| b34 | ISBN | $8.42 | $5.92 | terra61-medium → sol61-low | $2.00 | 0.33 | 0.052 |
| b35 | modern | $7.00 | $6.46 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.30 | 0.052 |
| b36 | ISBN | $7.97 | $4.90 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.109 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.72 | 0.109 |
| b38 | modern | $10 | $5.42 | terra61-medium → sol61-low | $3.00 | 0.87 | 0.239 |
| b39 | modern | $11 | $18 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.79 | 0.109 |
| b40 | modern | $12 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.47 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.37 | 0.101 |
| b42 | modern | $15 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.16 | 0.101 |
| b43 | modern | $40 | $21 | terra61-medium → sol61-low → sol62-medium | $10 | 0.73 | 0.101 |
| b44 | modern | $36 | $28 | terra61-medium → sol62-medium → sol61-low | $14 | 3.55 | 0.101 |
| b45 | ISBN | $25 | $13 | terra61-medium → sol61-low | $6.00 | 0.42 | 0.101 |
| b46 | modern | $24 | $19 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.69 | 0.058 |
| b47 | ISBN | $45 | $27 | terra61-medium → sol61-low → sol62-medium → sol62-high | $13 | 2.86 | 0.058 |
| b48 | modern | $52 | $9.07 | terra61-medium → sol61-low → sol62-medium | $4.00 | 0.22 | 0.058 |
| b49 | modern | $52 | $22 | terra61-medium → sol61-low → sol62-medium | $10 | 0.96 | 0.058 |
| b50 | modern | $95 | $55 | sol61-low → terra61-medium → sol62-medium | $49 | 4.58 | 0.058 |
| b51 | modern | $89 | $29 | terra61-medium → sol61-low → sol62-medium | $13 | 6.72 | 0.074 |
| b52 | modern | $85 | $39 | terra61-medium → sol61-low → sol62-medium | $38 | 2.93 | 0.074 |
| b53 | ISBN | $51 | $35 | terra61-medium → sol61-low → sol62-medium | $38 | 3.46 | 0.074 |
| b54 | modern | $60 | $20 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.81 | 0.074 |
| b55 | modern | $89 | $91 | terra61-medium → sol61-low → sol62-medium | $89 | 6.45 | 0.074 |
| b56 | modern | $96 | $29 | terra61-medium → sol62-medium → sol61-low | $14 | 5.19 | 0.118 |
| b57 | modern | $50 | $30 | terra61-medium → sol62-medium → sol61-low → sol62-high | $14 | 7.36 | 0.227 |
| b58 | modern | $59 | $44 | terra61-medium → sol62-medium → sol61-low | $47 | 4.03 | 0.118 |
| b59 | modern | $150 | $65 | terra61-medium → sol61-low → sol62-medium | $64 | 4.84 | 0.559 |
| b60 | ISBN | $150 | $94 | terra61-medium → sol61-low → sol62-medium | $95 | 7.45 | 0.118 |
| b61 | modern | $110 | $18 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.76 | 0.049 |
| b62 | ISBN | $168 | $121 | terra61-medium → sol61-low → sol62-medium | $116 | 8.68 | 0.049 |
| b63 | modern | $110 | $32 | terra61-medium → sol61-low → sol62-medium | $33 | 7.87 | 0.049 |
| b64 | modern | $168 | $91 | terra61-medium → sol62-medium → sol61-low → sol62-high | $87 | 6.53 | 0.049 |
| b65 | modern | $250 | $43 | terra61-medium → sol61-low → sol62-medium | $41 | 3.37 | 0.049 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $6.00 | 0.52 | 0.138 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.51 | 0.110 |
| b68 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 0.73 | 0.136 |
| b69 | pre-1950 | $20 | $8.00 | terra61-medium → sol61-low | $3.00 | 0.53 | 0.197 |
| b70 | pre-1950 | $50 | $33 | terra61-medium → sol61-low → sol62-medium → sol62-high | $36 | 3.11 | 0.543 |
| b71 | pre-1950 | $90 | $49 | terra61-medium → sol62-medium → sol61-low | $50 | 3.68 | 0.354 |
| b72 | pre-1950 | $50 | $41 | terra61-medium → sol61-low → sol62-medium | $41 | 3.08 | 0.435 |
| b73 | pre-1950 | $55 | $55 | terra61-medium → sol61-low → sol62-medium | $57 | 4.46 | 0.561 |
| b74 | pre-1950 | $50 | $40 | terra61-medium → sol61-low → sol62-medium | $40 | 2.89 | 0.464 |
| b75 | pre-1950 | $82 | $16 | terra61-medium → sol61-low | $7.00 | 0.75 | 0.171 |
| b76 | pre-1950 | $50 | $37 | terra61-medium → sol61-low → sol62-medium | $34 | 3.67 | 0.349 |
| b77 | pre-1950 | $70 | $125 | terra61-medium → sol61-low → sol62-medium | $130 | 8.63 | 0.418 |
| b78 | pre-1950 | $100 | $56 | terra61-medium → sol61-low → sol62-medium | $58 | 4.45 | 0.574 |
| b79 | pre-1950 | $126 | $70 | terra61-medium → sol61-low → sol62-medium | $68 | 5.90 | 0.378 |
| b80 | pre-1950 | $180 | $115 | terra61-medium → sol61-low → sol62-high → sol62-medium | $118 | 8.48 | 0.351 |
| b81 | pre-1950 | $200 | $174 | terra61-medium → sol61-low → sol62-medium | $182 | 13.60 | 0.486 |
| b82 | pre-1950 | $160 | $112 | terra61-medium → sol61-low → sol62-medium | $112 | 8.41 | 0.306 |
| b83 | pre-1950 | $190 | $146 | terra61-medium → sol61-low → sol62-medium | $149 | 11.06 | 0.618 |
| b84 | pre-1950 | $200 | $95 | terra61-medium → sol61-low → sol62-medium | $95 | 7.20 | 0.435 |
| b85 | pre-1950 | $125 | $66 | terra61-medium → sol61-low → sol62-medium | $68 | 4.95 | 0.357 |
| b86 | pre-1950 | $100 | $46 | terra61-medium → sol62-medium → sol61-low | $45 | 3.38 | 0.422 |
| b87 | pre-1950 | $200 | $45 | terra61-medium → sol61-low → sol62-medium | $45 | 3.31 | 0.469 |
| b88 | pre-1950 | $250 | $147 | terra61-medium → sol62-high → sol62-medium → sol61-low | $149 | 11.08 | 0.631 |
| b89 | pre-1950 | $325 | $226 | terra61-medium → sol62-medium → sol61-low | $232 | 16.87 | 0.317 |
| b90 | pre-1950 | $1,000 | $423 | terra61-medium → sol62-medium → sol61-low → sol62-high | $423 | 32.18 | 0.551 |
