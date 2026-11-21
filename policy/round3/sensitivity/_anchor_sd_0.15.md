# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.15²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.61, listings below value spread 0.34, mismatch share 0.09). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.22. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.11 | $3.77–$4.49 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.99 | $5.49–$6.55 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.55 | $5.92–$7.15 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $22 | $20–$24 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.38 | $5.77–$6.97 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $23 | $21–$25 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $19 | $17–$21 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $55 | $50–$60 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $124 | $112–$137 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $180 | $163–$199 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $11–$13 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $14 | $13–$15 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $10 | $9.54–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $42 | $38–$46 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $34 | $31–$38 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $106 | $97–$116 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $33 | $31–$37 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $101 | $93–$112 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $10 | $9.19–$11 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $16 | $15–$18 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $15 | $14–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $13 | $12–$14 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $24 | $22–$26 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $54 | $49–$60 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $31 | $28–$35 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $50 | $45–$55 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $36 | $32–$39 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $866 | $793–$958 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.91 | $3.54–$4.38 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.72 | $4.22–$5.22 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.66 | $8.74–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $6.07 | $5.42–$6.71 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.71 | $5.99–$7.52 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $5.09 | $4.55–$5.63 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $15–$18 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.56 | $4.97–$6.30 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $19 | $17–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $12–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $11–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.88 | $6.07–$7.71 |
| b43 | Modern Painting | modern | $40 | $22 | $22 | $20–$24 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $29 | $26–$33 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $14 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $20 | $18–$22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $28 | $25–$31 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.42 | $8.41–$10 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $23 | $21–$26 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $56 | $49–$63 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $30 | $27–$33 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $41 | $37–$46 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $36 | $33–$40 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $19–$24 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $95 | $85–$106 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $30 | $27–$34 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $31 | $27–$34 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $46 | $41–$51 |
| b59 | Night Walk | modern | $150 | — | $68 | $60–$76 |
| b60 | Moonlight | ISBN | $150 | $49 | $97 | $88–$109 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $19 | $17–$21 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $125 | $113–$140 |
| b63 | the Double Helix | modern | $110 | $9.91 | $33 | $30–$38 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $95 | $85–$106 |
| b65 | a President's Odyssey | modern | $250 | $11 | $45 | $40–$51 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $11–$14 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $11–$14 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $21 | $19–$24 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $8.00 | $7.15–$8.96 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $34 | $30–$38 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $49 | $44–$55 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $42 | $38–$47 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $55 | $49–$61 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $40 | $36–$45 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $16 | $14–$18 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $37 | $33–$41 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $127 | $113–$140 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $57 | $51–$64 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $70 | $63–$79 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $116 | $104–$130 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $176 | $157–$197 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $112 | $100–$125 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $147 | $132–$165 |
| b84 | Katooticut | pre-1950 | $200 | — | $95 | $85–$106 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $66 | $59–$74 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $46 | $41–$52 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $46 | $41–$51 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $151 | $133–$169 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $229 | $204–$256 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $429 | $378–$480 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.12 | 31/78 |
| Good+ without shipping (v2) | 78 | ×0.85 | 49/78 |
| Good+ without shipping (round 1) | 7 | ×0.81 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.01 | 41/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.12; tightest b87 ×0.48, b60 ×0.50, b78 ×0.58, b73 ×0.59.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 16 of 78.
- b30 My Travels in Europe and America, 1893: consensus $866 vs ceiling $28 (×30.99); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.29); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $45 vs ceiling $11 (×3.90); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $33 vs ceiling $9.91 (×3.38); P(the listing is a mismatch) = 1.00
- b87 the Gospel of the Red Man: an indian bible: consensus $47 vs ceiling $22 (×2.14); P(the listing is a mismatch) = 0.05
- b60 Moonlight: consensus $102 vs ceiling $49 (×2.09); P(the listing is a mismatch) = 0.04
- b78 the Celtic Temperament: and other essays: consensus $59 vs ceiling $33 (×1.77); P(the listing is a mismatch) = 0.02
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.72); P(the listing is a mismatch) = 0.01
- b73 Helena's Household: tale of Rome in the first cent: consensus $56 vs ceiling $33 (×1.71); P(the listing is a mismatch) = 0.02
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $68 vs ceiling $41 (×1.66); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $178 vs ceiling $125 (×1.42); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $41 vs ceiling $29 (×1.42); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $37 vs ceiling $27 (×1.36); P(the listing is a mismatch) = 0.00
- b80 the United States with Excursions to Mexico, Cuba,: consensus $118 vs ceiling $89 (×1.32); P(the listing is a mismatch) = 0.01
- b24 The Works of William Shakespeare: Complete: consensus $13 vs ceiling $9.99 (×1.29); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $17 vs ceiling $13 (×1.28); P(the listing is a mismatch) = 0.00

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.38 | 0.32 | -0.00 | -0.0 | -0.07 | -1.3 | 2.2 |
| haiku55-low | ×1.37 | 0.49 | +0.01 | +0.0 | -0.16 | -2.0 | 1.9 |
| terra61-low | ×1.26 | 0.32 | -0.08 | -0.7 | -0.03 | -0.5 | 1.3 |
| sonnet55-low | ×1.03 | 0.77 | -0.21 | -0.7 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.36 | 0.42 | -0.16 | -1.0 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.25 | 0.19 | +0.11 | **+2.7** | +0.02 | +1.2 | 2.6 |
| terra61-medium | ×1.24 | 0.18 | +0.03 | +0.7 | +0.02 | +1.2 | 3.1 |
| haiku55-high | ×1.32 | 0.38 | -0.05 | -0.3 | -0.06 | -1.0 | 2.9 |
| terra61-high | ×1.22 | 0.24 | +0.20 | **+2.2** | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.33 | 0.35 | -0.12 | -0.9 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×1.07 | 0.18 | +0.01 | +0.2 | +0.04 | **+2.0** | 5.8 |
| sol62-high | ×1.08 | 0.20 | +0.12 | **+2.9** | +0.04 | +1.9 | 10.4 |
| astra62-high | ×1.01 | 0.23 | +0.14 | +1.6 | +0.12 | **+3.2** | 7.0 |
| bf1_good | ×0.67 | 0.62 | +nan | +nan | +0.17 | +0.9 | — |
| reference | **×1.64** | 0.55 | +0.01 | +0.1 | +0.01 | +0.2 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b68 ×1.27; b42 ×1.27; b50 ×1.27; b65 ×1.27; b88 ×1.27

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $866)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.72; annotators say $23)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $21)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $33)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $45)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low errs differently on pre-1950 books (+0.11 log, z +2.7)
- terra61-high errs differently on pre-1950 books (+0.20 log, z +2.2)
- sol62-medium's error drifts with value (slope +0.04, z +2.0)
- sol62-high errs differently on pre-1950 books (+0.12 log, z +2.9)
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- reference is biased ×1.64

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.25, σ 0.18 | ×1.17, σ 0.17 | ×1.31, σ 0.16 | ×1.25, σ 0.19 |
| terra61-medium | ×1.25, σ 0.17 | ×1.21, σ 0.18 | ×1.26, σ 0.15 | ×1.24, σ 0.18 |
| sol62-medium | ×1.07, σ 0.15 | ×1.07, σ 0.15 | ×1.08, σ 0.20 | ×1.07, σ 0.18 |
| sol62-high | ×1.07, σ 0.15 | ×1.02, σ 0.18 | ×1.14, σ 0.20 | ×1.08, σ 0.20 |
| bookfinder | ×1.04, σ 0.35 (up 0.37 / down 0.32), mismatch 0.03, hit 97% | ×1.40, σ 0.46 (up 0.64 / down 0.22), mismatch 0.15, hit 72% | ×1.27, σ 0.57 (up 0.71 / down 0.41), mismatch 0.06, hit 74% | up 0.61 / down 0.34, mismatch 0.09 |
| value prior (median, spread) | $8, ×1.9 | $11, ×1.8 | $19, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 72% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.29 |
| 1 | terra61-medium | 0.048 | 1.46 |
| 2 | sol61-low | 0.063 | 1.15 |
| 3 | sol62-medium | 0.131 | 1.05 |
| 4 | sol62-high | 0.260 | 1.04 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.179
- sol61-low: +0.132
- sol62-medium: +0.048
- sol62-high: +0.011

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 60% | 100% | 66% | 13% | 0% | 0.107 | 0.27 | terra61-medium → sol61-low |
| $10–$30 | 37% | 100% | 95% | 71% | 1% | 0.204 | 0.71 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 3% | 100% | 100% | 100% | 17% | 0.285 | 4.27 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 78% | 37% | 1% | 0.148 | 0.55 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 48% | 100% | 85% | 20% | 0% | 0.128 | 0.30 | terra61-medium → sol61-low |
| $10–$30 | 47% | 100% | 100% | 72% | 3% | 0.212 | 0.78 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 4% | 100% | 100% | 100% | 24% | 0.303 | 4.66 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 93% | 48% | 2% | 0.175 | 0.71 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 21% | 100% | 69% | 4% | 0% | 0.098 | 0.31 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 20% | 6% | 0.154 | 1.13 | terra61-medium → sol61-low |
| $30–$100 | 26% | 100% | 100% | 99% | 19% | 0.290 | 4.75 | terra61-medium → sol61-low → sol62-medium |
| $100– | 2% | 100% | 100% | 100% | 100% | 0.502 | 7.95 | terra61-medium → sol61-low → sol62-medium → sol62-high |
| all | 100% | 100% | 93% | 38% | 10% | 0.183 | 2.00 | |

Candidates the menu passed over: bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.16 | — | 0.98 | 0.174 | 4% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.16 | +0.00 ± 0.00 | 0.99 | 0.172 | 0% | 90 |
| cascade | 1.16 | +0.00 ± 0.01 | 0.99 | 0.170 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.16 | +0.01 ± 0.01 | 1.00 | 0.164 | 5% | 90 |
| greedy, ≤3 tiers | 1.16 | +0.01 ± 0.01 | 1.00 | 0.160 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.16 | +0.01 ± 0.01 | 1.00 | 0.160 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.19 | +0.03 ± 0.03 | 1.05 | 0.135 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.19 | +0.03 ± 0.03 | 1.05 | 0.137 | 2% | 90 |
| cascade, then BookFinder ceiling | 1.24 | +0.08 ± 0.01 | 0.98 | 0.251 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.24 | +0.08 ± 0.01 | 0.98 | 0.257 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.25 | +0.09 ± 0.01 | 1.00 | 0.246 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.26 | +0.10 ± 0.03 | 1.05 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.31 | +0.15 ± 0.11 | 1.12 | 0.190 | 5% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.33 | +0.17 ± 0.06 | 1.15 | 0.175 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.33 | +0.17 ± 0.12 | 1.14 | 0.186 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.33 | +0.17 ± 0.06 | 1.15 | 0.177 | 3% | 90 |
| menu: terra61-medium + sol62-medium | 1.35 | +0.20 ± 0.08 | 1.20 | 0.156 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.36 | +0.20 ± 0.08 | 1.19 | 0.162 | 6% | 90 |
| menu: terra61-medium + sol62-high | 1.36 | +0.20 ± 0.09 | 1.22 | 0.134 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.36 | +0.21 ± 0.09 | 1.23 | 0.134 | 15% | 90 |
| menu: sol61-low + terra61-medium | 1.37 | +0.21 ± 0.13 | 1.27 | 0.105 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.38 | +0.22 ± 0.13 | 1.27 | 0.110 | 7% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.38 | +0.22 ± 0.11 | 1.12 | 0.254 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.38 | +0.22 ± 0.12 | 1.22 | 0.159 | 8% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.38 | +0.22 ± 0.06 | 1.14 | 0.242 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.39 | +0.23 ± 0.08 | 1.20 | 0.190 | 100% | 90 |
| menu: sol61-low + sol62-high | 1.40 | +0.24 ± 0.13 | 1.25 | 0.152 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.41 | +0.25 ± 0.08 | 1.18 | 0.226 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.41 | +0.26 ± 0.13 | 1.24 | 0.177 | 7% | 90 |
| menu: sol61-low + sol62-medium | 1.44 | +0.28 ± 0.14 | 1.27 | 0.171 | 0% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.44 | +0.28 ± 0.10 | 1.27 | 0.166 | 14% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.45 | +0.29 ± 0.09 | 1.21 | 0.235 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.46 | +0.30 ± 0.13 | 1.27 | 0.190 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.48 | +0.32 ± 0.13 | 1.24 | 0.240 | 100% | 90 |
| menu: sol62-medium + sol62-high | 1.48 | +0.33 ± 0.11 | 1.33 | 0.154 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.50 | +0.34 ± 0.15 | 1.28 | 0.220 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.62 | +0.46 ± 0.18 | 1.48 | 0.142 | 13% | 90 |
| BookFinder first, then sol62-medium | 1.63 | +0.47 ± 0.18 | 1.42 | 0.212 | 100% | 90 |
| menu: terra61-medium | 1.67 | +0.52 ± 0.21 | 1.63 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.67 | +0.52 ± 0.21 | 1.63 | 0.048 | 0% | 90 |
| menu: bookfinder + terra61-medium | 1.68 | +0.52 ± 0.20 | 1.61 | 0.068 | 25% | 90 |
| menu: sol62-medium | 1.69 | +0.53 ± 0.19 | 1.56 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.69 | +0.53 ± 0.19 | 1.56 | 0.131 | 0% | 90 |
| BookFinder first, then terra61-medium | 1.73 | +0.58 ± 0.20 | 1.60 | 0.130 | 100% | 90 |
| menu: bookfinder + sol61-low | 1.75 | +0.59 ± 0.21 | 1.67 | 0.076 | 16% | 90 |
| menu: sol61-low | 1.76 | +0.60 ± 0.22 | 1.70 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.76 | +0.60 ± 0.22 | 1.70 | 0.063 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.78 | +0.62 ± 0.12 | 1.50 | 0.277 | 19% | 90 |
| menu: sol62-high | 1.80 | +0.64 ± 0.13 | 1.54 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.80 | +0.64 ± 0.13 | 1.54 | 0.260 | 0% | 90 |
| BookFinder first, then sol61-low | 1.81 | +0.65 ± 0.21 | 1.67 | 0.144 | 100% | 90 |
| BookFinder first, then sol62-high | 1.87 | +0.71 ± 0.13 | 1.53 | 0.341 | 100% | 90 |
| sol62-high (raw) | 2.36 | +1.21 ± 0.32 | 2.10 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.38 | +1.22 ± 0.45 | 2.25 | 0.131 | 0% | 90 |
| fixed routing | 4.03 | +2.87 ± 0.71 | 3.93 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.42 | +3.26 ± 0.82 | 4.37 | 0.048 | 0% | 90 |
| sol61-low (raw) | 5.04 | +3.88 ± 0.89 | 4.98 | 0.063 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.33 | +4.18 ± 1.00 | 5.25 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.33 | +4.18 ± 1.00 | 5.25 | 0.081 | 100% | 90 |
| prior only | 7.04 | +5.88 ± 1.12 | 7.04 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + sol62-high | 1.73 | — | 1.58 | 0.155 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.74 | +0.01 ± 0.01 | 1.58 | 0.159 | 6% | 30 |
| menu: sol61-low | 1.87 | +0.14 ± 0.17 | 1.81 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.87 | +0.14 ± 0.17 | 1.81 | 0.062 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.88 | +0.15 ± 0.15 | 1.75 | 0.130 | 1% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.88 | +0.15 ± 0.15 | 1.76 | 0.128 | 0% | 30 |
| menu: bookfinder + sol61-low | 1.89 | +0.16 ± 0.17 | 1.82 | 0.077 | 22% | 30 |
| menu: sol61-low + terra61-medium | 1.90 | +0.17 ± 0.18 | 1.81 | 0.096 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.91 | +0.17 ± 0.18 | 1.81 | 0.100 | 5% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.94 | +0.21 ± 0.15 | 1.74 | 0.199 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.94 | +0.21 ± 0.12 | 1.73 | 0.209 | 100% | 30 |
| BookFinder first, then sol61-low | 1.95 | +0.22 ± 0.16 | 1.81 | 0.144 | 100% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.98 | +0.25 ± 0.19 | 1.82 | 0.161 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.98 | +0.25 ± 0.19 | 1.82 | 0.164 | 2% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.99 | +0.26 ± 0.19 | 1.83 | 0.155 | 2% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.99 | +0.26 ± 0.19 | 1.84 | 0.156 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.99 | +0.26 ± 0.18 | 1.81 | 0.187 | 100% | 30 |
| cascade | 2.01 | +0.28 ± 0.20 | 1.86 | 0.154 | 0% | 30 |
| greedy, ≤3 tiers | 2.02 | +0.28 ± 0.20 | 1.87 | 0.151 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.02 | +0.28 ± 0.20 | 1.87 | 0.151 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.02 | +0.29 ± 0.20 | 1.86 | 0.153 | 2% | 30 |
| menu: sol61-low + sol62-medium | 2.03 | +0.29 ± 0.21 | 1.88 | 0.151 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 2.03 | +0.30 ± 0.14 | 1.90 | 0.129 | 7% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 2.04 | +0.30 ± 0.21 | 1.88 | 0.154 | 3% | 30 |
| menu: terra61-medium + sol62-high | 2.04 | +0.31 ± 0.14 | 1.90 | 0.134 | 0% | 30 |
| terra61-high (bias-corrected) | 2.05 | +0.32 ± 0.25 | 1.97 | 0.083 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.06 | +0.33 ± 0.19 | 1.83 | 0.233 | 100% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.06 | +0.33 ± 0.14 | 1.85 | 0.207 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.06 | +0.33 ± 0.19 | 1.84 | 0.225 | 100% | 30 |
| menu: terra61-medium | 2.08 | +0.35 ± 0.19 | 2.03 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 2.08 | +0.35 ± 0.19 | 2.03 | 0.050 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.09 | +0.36 ± 0.21 | 1.87 | 0.222 | 100% | 30 |
| menu: bookfinder + terra61-medium | 2.09 | +0.36 ± 0.20 | 2.03 | 0.065 | 22% | 30 |
| cascade, then BookFinder ceiling | 2.10 | +0.36 ± 0.20 | 1.86 | 0.236 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 2.11 | +0.37 ± 0.22 | 1.88 | 0.223 | 100% | 30 |
| BookFinder first, then terra61-medium | 2.11 | +0.38 ± 0.20 | 1.98 | 0.132 | 100% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.15 | +0.41 ± 0.22 | 1.99 | 0.154 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.15 | +0.42 ± 0.22 | 1.99 | 0.156 | 1% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.20 | +0.47 ± 0.22 | 1.97 | 0.232 | 100% | 30 |
| menu: terra61-medium + sol62-medium | 2.21 | +0.48 ± 0.25 | 2.07 | 0.144 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.22 | +0.48 ± 0.25 | 2.07 | 0.147 | 3% | 30 |
| menu: sol62-high | 2.22 | +0.49 ± 0.19 | 1.98 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 2.22 | +0.49 ± 0.19 | 1.98 | 0.244 | 0% | 30 |
| menu: sol62-medium + sol62-high | 2.22 | +0.49 ± 0.37 | 2.07 | 0.150 | 0% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.22 | +0.49 ± 0.36 | 2.06 | 0.165 | 18% | 30 |
| menu: bookfinder + sol62-high | 2.23 | +0.50 ± 0.18 | 1.98 | 0.255 | 13% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.27 | +0.53 ± 0.25 | 2.04 | 0.223 | 100% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.27 | +0.54 ± 0.36 | 2.04 | 0.232 | 100% | 30 |
| BookFinder first, then sol62-high | 2.30 | +0.57 ± 0.18 | 1.98 | 0.326 | 100% | 30 |
| menu: sol62-medium | 2.37 | +0.64 ± 0.51 | 2.25 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.37 | +0.64 ± 0.51 | 2.25 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 2.37 | +0.64 ± 0.51 | 2.23 | 0.143 | 18% | 30 |
| BookFinder first, then sol62-medium | 2.43 | +0.70 ± 0.51 | 2.22 | 0.209 | 100% | 30 |
| astra62-high (bias-corrected) | 2.58 | +0.84 ± 0.44 | 2.15 | 0.425 | 0% | 30 |
| sol62-high (raw) | 2.67 | +0.94 ± 0.69 | 2.42 | 0.244 | 0% | 30 |
| terra61-low (bias-corrected) | 2.78 | +1.05 ± 0.37 | 2.76 | 0.022 | 0% | 30 |
| luna6-low (bias-corrected) | 2.79 | +1.06 ± 0.53 | 2.77 | 0.023 | 0% | 30 |
| sol62-medium (raw) | 3.19 | +1.46 ± 1.26 | 3.06 | 0.127 | 0% | 30 |
| astra62-high (raw) | 3.43 | +1.70 ± 1.28 | 3.01 | 0.425 | 0% | 30 |
| fixed routing | 3.47 | +1.74 ± 0.69 | 3.37 | 0.101 | 79% | 30 |
| haiku55-xhigh (bias-corrected) | 3.50 | +1.77 ± 0.90 | 3.44 | 0.068 | 0% | 30 |
| haiku55-high (bias-corrected) | 3.77 | +2.04 ± 0.88 | 3.74 | 0.029 | 0% | 30 |
| haiku55-low (bias-corrected) | 4.16 | +2.43 ± 1.11 | 4.14 | 0.020 | 0% | 30 |
| haiku55-medium (bias-corrected) | 4.19 | +2.46 ± 1.08 | 4.17 | 0.023 | 0% | 30 |
| bookfinder alone (prior on a miss) | 4.61 | +2.87 ± 1.37 | 4.52 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.61 | +2.87 ± 1.37 | 4.52 | 0.082 | 100% | 30 |
| terra61-high (raw) | 4.72 | +2.99 ± 1.52 | 4.64 | 0.083 | 0% | 30 |
| prior only | 6.08 | +4.35 ± 1.53 | 6.08 | 0.000 | 0% | 30 |
| sol61-low (raw) | 6.09 | +4.35 ± 1.63 | 6.02 | 0.062 | 0% | 30 |
| sonnet55-low (bias-corrected) | 6.15 | +4.42 ± 1.31 | 6.13 | 0.018 | 0% | 30 |
| terra61-medium (raw) | 6.20 | +4.47 ± 1.80 | 6.15 | 0.050 | 0% | 30 |
| luna6-low (raw) | 7.09 | +5.36 ± 2.08 | 7.07 | 0.023 | 0% | 30 |
| terra61-low (raw) | 7.45 | +5.72 ± 2.23 | 7.43 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 8.55 | +6.81 ± 2.46 | 8.48 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 9.10 | +7.37 ± 3.27 | 9.07 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 9.84 | +8.11 ± 2.92 | 9.82 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 10.06 | +8.33 ± 2.62 | 10.04 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.21 | +9.47 ± 3.07 | 11.19 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol62-medium + sol62-high | 1.78 | — | 1.61 | 0.166 | 14% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.79 | +0.01 ± 0.04 | 1.55 | 0.235 | 100% | 90 |
| menu: terra61-medium + sol62-high | 1.79 | +0.02 ± 0.20 | 1.66 | 0.134 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 1.81 | +0.03 ± 0.19 | 1.65 | 0.156 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.81 | +0.04 ± 0.20 | 1.65 | 0.162 | 6% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.82 | +0.04 ± 0.21 | 1.68 | 0.134 | 15% | 90 |
| menu: sol62-medium + sol62-high | 1.82 | +0.05 ± 0.04 | 1.67 | 0.154 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.84 | +0.06 ± 0.19 | 1.65 | 0.190 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.86 | +0.08 ± 0.13 | 1.70 | 0.164 | 5% | 90 |
| greedy, ≤3 tiers | 1.87 | +0.10 ± 0.13 | 1.71 | 0.160 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.87 | +0.10 ± 0.13 | 1.71 | 0.160 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.87 | +0.10 ± 0.20 | 1.65 | 0.226 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.89 | +0.11 ± 0.16 | 1.75 | 0.142 | 13% | 90 |
| BookFinder first, then sol62-medium | 1.91 | +0.13 ± 0.16 | 1.70 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.92 | +0.15 ± 0.22 | 1.76 | 0.159 | 8% | 90 |
| menu: sol61-low + sol62-high | 1.93 | +0.15 ± 0.23 | 1.78 | 0.152 | 0% | 90 |
| menu: sol62-medium | 1.94 | +0.17 ± 0.16 | 1.81 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.94 | +0.17 ± 0.16 | 1.81 | 0.131 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.98 | +0.20 ± 0.16 | 1.84 | 0.135 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.99 | +0.21 ± 0.16 | 1.85 | 0.137 | 2% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.00 | +0.23 ± 0.22 | 1.81 | 0.190 | 5% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 2.02 | +0.24 ± 0.20 | 1.91 | 0.110 | 7% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 2.02 | +0.24 ± 0.23 | 1.84 | 0.177 | 7% | 90 |
| menu: sol61-low + terra61-medium | 2.02 | +0.25 ± 0.20 | 1.92 | 0.105 | 0% | 90 |
| menu: sol61-low + sol62-medium | 2.02 | +0.25 ± 0.23 | 1.85 | 0.171 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 2.02 | +0.25 ± 0.23 | 1.84 | 0.186 | 0% | 90 |
| menu: terra61-medium | 2.03 | +0.26 ± 0.28 | 1.98 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 2.03 | +0.26 ± 0.28 | 1.98 | 0.048 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.04 | +0.26 ± 0.14 | 1.79 | 0.246 | 100% | 90 |
| menu: sol62-high | 2.04 | +0.26 ± 0.15 | 1.78 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 2.04 | +0.26 ± 0.15 | 1.78 | 0.260 | 0% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.04 | +0.27 ± 0.18 | 1.87 | 0.175 | 0% | 90 |
| menu: bookfinder + sol62-high | 2.05 | +0.27 ± 0.15 | 1.77 | 0.277 | 19% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.05 | +0.27 ± 0.19 | 1.87 | 0.177 | 3% | 90 |
| BookFinder first, then sol61-low + sol62-high | 2.05 | +0.28 ± 0.24 | 1.83 | 0.220 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.07 | +0.29 ± 0.19 | 1.82 | 0.242 | 100% | 90 |
| menu: bookfinder + terra61-medium | 2.07 | +0.29 ± 0.28 | 2.00 | 0.068 | 25% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.07 | +0.30 ± 0.16 | 1.86 | 0.212 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.08 | +0.30 ± 0.22 | 1.83 | 0.254 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 2.09 | +0.32 ± 0.23 | 1.85 | 0.240 | 100% | 90 |
| BookFinder first, then terra61-medium | 2.12 | +0.35 ± 0.27 | 1.99 | 0.130 | 100% | 90 |
| menu: sol61-low | 2.14 | +0.36 ± 0.25 | 2.08 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.14 | +0.36 ± 0.25 | 2.08 | 0.063 | 0% | 90 |
| BookFinder first, then sol62-high | 2.14 | +0.37 ± 0.14 | 1.80 | 0.341 | 100% | 90 |
| menu: bookfinder + sol61-low | 2.15 | +0.37 ± 0.23 | 2.07 | 0.076 | 16% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 2.15 | +0.37 ± 0.20 | 1.96 | 0.190 | 100% | 90 |
| BookFinder first, then sol61-low | 2.22 | +0.45 ± 0.23 | 2.08 | 0.144 | 100% | 90 |
| cascade | 2.45 | +0.67 ± 0.26 | 2.28 | 0.170 | 0% | 90 |
| sol62-high (raw) | 2.57 | +0.80 ± 0.27 | 2.31 | 0.260 | 0% | 90 |
| cascade, then BookFinder ceiling | 2.64 | +0.86 ± 0.29 | 2.39 | 0.251 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.64 | +0.86 ± 0.32 | 2.47 | 0.172 | 0% | 90 |
| sol62-medium (raw) | 2.64 | +0.86 ± 0.39 | 2.51 | 0.131 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.70 | +0.92 ± 0.33 | 2.52 | 0.174 | 4% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.91 | +1.14 ± 0.35 | 2.66 | 0.257 | 100% | 90 |
| fixed routing | 4.27 | +2.50 ± 0.67 | 4.17 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.64 | +2.87 ± 0.82 | 4.59 | 0.048 | 0% | 90 |
| sol61-low (raw) | 5.27 | +3.50 ± 0.90 | 5.21 | 0.063 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.37 | +3.60 ± 0.87 | 5.29 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.37 | +3.60 ± 0.87 | 5.29 | 0.081 | 100% | 90 |
| prior only | 7.04 | +5.27 ± 1.00 | 7.04 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90, sol62-high 78/90

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 46 qualify.

**Selected: menu: sol61-low + terra61-medium + sol62-high** (API 13.5¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium + sol62-high** | +0.03 ± 0.03 | +0.15 ± 0.15 | +0.20 ± 0.16 | 1.3 | 13.5 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.03 ± 0.03 | +0.15 ± 0.15 | +0.21 ± 0.16 | 1.3 | 13.7 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.15 ± 0.11 | +0.25 ± 0.19 | +0.23 ± 0.22 | 1.4 | 19.0 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.01 ± 0.01 | +0.28 ± 0.20 | +0.10 ± 0.13 | 1.4 | 16.0 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.01 ± 0.01 | +0.29 ± 0.20 | +0.08 ± 0.13 | 1.4 | 16.4 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.17 ± 0.12 | +0.25 ± 0.19 | +0.25 ± 0.23 | 1.5 | 18.6 | no |
| menu: sol61-low + terra61-medium | +0.21 ± 0.13 | +0.17 ± 0.18 | +0.25 ± 0.20 | 1.6 | 10.5 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.22 ± 0.13 | +0.17 ± 0.18 | +0.24 ± 0.20 | 1.7 | 11.0 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.22 ± 0.12 | +0.01 ± 0.01 | +0.15 ± 0.22 | 1.8 | 15.9 | no |
| menu: sol61-low + sol62-high | +0.24 ± 0.13 | best | +0.15 ± 0.23 | 1.8 | 15.2 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.26 ± 0.13 | +0.30 ± 0.21 | +0.24 ± 0.23 | 2.0 | 17.7 | no |
| menu: sol61-low + sol62-medium | +0.28 ± 0.14 | +0.29 ± 0.21 | +0.25 ± 0.23 | 2.0 | 17.1 | no |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | +0.22 ± 0.11 | +0.33 ± 0.19 | +0.30 ± 0.22 | 2.1 | 25.4 | no |
| menu: terra61-medium + sol62-high | +0.20 ± 0.09 | +0.31 ± 0.14 | +0.02 ± 0.20 | 2.3 | 13.4 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.21 ± 0.09 | +0.30 ± 0.14 | +0.04 ± 0.21 | 2.3 | 13.4 | no |
| BookFinder first, then sol61-low + sol62-high | +0.34 ± 0.15 | +0.21 ± 0.12 | +0.28 ± 0.24 | 2.3 | 22.0 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.30 ± 0.13 | +0.26 ± 0.18 | +0.37 ± 0.20 | 2.3 | 19.0 | no |
| menu: terra61-medium | +0.52 ± 0.21 | +0.35 ± 0.19 | +0.26 ± 0.28 | 2.4 | 4.8 | no |
| BookFinder first, then sol61-low + sol62-medium | +0.32 ± 0.13 | +0.37 ± 0.22 | +0.32 ± 0.23 | 2.5 | 24.0 | no |
| menu: bookfinder + sol62-medium | +0.46 ± 0.18 | +0.64 ± 0.51 | +0.11 ± 0.16 | 2.5 | 14.2 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.11 | terra61-medium → sol61-low | $2.00 | 0.32 | 0.080 |
| b02 | ISBN | $6.07 | $5.99 | terra61-medium → sol61-low | $3.00 | 0.38 | 0.080 |
| b03 | modern | $8.49 | $6.55 | terra61-medium | $2.00 | 0.85 | 0.080 |
| b04 | ISBN | $17 | $22 | terra61-medium → sol62-medium → sol61-low | $11 | 0.67 | 0.080 |
| b05 | modern | $11 | $6.38 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.21 | 0.080 |
| b06 | ISBN | $23 | $23 | terra61-medium → sol62-medium → sol61-low | $11 | 0.63 | 0.065 |
| b07 | modern | $25 | $19 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.54 | 0.065 |
| b08 | pre-1950 | $60 | $55 | terra61-medium → sol61-low → sol62-medium | $53 | 4.12 | 0.505 |
| b09 | pre-1950 | $190 | $124 | terra61-medium → sol62-medium → sol61-low | $119 | 9.17 | 0.495 |
| b10 | pre-1950 | $600 | $180 | terra61-medium → sol61-low → sol62-medium | $165 | 36.34 | 0.485 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.54 | 0.048 |
| b12 | ISBN | $25 | $21 | terra61-medium → sol62-medium → sol61-low | $11 | 1.36 | 0.048 |
| b13 | modern | $25 | $14 | terra61-medium → sol61-low → sol62-medium | $7.00 | 0.64 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low | $6.00 | 0.68 | 0.048 |
| b15 | ISBN | $50 | $10 | terra61-medium → sol61-low | $5.00 | 0.22 | 0.048 |
| b16 | modern | $70 | $42 | terra61-medium → sol62-medium → sol61-low | $49 | 9.00 | 0.077 |
| b17 | modern | $82 | $34 | terra61-medium → sol62-medium → sol61-low → sol62-high | $32 | 3.48 | 0.077 |
| b18 | ISBN | $100 | $106 | terra61-medium → sol61-low → sol62-medium → sol62-high | $110 | 6.71 | 0.077 |
| b19 | modern | $119 | $33 | terra61-medium → sol62-medium → sol61-low | $33 | 3.16 | 0.077 |
| b20 | modern | $447 | $101 | terra61-medium → sol61-low → sol62-medium → sol62-high | $96 | 7.76 | 0.077 |
| b21 | pre-1950 | $9.38 | $10 | terra61-medium → sol61-low | $4.00 | 0.59 | 0.157 |
| b22 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.69 | 0.125 |
| b23 | pre-1950 | $23 | $15 | terra61-medium → sol61-low | $7.00 | 0.41 | 0.110 |
| b24 | pre-1950 | $25 | $13 | terra61-medium → sol61-low | $6.00 | 0.33 | 0.138 |
| b25 | pre-1950 | $35 | $24 | terra61-medium → sol61-low | $12 | 0.86 | 0.238 |
| b26 | pre-1950 | $80 | $54 | terra61-medium → sol61-low → sol62-medium | $57 | 4.38 | 0.396 |
| b27 | pre-1950 | $100 | $31 | terra61-medium → sol61-low → sol62-medium → sol62-high | $32 | 5.33 | 0.155 |
| b28 | pre-1950 | $112 | $50 | terra61-medium → sol61-low → sol62-medium | $56 | 4.04 | 0.440 |
| b29 | pre-1950 | $300 | $36 | terra61-medium → sol61-low → sol62-medium | $35 | 2.76 | 0.505 |
| b30 | pre-1950 | $530 | $866 | terra61-medium → sol62-medium → sol61-low | $922 | 57.86 | 0.694 |
| b31 | ISBN | $4.89 | $3.91 | terra61-medium → sol61-low | $1.00 | 0.44 | 0.052 |
| b32 | ISBN | $2.51 | $4.72 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.052 |
| b33 | modern | $8.78 | $9.66 | terra61-medium → sol61-low | $5.00 | 0.60 | 0.052 |
| b34 | ISBN | $8.42 | $6.07 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.50 | 0.052 |
| b35 | modern | $7.00 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.15 | 0.052 |
| b36 | ISBN | $7.97 | $5.09 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.109 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.57 | 0.109 |
| b38 | modern | $10 | $5.56 | terra61-medium → sol61-low | $3.00 | 0.81 | 0.239 |
| b39 | modern | $11 | $19 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.66 | 0.109 |
| b40 | modern | $12 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.41 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.52 | 0.101 |
| b42 | modern | $15 | $6.88 | sol61-low → terra61-medium | $3.00 | 0.13 | 0.101 |
| b43 | modern | $40 | $22 | terra61-medium → sol61-low → sol62-medium | $10 | 0.76 | 0.101 |
| b44 | modern | $36 | $29 | terra61-medium → sol62-medium → sol61-low → sol62-high | $14 | 6.21 | 0.101 |
| b45 | ISBN | $25 | $14 | terra61-medium → sol61-low | $6.00 | 0.50 | 0.101 |
| b46 | modern | $24 | $20 | sol61-low → terra61-medium → sol62-medium | $10 | 0.75 | 0.058 |
| b47 | ISBN | $45 | $28 | terra61-medium → sol61-low → sol62-medium → sol62-high | $14 | 4.48 | 0.058 |
| b48 | modern | $52 | $9.42 | terra61-medium → sol61-low | $4.00 | 0.32 | 0.058 |
| b49 | modern | $52 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 0.88 | 0.058 |
| b50 | modern | $95 | $56 | sol61-low → terra61-medium → sol62-medium | $51 | 4.37 | 0.058 |
| b51 | modern | $89 | $30 | terra61-medium → sol62-medium → sol61-low → sol62-high | $14 | 10.03 | 0.074 |
| b52 | modern | $85 | $41 | terra61-medium → sol62-medium → sol61-low | $40 | 2.93 | 0.074 |
| b53 | ISBN | $51 | $36 | terra61-medium → sol62-medium → sol61-low | $38 | 3.08 | 0.074 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low → sol62-medium | $10 | 0.71 | 0.074 |
| b55 | modern | $89 | $95 | terra61-medium → sol62-medium → sol61-low → sol62-high | $96 | 6.74 | 0.074 |
| b56 | modern | $96 | $30 | terra61-medium → sol62-medium → sol61-low → sol62-high | $14 | 8.31 | 0.118 |
| b57 | modern | $50 | $31 | terra61-medium → sol62-medium → sol61-low | $14 | 8.99 | 0.227 |
| b58 | modern | $59 | $46 | terra61-medium → sol62-medium → sol61-low | $51 | 4.28 | 0.118 |
| b59 | modern | $150 | $68 | terra61-medium → sol62-medium → sol61-low | $67 | 4.85 | 0.559 |
| b60 | ISBN | $150 | $97 | terra61-medium → sol61-low → sol62-medium → sol62-high | $101 | 8.48 | 0.118 |
| b61 | modern | $110 | $19 | terra61-medium → sol61-low → sol62-medium | $8.00 | 1.05 | 0.049 |
| b62 | ISBN | $168 | $125 | terra61-medium → sol62-medium → sol61-low → sol62-high | $124 | 8.47 | 0.049 |
| b63 | modern | $110 | $33 | terra61-medium → sol62-medium → sol61-low | $35 | 5.29 | 0.049 |
| b64 | modern | $168 | $95 | sol61-low → sol62-medium → terra61-medium | $91 | 6.71 | 0.049 |
| b65 | modern | $250 | $45 | terra61-medium → sol62-medium → sol61-low | $43 | 3.38 | 0.049 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $6.00 | 0.48 | 0.138 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.46 | 0.110 |
| b68 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 0.71 | 0.136 |
| b69 | pre-1950 | $20 | $8.00 | terra61-medium → sol61-low | $3.00 | 0.57 | 0.197 |
| b70 | pre-1950 | $50 | $34 | terra61-medium → sol61-low → sol62-high | $38 | 3.32 | 0.543 |
| b71 | pre-1950 | $90 | $49 | terra61-medium → sol62-medium → sol61-low | $51 | 3.62 | 0.354 |
| b72 | pre-1950 | $50 | $42 | terra61-medium → sol62-medium → sol61-low | $43 | 3.05 | 0.435 |
| b73 | pre-1950 | $55 | $55 | terra61-medium → sol61-low → sol62-medium | $57 | 4.21 | 0.561 |
| b74 | pre-1950 | $50 | $40 | terra61-medium → sol61-low → sol62-medium | $40 | 2.88 | 0.464 |
| b75 | pre-1950 | $82 | $16 | terra61-medium → sol61-low | $7.00 | 0.77 | 0.171 |
| b76 | pre-1950 | $50 | $37 | terra61-medium → sol61-low → sol62-medium | $35 | 3.39 | 0.349 |
| b77 | pre-1950 | $70 | $127 | terra61-medium → sol61-low → sol62-medium | $133 | 8.31 | 0.418 |
| b78 | pre-1950 | $100 | $57 | terra61-medium → sol61-low → sol62-medium | $60 | 4.43 | 0.574 |
| b79 | pre-1950 | $126 | $70 | terra61-medium → sol62-medium → sol61-low | $69 | 5.51 | 0.378 |
| b80 | pre-1950 | $180 | $116 | terra61-medium → sol62-medium → sol61-low → sol62-high | $121 | 8.51 | 0.351 |
| b81 | pre-1950 | $200 | $176 | terra61-medium → sol62-medium → sol61-low → sol62-high | $185 | 13.48 | 0.486 |
| b82 | pre-1950 | $160 | $112 | terra61-medium → sol61-low → sol62-high → sol62-medium | $115 | 8.19 | 0.306 |
| b83 | pre-1950 | $190 | $147 | terra61-medium → sol62-high → sol61-low → sol62-medium | $149 | 10.73 | 0.618 |
| b84 | pre-1950 | $200 | $95 | terra61-medium → sol62-medium → sol61-low → sol62-high | $96 | 6.99 | 0.435 |
| b85 | pre-1950 | $125 | $66 | terra61-medium → sol61-low → sol62-medium | $69 | 4.85 | 0.357 |
| b86 | pre-1950 | $100 | $46 | terra61-medium → sol62-medium → sol61-low | $46 | 3.36 | 0.422 |
| b87 | pre-1950 | $200 | $46 | terra61-medium → sol62-medium → sol61-low | $46 | 3.21 | 0.469 |
| b88 | pre-1950 | $250 | $151 | terra61-medium → sol61-low → sol62-medium → sol62-high | $151 | 10.93 | 0.631 |
| b89 | pre-1950 | $325 | $229 | terra61-medium → sol61-low → sol62-high → sol62-medium | $235 | 16.61 | 0.317 |
| b90 | pre-1950 | $1,000 | $429 | terra61-medium → sol62-high → sol61-low → sol62-medium | $429 | 31.18 | 0.551 |
