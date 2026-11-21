# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.64, listings below value spread 0.32, mismatch share 0.08). Within-family error correlation ρ = 0.00. Mean LLM bias ×1.27. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.06 | $3.77–$4.38 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.92 | $5.49–$6.38 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.30 | $5.85–$6.80 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $22 | $20–$24 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.07 | $5.63–$6.63 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $23 | $21–$24 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $17–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $56 | $52–$61 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $119 | $109–$130 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $169 | $155–$185 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $11 | $10–$12 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $20 | $19–$22 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $13 | $12–$14 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $10 | $9.42–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $39 | $36–$42 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $34 | $31–$37 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $102 | $95–$110 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $31 | $29–$34 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $96 | $89–$104 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $9.78 | $8.96–$11 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $16 | $15–$17 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $14 | $13–$15 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $12 | $12–$14 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $23 | $21–$25 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $51 | $46–$55 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $31 | $28–$33 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $45 | $42–$49 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $33 | $31–$37 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $866 | $793–$934 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.81 | $3.45–$4.17 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.72 | $4.27–$5.16 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.19 | $8.31–$10 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.85 | $5.35–$6.46 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.55 | $5.92–$7.24 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.90 | $4.49–$5.42 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $15–$18 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.09 | $4.61–$5.63 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $18 | $16–$20 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $12 | $11–$13 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $11–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.38 | $5.70–$7.06 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$23 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $28 | $25–$31 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $13 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$21 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $26 | $24–$29 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.19 | $8.41–$10 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $22 | $20–$25 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $55 | $50–$62 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $28 | $26–$31 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $39 | $35–$43 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $35 | $31–$38 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $20 | $18–$22 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $94 | $85–$102 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $29 | $26–$32 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $28 | $26–$31 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $45 | $41–$49 |
| b59 | Night Walk | modern | $150 | — | $63 | $57–$69 |
| b60 | Moonlight | ISBN | $150 | $49 | $97 | $89–$108 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $18 | $16–$20 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $125 | $113–$137 |
| b63 | the Double Helix | modern | $110 | $9.91 | $31 | $28–$34 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $95 | $86–$105 |
| b65 | a President's Odyssey | modern | $250 | $11 | $43 | $38–$48 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $10–$13 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $10–$13 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $20 | $18–$23 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $7.61 | $6.88–$8.52 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $34 | $31–$38 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $48 | $44–$54 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $40 | $36–$45 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $55 | $49–$61 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $40 | $36–$44 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $16 | $14–$17 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $36 | $32–$39 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $125 | $113–$140 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $52 | $46–$57 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $69 | $62–$77 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $110 | $100–$124 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $174 | $155–$192 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $110 | $100–$122 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $142 | $128–$159 |
| b84 | Katooticut | pre-1950 | $200 | — | $93 | $83–$102 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $65 | $59–$73 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $43 | $39–$48 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $45 | $40–$49 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $142 | $127–$157 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $223 | $202–$247 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $413 | $369–$456 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.15 | 26/78 |
| Good+ without shipping (v2) | 78 | ×0.90 | 47/78 |
| Good+ without shipping (round 1) | 7 | ×0.82 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.06 | 35/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.15; tightest b87 ×0.49, b60 ×0.50, b73 ×0.60, b15 ×0.61.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 16 of 78.
- b30 My Travels in Europe and America, 1893: consensus $866 vs ceiling $28 (×30.99); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $20 vs ceiling $3.98 (×5.03); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $43 vs ceiling $11 (×3.76); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $31 vs ceiling $9.91 (×3.13); P(the listing is a mismatch) = 1.00
- b87 the Gospel of the Red Man: an indian bible: consensus $46 vs ceiling $22 (×2.09); P(the listing is a mismatch) = 0.05
- b60 Moonlight: consensus $101 vs ceiling $49 (×2.06); P(the listing is a mismatch) = 0.04
- b73 Helena's Household: tale of Rome in the first cent: consensus $56 vs ceiling $33 (×1.71); P(the listing is a mismatch) = 0.02
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $10 vs ceiling $6.22 (×1.65); P(the listing is a mismatch) = 0.01
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $67 vs ceiling $41 (×1.64); P(the listing is a mismatch) = 0.02
- b78 the Celtic Temperament: and other essays: consensus $53 vs ceiling $33 (×1.58); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $176 vs ceiling $125 (×1.41); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $40 vs ceiling $29 (×1.40); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $35 vs ceiling $27 (×1.29); P(the listing is a mismatch) = 0.00
- b37 Ansel Adams: Landscapes of the American West: consensus $16 vs ceiling $13 (×1.26); P(the listing is a mismatch) = 0.00
- b24 The Works of William Shakespeare: Complete: consensus $13 vs ceiling $9.99 (×1.26); P(the listing is a mismatch) = 0.01
- b80 the United States with Excursions to Mexico, Cuba,: consensus $112 vs ceiling $89 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.08. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.44 | 0.32 | -0.00 | -0.0 | -0.06 | -1.3 | 2.2 |
| haiku55-low | ×1.44 | 0.48 | +0.01 | +0.0 | -0.15 | -1.9 | 1.9 |
| terra61-low | ×1.31 | 0.31 | -0.08 | -0.7 | -0.02 | -0.5 | 1.3 |
| sonnet55-low | ×1.08 | 0.77 | -0.21 | -0.8 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.42 | 0.40 | -0.16 | -1.0 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.30 | 0.19 | +0.10 | **+2.5** | +0.02 | +0.9 | 2.6 |
| terra61-medium | ×1.29 | 0.18 | +0.02 | +0.6 | +0.02 | +0.9 | 3.1 |
| haiku55-high | ×1.38 | 0.36 | -0.05 | -0.3 | -0.05 | -0.9 | 2.9 |
| terra61-high | ×1.28 | 0.24 | +0.20 | **+2.2** | +0.07 | +1.7 | 5.1 |
| haiku55-xhigh | ×1.39 | 0.33 | -0.12 | -0.9 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×1.12 | 0.17 | +0.00 | +0.1 | +0.03 | **+2.0** | 5.8 |
| sol62-high | ×1.13 | 0.18 | +0.12 | **+3.0** | +0.03 | +1.9 | 10.4 |
| astra62-high | ×1.06 | 0.23 | +0.14 | +1.7 | +0.12 | **+3.3** | 7.0 |
| bf1_good | ×0.69 | 0.63 | +nan | +nan | +0.17 | +0.9 | — |
| reference | **×1.71** | 0.55 | +0.01 | +0.1 | +0.01 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b65 ×1.24; b68 ×1.24; b71 ×1.24; b72 ×1.24; b81 ×1.24

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $866)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.61; annotators say $22)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $20)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $31)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $43)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low errs differently on pre-1950 books (+0.10 log, z +2.5)
- terra61-high errs differently on pre-1950 books (+0.20 log, z +2.2)
- sol62-medium's error drifts with value (slope +0.03, z +2.0)
- sol62-high errs differently on pre-1950 books (+0.12 log, z +3.0)
- astra62-high's error drifts with value (slope +0.12, z +3.3)
- reference is biased ×1.71

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.30, σ 0.18 | ×1.23, σ 0.18 | ×1.37, σ 0.17 | ×1.30, σ 0.19 |
| terra61-medium | ×1.29, σ 0.17 | ×1.28, σ 0.18 | ×1.31, σ 0.15 | ×1.29, σ 0.18 |
| sol62-medium | ×1.10, σ 0.14 | ×1.13, σ 0.14 | ×1.12, σ 0.19 | ×1.12, σ 0.17 |
| sol62-high | ×1.11, σ 0.14 | ×1.07, σ 0.16 | ×1.19, σ 0.18 | ×1.13, σ 0.18 |
| bookfinder | ×1.08, σ 0.35 (up 0.40 / down 0.31), mismatch 0.03, hit 97% | ×1.48, σ 0.48 (up 0.70 / down 0.21), mismatch 0.14, hit 73% | ×1.32, σ 0.57 (up 0.73 / down 0.39), mismatch 0.06, hit 74% | up 0.64 / down 0.32, mismatch 0.08 |
| value prior (median, spread) | $8, ×1.9 | $10, ×1.8 | $18, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 73% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.00 |
| 1 | terra61-medium | 0.048 | 1.40 |
| 2 | sol62-medium | 0.131 | 1.10 |
| 3 | sol61-low | 0.063 | 0.99 |
| 4 | sol62-high | 0.260 | 0.95 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.117
- sol61-low: +0.079
- sol62-medium: +0.080
- sol62-high: +0.036

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 62% | 100% | 61% | 20% | 0% | 0.113 | 0.26 | terra61-medium → sol61-low |
| $10–$30 | 36% | 100% | 69% | 91% | 4% | 0.222 | 0.63 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 100% | 97% | 0.494 | 4.67 | terra61-medium → sol62-medium → sol62-high → sol61-low |
| all | 100% | 100% | 65% | 47% | 4% | 0.161 | 0.50 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 51% | 100% | 79% | 28% | 0% | 0.135 | 0.28 | terra61-medium → sol61-low |
| $10–$30 | 45% | 100% | 77% | 94% | 3% | 0.227 | 0.67 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 4% | 100% | 100% | 100% | 94% | 0.487 | 4.68 | terra61-medium → sol62-medium → sol61-low → sol62-high |
| all | 100% | 100% | 79% | 60% | 4% | 0.189 | 0.61 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 23% | 100% | 73% | 7% | 0% | 0.103 | 0.32 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 41% | 7% | 0.183 | 1.14 | terra61-medium → sol61-low |
| $30–$100 | 24% | 100% | 100% | 100% | 98% | 0.496 | 4.21 | terra61-medium → sol62-medium → sol61-low → sol62-high |
| $100– | 2% | 100% | 100% | 100% | 100% | 0.502 | 10.56 | terra61-medium → sol62-medium → sol61-low → sol62-high |
| all | 100% | 100% | 94% | 48% | 29% | 0.245 | 1.84 | |

Candidates the menu passed over: bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.03 | — | 0.83 | 0.197 | 2% | 90 |
| cascade | 1.03 | +0.00 ± 0.00 | 0.84 | 0.195 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.03 | +0.00 ± 0.00 | 0.84 | 0.195 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.05 | +0.02 ± 0.06 | 0.91 | 0.134 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.05 | +0.02 ± 0.06 | 0.91 | 0.141 | 7% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.07 | +0.04 ± 0.05 | 0.78 | 0.287 | 100% | 90 |
| greedy, ≤3 tiers | 1.09 | +0.06 ± 0.04 | 0.92 | 0.174 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.09 | +0.06 ± 0.04 | 0.92 | 0.174 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.09 | +0.06 ± 0.05 | 0.92 | 0.176 | 3% | 90 |
| cascade, then BookFinder ceiling | 1.11 | +0.08 ± 0.01 | 0.84 | 0.276 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.13 | +0.10 ± 0.07 | 0.86 | 0.265 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.13 | +0.10 ± 0.06 | 0.91 | 0.217 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.16 | +0.13 ± 0.05 | 0.97 | 0.184 | 4% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.16 | +0.13 ± 0.07 | 0.97 | 0.195 | 2% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.16 | +0.13 ± 0.05 | 0.98 | 0.185 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.17 | +0.14 ± 0.08 | 0.98 | 0.194 | 0% | 90 |
| menu: terra61-medium + sol62-high | 1.18 | +0.15 ± 0.08 | 1.04 | 0.145 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 1.21 | +0.17 ± 0.08 | 1.05 | 0.160 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.21 | +0.18 ± 0.08 | 1.04 | 0.165 | 6% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.22 | +0.19 ± 0.09 | 1.06 | 0.156 | 18% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.22 | +0.19 ± 0.08 | 0.95 | 0.273 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.23 | +0.19 ± 0.05 | 0.96 | 0.264 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.23 | +0.20 ± 0.10 | 1.11 | 0.116 | 10% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.25 | +0.22 ± 0.09 | 1.07 | 0.179 | 3% | 90 |
| menu: sol61-low + sol62-medium | 1.26 | +0.23 ± 0.10 | 1.08 | 0.175 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.28 | +0.24 ± 0.07 | 1.03 | 0.243 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.28 | +0.24 ± 0.09 | 1.07 | 0.208 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.31 | +0.28 ± 0.10 | 1.05 | 0.254 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.31 | +0.28 ± 0.10 | 1.12 | 0.190 | 100% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.31 | +0.28 ± 0.10 | 1.12 | 0.197 | 6% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.32 | +0.29 ± 0.12 | 1.13 | 0.189 | 13% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.33 | +0.30 ± 0.10 | 1.07 | 0.261 | 100% | 90 |
| menu: sol61-low + sol62-high | 1.34 | +0.30 ± 0.13 | 1.13 | 0.208 | 0% | 90 |
| menu: sol62-medium + sol62-high | 1.36 | +0.32 ± 0.10 | 1.17 | 0.191 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.39 | +0.36 ± 0.13 | 1.16 | 0.230 | 100% | 90 |
| menu: sol61-low + terra61-medium | 1.41 | +0.37 ± 0.22 | 1.30 | 0.107 | 0% | 90 |
| menu: sol62-medium | 1.46 | +0.43 ± 0.16 | 1.33 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.46 | +0.43 ± 0.16 | 1.33 | 0.131 | 0% | 90 |
| menu: bookfinder + sol62-medium | 1.46 | +0.43 ± 0.17 | 1.32 | 0.146 | 15% | 90 |
| BookFinder first, then sol62-medium | 1.49 | +0.46 ± 0.17 | 1.28 | 0.212 | 100% | 90 |
| menu: bookfinder + sol62-high | 1.54 | +0.51 ± 0.11 | 1.27 | 0.265 | 6% | 90 |
| menu: sol62-high | 1.54 | +0.51 ± 0.12 | 1.28 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.54 | +0.51 ± 0.12 | 1.28 | 0.260 | 0% | 90 |
| BookFinder first, then sol62-high | 1.58 | +0.55 ± 0.11 | 1.24 | 0.341 | 100% | 90 |
| menu: terra61-medium | 1.65 | +0.62 ± 0.28 | 1.60 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.65 | +0.62 ± 0.28 | 1.60 | 0.048 | 0% | 90 |
| menu: bookfinder + sol61-low | 1.65 | +0.62 ± 0.21 | 1.57 | 0.084 | 25% | 90 |
| menu: sol61-low | 1.67 | +0.64 ± 0.22 | 1.61 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.67 | +0.64 ± 0.22 | 1.61 | 0.063 | 0% | 90 |
| menu: bookfinder + terra61-medium | 1.68 | +0.65 ± 0.27 | 1.61 | 0.067 | 27% | 90 |
| BookFinder first, then sol61-low | 1.70 | +0.67 ± 0.20 | 1.56 | 0.144 | 100% | 90 |
| BookFinder first, then terra61-medium | 1.75 | +0.72 ± 0.27 | 1.62 | 0.130 | 100% | 90 |
| sol62-high (raw) | 2.47 | +1.44 ± 0.36 | 2.21 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.62 | +1.59 ± 0.51 | 2.49 | 0.131 | 0% | 90 |
| fixed routing | 4.01 | +2.98 ± 0.75 | 3.91 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.92 | +3.88 ± 0.90 | 4.87 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.11 | +4.08 ± 0.96 | 5.03 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.11 | +4.08 ± 0.96 | 5.03 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.57 | +4.54 ± 0.97 | 5.51 | 0.063 | 0% | 90 |
| prior only | 6.93 | +5.90 ± 1.08 | 6.93 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low | 1.86 | — | 1.80 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.86 | +0.00 ± 0.00 | 1.80 | 0.062 | 0% | 30 |
| menu: bookfinder + sol61-low | 1.86 | +0.00 ± 0.03 | 1.78 | 0.076 | 21% | 30 |
| BookFinder first, then sol61-low | 1.89 | +0.03 ± 0.10 | 1.75 | 0.144 | 100% | 30 |
| menu: sol61-low + sol62-high | 1.96 | +0.10 ± 0.26 | 1.77 | 0.187 | 0% | 30 |
| menu: sol61-low + terra61-medium | 1.97 | +0.12 ± 0.29 | 1.87 | 0.105 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.98 | +0.12 ± 0.29 | 1.87 | 0.112 | 10% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.99 | +0.13 ± 0.27 | 1.80 | 0.190 | 5% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 2.01 | +0.16 ± 0.35 | 1.88 | 0.133 | 2% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 2.01 | +0.16 ± 0.35 | 1.88 | 0.131 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 2.06 | +0.20 ± 0.30 | 1.87 | 0.187 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-high | 2.09 | +0.24 ± 0.24 | 1.87 | 0.219 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.10 | +0.24 ± 0.35 | 1.88 | 0.213 | 100% | 30 |
| BookFinder first, then terra61-medium | 2.17 | +0.31 ± 0.27 | 2.04 | 0.132 | 100% | 30 |
| menu: bookfinder + terra61-medium | 2.19 | +0.33 ± 0.23 | 2.11 | 0.072 | 31% | 30 |
| menu: terra61-medium | 2.19 | +0.33 ± 0.23 | 2.14 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 2.19 | +0.33 ± 0.23 | 2.14 | 0.050 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.25 | +0.39 ± 0.35 | 2.03 | 0.215 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 2.25 | +0.39 ± 0.31 | 2.11 | 0.143 | 14% | 30 |
| menu: terra61-medium + sol62-high | 2.25 | +0.40 ± 0.32 | 2.12 | 0.133 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.26 | +0.40 ± 0.45 | 2.08 | 0.171 | 5% | 30 |
| cascade | 2.27 | +0.41 ± 0.48 | 2.09 | 0.179 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.27 | +0.41 ± 0.48 | 2.09 | 0.179 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.27 | +0.41 ± 0.48 | 2.09 | 0.181 | 4% | 30 |
| terra61-high (bias-corrected) | 2.27 | +0.41 ± 0.40 | 2.19 | 0.083 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 2.30 | +0.45 ± 0.49 | 2.06 | 0.242 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.33 | +0.47 ± 0.53 | 2.08 | 0.253 | 100% | 30 |
| greedy, ≤3 tiers | 2.33 | +0.47 ± 0.44 | 2.16 | 0.168 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.33 | +0.47 ± 0.44 | 2.16 | 0.168 | 0% | 30 |
| menu: sol62-high | 2.34 | +0.48 ± 0.35 | 2.09 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 2.34 | +0.48 ± 0.35 | 2.09 | 0.244 | 0% | 30 |
| menu: bookfinder + sol62-high | 2.34 | +0.48 ± 0.35 | 2.09 | 0.247 | 4% | 30 |
| cascade, then BookFinder ceiling | 2.35 | +0.49 ± 0.48 | 2.09 | 0.261 | 100% | 30 |
| menu: sol61-low + sol62-medium | 2.35 | +0.50 ± 0.50 | 2.18 | 0.174 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 2.36 | +0.50 ± 0.50 | 2.18 | 0.176 | 2% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.38 | +0.52 ± 0.45 | 2.10 | 0.274 | 100% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.38 | +0.52 ± 0.53 | 2.19 | 0.187 | 1% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 2.38 | +0.52 ± 0.53 | 2.20 | 0.186 | 0% | 30 |
| BookFinder first, then sol62-high | 2.39 | +0.53 ± 0.36 | 2.06 | 0.326 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.39 | +0.53 ± 0.48 | 2.11 | 0.286 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.46 | +0.60 ± 0.50 | 2.30 | 0.163 | 5% | 30 |
| menu: terra61-medium + sol62-medium | 2.46 | +0.61 ± 0.50 | 2.30 | 0.159 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.47 | +0.61 ± 0.54 | 2.30 | 0.173 | 4% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.48 | +0.62 ± 0.54 | 2.30 | 0.179 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.59 | +0.74 ± 0.50 | 2.35 | 0.241 | 100% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.60 | +0.74 ± 0.54 | 2.34 | 0.253 | 100% | 30 |
| haiku55-high (bias-corrected) | 2.66 | +0.81 ± 0.57 | 2.63 | 0.029 | 0% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.71 | +0.85 ± 0.69 | 2.45 | 0.257 | 100% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.75 | +0.89 ± 0.67 | 2.56 | 0.189 | 2% | 30 |
| menu: sol62-medium + sol62-high | 2.75 | +0.89 ± 0.67 | 2.56 | 0.187 | 0% | 30 |
| terra61-low (bias-corrected) | 2.77 | +0.91 ± 0.43 | 2.74 | 0.022 | 0% | 30 |
| menu: sol62-medium | 2.80 | +0.94 ± 0.75 | 2.67 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.80 | +0.94 ± 0.75 | 2.67 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 2.81 | +0.95 ± 0.75 | 2.67 | 0.135 | 7% | 30 |
| BookFinder first, then sol62-medium | 2.81 | +0.95 ± 0.77 | 2.60 | 0.209 | 100% | 30 |
| astra62-high (bias-corrected) | 2.91 | +1.05 ± 0.62 | 2.49 | 0.425 | 0% | 30 |
| sol62-high (raw) | 2.99 | +1.14 ± 1.01 | 2.75 | 0.244 | 0% | 30 |
| luna6-low (bias-corrected) | 3.05 | +1.19 ± 0.53 | 3.02 | 0.023 | 0% | 30 |
| haiku55-xhigh (bias-corrected) | 3.16 | +1.31 ± 0.78 | 3.10 | 0.068 | 0% | 30 |
| haiku55-medium (bias-corrected) | 3.21 | +1.35 ± 0.81 | 3.18 | 0.023 | 0% | 30 |
| sol62-medium (raw) | 3.46 | +1.60 ± 1.56 | 3.33 | 0.127 | 0% | 30 |
| haiku55-low (bias-corrected) | 3.62 | +1.76 ± 1.00 | 3.60 | 0.020 | 0% | 30 |
| astra62-high (raw) | 3.80 | +1.94 ± 1.59 | 3.37 | 0.425 | 0% | 30 |
| fixed routing | 3.81 | +1.95 ± 0.96 | 3.71 | 0.101 | 79% | 30 |
| bookfinder alone (prior on a miss) | 4.53 | +2.67 ± 1.32 | 4.45 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.53 | +2.67 ± 1.32 | 4.45 | 0.082 | 100% | 30 |
| terra61-high (raw) | 5.03 | +3.17 ± 1.81 | 4.95 | 0.083 | 0% | 30 |
| sonnet55-low (bias-corrected) | 5.59 | +3.74 ± 1.24 | 5.58 | 0.018 | 0% | 30 |
| prior only | 5.90 | +4.04 ± 1.45 | 5.90 | 0.000 | 0% | 30 |
| sol61-low (raw) | 6.42 | +4.56 ± 1.73 | 6.36 | 0.062 | 0% | 30 |
| terra61-medium (raw) | 6.58 | +4.72 ± 1.91 | 6.53 | 0.050 | 0% | 30 |
| luna6-low (raw) | 7.33 | +5.47 ± 2.10 | 7.31 | 0.023 | 0% | 30 |
| terra61-low (raw) | 7.76 | +5.90 ± 2.32 | 7.74 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 8.68 | +6.82 ± 2.50 | 8.61 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 9.21 | +7.35 ± 3.26 | 9.18 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 9.63 | +7.77 ± 2.85 | 9.60 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 9.83 | +7.98 ± 2.53 | 9.81 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.03 | +9.17 ± 2.94 | 11.01 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium | 1.67 | — | 1.55 | 0.116 | 10% | 90 |
| menu: terra61-medium + sol62-high | 1.68 | +0.02 ± 0.15 | 1.54 | 0.145 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.72 | +0.06 ± 0.12 | 1.59 | 0.134 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.73 | +0.06 ± 0.12 | 1.59 | 0.141 | 7% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.74 | +0.07 ± 0.16 | 1.58 | 0.156 | 18% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.77 | +0.11 ± 0.15 | 1.56 | 0.208 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.78 | +0.12 ± 0.02 | 1.59 | 0.190 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.79 | +0.12 ± 0.17 | 1.64 | 0.146 | 15% | 90 |
| menu: sol62-medium | 1.79 | +0.12 ± 0.19 | 1.66 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.79 | +0.12 ± 0.19 | 1.66 | 0.131 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 1.79 | +0.13 ± 0.17 | 1.63 | 0.160 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.80 | +0.13 ± 0.18 | 1.63 | 0.165 | 6% | 90 |
| BookFinder first, then sol62-medium | 1.81 | +0.15 ± 0.17 | 1.60 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.81 | +0.15 ± 0.16 | 1.63 | 0.179 | 3% | 90 |
| menu: sol61-low + sol62-medium | 1.83 | +0.16 ± 0.17 | 1.65 | 0.175 | 0% | 90 |
| menu: sol61-low + terra61-medium | 1.84 | +0.17 ± 0.20 | 1.73 | 0.107 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.85 | +0.18 ± 0.12 | 1.63 | 0.217 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.85 | +0.19 ± 0.20 | 1.66 | 0.189 | 13% | 90 |
| menu: sol61-low + sol62-high | 1.86 | +0.20 ± 0.22 | 1.66 | 0.208 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.87 | +0.20 ± 0.17 | 1.62 | 0.243 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.88 | +0.21 ± 0.16 | 1.62 | 0.254 | 100% | 90 |
| greedy, ≤3 tiers | 1.89 | +0.22 ± 0.11 | 1.71 | 0.174 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.89 | +0.22 ± 0.11 | 1.71 | 0.174 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.90 | +0.23 ± 0.11 | 1.72 | 0.176 | 3% | 90 |
| menu: sol62-high | 1.90 | +0.23 ± 0.15 | 1.64 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.90 | +0.23 ± 0.15 | 1.64 | 0.260 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.90 | +0.24 ± 0.15 | 1.64 | 0.265 | 6% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.90 | +0.24 ± 0.21 | 1.67 | 0.230 | 100% | 90 |
| menu: terra61-medium | 1.92 | +0.25 ± 0.27 | 1.87 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.92 | +0.25 ± 0.27 | 1.87 | 0.048 | 0% | 90 |
| menu: bookfinder + sol61-low | 1.93 | +0.26 ± 0.20 | 1.84 | 0.084 | 25% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.93 | +0.26 ± 0.10 | 1.66 | 0.265 | 100% | 90 |
| menu: sol61-low | 1.93 | +0.26 ± 0.21 | 1.87 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.93 | +0.26 ± 0.21 | 1.87 | 0.063 | 0% | 90 |
| BookFinder first, then sol62-high | 1.95 | +0.29 ± 0.15 | 1.61 | 0.341 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.97 | +0.31 ± 0.19 | 1.78 | 0.195 | 2% | 90 |
| menu: bookfinder + terra61-medium | 1.98 | +0.31 ± 0.27 | 1.91 | 0.067 | 27% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.98 | +0.31 ± 0.17 | 1.78 | 0.197 | 6% | 90 |
| BookFinder first, then sol61-low | 1.98 | +0.32 ± 0.19 | 1.84 | 0.144 | 100% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.98 | +0.32 ± 0.18 | 1.72 | 0.261 | 100% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 2.00 | +0.33 ± 0.20 | 1.80 | 0.194 | 0% | 90 |
| menu: sol62-medium + sol62-high | 2.03 | +0.37 ± 0.17 | 1.84 | 0.191 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.04 | +0.37 ± 0.19 | 1.77 | 0.273 | 100% | 90 |
| BookFinder first, then terra61-medium | 2.05 | +0.38 ± 0.26 | 1.92 | 0.130 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.08 | +0.41 ± 0.16 | 1.89 | 0.184 | 4% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.08 | +0.42 ± 0.16 | 1.89 | 0.185 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.15 | +0.49 ± 0.17 | 1.89 | 0.264 | 100% | 90 |
| sol62-high (raw) | 2.76 | +1.09 ± 0.32 | 2.50 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.93 | +1.27 ± 0.50 | 2.80 | 0.131 | 0% | 90 |
| cascade | 3.02 | +1.35 ± 0.36 | 2.82 | 0.195 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 3.02 | +1.35 ± 0.36 | 2.82 | 0.195 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 3.07 | +1.41 ± 0.37 | 2.88 | 0.197 | 2% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 3.26 | +1.60 ± 0.41 | 2.97 | 0.287 | 100% | 90 |
| cascade, then BookFinder ceiling | 3.32 | +1.65 ± 0.41 | 3.04 | 0.276 | 100% | 90 |
| fixed routing | 4.28 | +2.62 ± 0.72 | 4.18 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 5.03 | +3.37 ± 0.87 | 4.99 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.14 | +3.47 ± 0.86 | 5.06 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.14 | +3.47 ± 0.86 | 5.06 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.69 | +4.02 ± 0.94 | 5.63 | 0.063 | 0% | 90 |
| prior only | 6.93 | +5.26 ± 0.97 | 6.93 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90, sol62-high 90/90

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 2 of 46 qualify.

**Selected: menu: sol61-low + terra61-medium + sol62-high** (API 13.4¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium + sol62-high** | +0.02 ± 0.06 | +0.16 ± 0.35 | +0.06 ± 0.12 | 0.5 | 13.4 | yes |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.02 ± 0.06 | +0.16 ± 0.35 | +0.06 ± 0.12 | 0.5 | 14.1 | yes |
| menu: sol61-low + terra61-medium | +0.37 ± 0.22 | +0.12 ± 0.29 | +0.17 ± 0.20 | 1.7 | 10.7 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.10 ± 0.06 | +0.24 ± 0.35 | +0.18 ± 0.12 | 1.7 | 21.7 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.14 ± 0.08 | +0.52 ± 0.53 | +0.33 ± 0.20 | 1.7 | 19.4 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.13 ± 0.07 | +0.52 ± 0.53 | +0.31 ± 0.19 | 1.8 | 19.5 | no |
| menu: terra61-medium + sol62-high | +0.15 ± 0.08 | +0.40 ± 0.32 | +0.02 ± 0.15 | 1.8 | 14.5 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.20 ± 0.10 | +0.12 ± 0.29 | best | 2.0 | 11.6 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.06 ± 0.04 | +0.47 ± 0.44 | +0.22 ± 0.11 | 2.1 | 17.4 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.06 ± 0.05 | +0.40 ± 0.45 | +0.23 ± 0.11 | 2.1 | 17.6 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.19 ± 0.09 | +0.39 ± 0.31 | +0.07 ± 0.16 | 2.2 | 15.6 | no |
| menu: terra61-medium | +0.62 ± 0.28 | +0.33 ± 0.23 | +0.25 ± 0.27 | 2.2 | 4.8 | no |
| menu: sol61-low + sol62-medium | +0.23 ± 0.10 | +0.50 ± 0.50 | +0.16 ± 0.17 | 2.3 | 17.5 | no |
| menu: sol61-low + sol62-high | +0.30 ± 0.13 | +0.10 ± 0.26 | +0.20 ± 0.22 | 2.3 | 20.8 | no |
| menu: terra61-medium + sol62-medium | +0.17 ± 0.08 | +0.61 ± 0.50 | +0.13 ± 0.17 | 2.3 | 16.0 | no |
| menu: bookfinder + terra61-medium + sol62-medium | +0.18 ± 0.08 | +0.60 ± 0.50 | +0.13 ± 0.18 | 2.4 | 16.5 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.22 ± 0.09 | +0.50 ± 0.50 | +0.15 ± 0.16 | 2.4 | 17.9 | no |
| menu: bookfinder + terra61-medium | +0.65 ± 0.27 | +0.33 ± 0.23 | +0.31 ± 0.27 | 2.4 | 6.7 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.29 ± 0.12 | +0.13 ± 0.27 | +0.19 ± 0.20 | 2.4 | 18.9 | no |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | +0.19 ± 0.08 | +0.47 ± 0.53 | +0.37 ± 0.19 | 2.5 | 27.3 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.06 | terra61-medium → sol61-low | $2.00 | 0.40 | 0.080 |
| b02 | ISBN | $6.07 | $5.92 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.38 | 0.080 |
| b03 | modern | $8.49 | $6.30 | terra61-medium | $2.00 | 0.74 | 0.080 |
| b04 | ISBN | $17 | $22 | terra61-medium → sol62-medium → sol61-low | $10 | 0.53 | 0.080 |
| b05 | modern | $11 | $6.07 | terra61-medium → sol61-low | $2.00 | 0.52 | 0.080 |
| b06 | ISBN | $23 | $23 | terra61-medium → sol62-medium → sol61-low | $11 | 0.50 | 0.065 |
| b07 | modern | $25 | $18 | terra61-medium → sol62-medium → sol61-low | $8.00 | 0.59 | 0.065 |
| b08 | pre-1950 | $60 | $56 | terra61-medium → sol61-low → sol62-medium → sol62-high | $50 | 6.55 | 0.505 |
| b09 | pre-1950 | $190 | $119 | terra61-medium → sol62-high → sol61-low → sol62-medium | $112 | 8.88 | 0.495 |
| b10 | pre-1950 | $600 | $169 | terra61-medium → sol62-medium → sol62-high → sol61-low | $157 | 28.49 | 0.485 |
| b11 | ISBN | $13 | $11 | terra61-medium → sol61-low | $6.00 | 0.90 | 0.048 |
| b12 | ISBN | $25 | $20 | terra61-medium → sol62-medium → sol61-low | $11 | 2.05 | 0.048 |
| b13 | modern | $25 | $13 | terra61-medium → sol62-medium → sol61-low | $6.00 | 0.22 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol62-medium → sol61-low | $6.00 | 0.34 | 0.048 |
| b15 | ISBN | $50 | $10 | terra61-medium → sol62-medium | $5.00 | 0.35 | 0.048 |
| b16 | modern | $70 | $39 | terra61-medium → sol61-low → sol62-high → sol62-medium | $39 | 2.27 | 0.077 |
| b17 | modern | $82 | $34 | terra61-medium → sol62-medium → sol61-low → sol62-high | $32 | 2.79 | 0.077 |
| b18 | ISBN | $100 | $102 | terra61-medium → sol62-high → sol61-low → sol62-medium | $105 | 5.53 | 0.077 |
| b19 | modern | $119 | $31 | terra61-medium → sol62-medium → sol61-low → sol62-high | $30 | 6.35 | 0.077 |
| b20 | modern | $447 | $96 | terra61-medium → sol62-high → sol62-medium → sol61-low | $94 | 4.92 | 0.077 |
| b21 | pre-1950 | $9.38 | $9.78 | terra61-medium → sol61-low | $4.00 | 0.36 | 0.157 |
| b22 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.41 | 0.125 |
| b23 | pre-1950 | $23 | $14 | terra61-medium → sol61-low | $7.00 | 0.54 | 0.110 |
| b24 | pre-1950 | $25 | $12 | terra61-medium → sol61-low | $6.00 | 0.31 | 0.138 |
| b25 | pre-1950 | $35 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 0.56 | 0.238 |
| b26 | pre-1950 | $80 | $51 | terra61-medium → sol61-low → sol62-high → sol62-medium | $55 | 5.80 | 0.396 |
| b27 | pre-1950 | $100 | $31 | terra61-medium → sol61-low → sol62-medium → sol62-high | $14 | 10.75 | 0.155 |
| b28 | pre-1950 | $112 | $45 | terra61-medium → sol62-high → sol61-low → sol62-medium | $49 | 3.07 | 0.440 |
| b29 | pre-1950 | $300 | $33 | terra61-medium → sol61-low → sol62-medium → sol62-high | $33 | 2.38 | 0.505 |
| b30 | pre-1950 | $530 | $866 | terra61-medium → sol61-low → sol62-medium → sol62-high | $911 | 60.40 | 0.694 |
| b31 | ISBN | $4.89 | $3.81 | terra61-medium | $1.00 | 0.23 | 0.052 |
| b32 | ISBN | $2.51 | $4.72 | terra61-medium → sol61-low | $2.00 | 0.01 | 0.052 |
| b33 | modern | $8.78 | $9.19 | terra61-medium → sol62-medium | $5.00 | 0.88 | 0.052 |
| b34 | ISBN | $8.42 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.31 | 0.052 |
| b35 | modern | $7.00 | $6.55 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.17 | 0.052 |
| b36 | ISBN | $7.97 | $4.90 | terra61-medium → sol61-low | $2.00 | 0.01 | 0.109 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol62-medium → sol61-low | $8.00 | 0.55 | 0.109 |
| b38 | modern | $10 | $5.09 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.02 | 0.239 |
| b39 | modern | $11 | $18 | terra61-medium → sol62-medium → sol61-low | $9.00 | 0.83 | 0.109 |
| b40 | modern | $12 | $12 | terra61-medium → sol62-medium → sol61-low | $6.00 | 0.52 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol62-medium | $6.00 | 0.59 | 0.101 |
| b42 | modern | $15 | $6.38 | terra61-medium → sol61-low | $3.00 | 0.22 | 0.101 |
| b43 | modern | $40 | $21 | terra61-medium → sol62-medium → sol61-low | $10 | 0.59 | 0.101 |
| b44 | modern | $36 | $28 | terra61-medium → sol62-medium → sol61-low → sol62-high | $13 | 2.55 | 0.101 |
| b45 | ISBN | $25 | $13 | terra61-medium → sol62-medium | $6.00 | 0.34 | 0.101 |
| b46 | modern | $24 | $19 | terra61-medium → sol62-medium → sol61-low | $9.00 | 0.58 | 0.058 |
| b47 | ISBN | $45 | $26 | terra61-medium → sol62-medium → sol61-low → sol62-high | $13 | 1.30 | 0.058 |
| b48 | modern | $52 | $9.19 | terra61-medium → sol61-low → sol62-medium | $4.00 | 0.20 | 0.058 |
| b49 | modern | $52 | $22 | terra61-medium → sol62-medium → sol61-low | $10 | 0.81 | 0.058 |
| b50 | modern | $95 | $55 | sol61-low → sol62-medium → terra61-medium → sol62-high | $53 | 3.37 | 0.058 |
| b51 | modern | $89 | $28 | terra61-medium → sol62-medium → sol61-low | $13 | 5.66 | 0.074 |
| b52 | modern | $85 | $39 | terra61-medium → sol62-medium → sol61-low → sol62-high | $38 | 2.45 | 0.074 |
| b53 | ISBN | $51 | $35 | terra61-medium → sol62-medium → sol61-low → sol62-high | $35 | 2.51 | 0.074 |
| b54 | modern | $60 | $20 | terra61-medium → sol62-medium → sol61-low | $9.00 | 0.68 | 0.074 |
| b55 | modern | $89 | $94 | terra61-medium → sol62-medium → sol62-high → sol61-low | $95 | 5.93 | 0.074 |
| b56 | modern | $96 | $29 | terra61-medium → sol62-medium → sol61-low → sol62-high | $14 | 4.49 | 0.118 |
| b57 | modern | $50 | $28 | terra61-medium → sol62-medium → sol61-low | $13 | 3.68 | 0.227 |
| b58 | modern | $59 | $45 | terra61-medium → sol62-medium → sol61-low → sol62-high | $46 | 2.74 | 0.118 |
| b59 | modern | $150 | $63 | terra61-medium → sol62-high → sol62-medium → sol61-low | $62 | 3.95 | 0.559 |
| b60 | ISBN | $150 | $97 | terra61-medium → sol62-high → sol62-medium → sol61-low | $100 | 7.04 | 0.118 |
| b61 | modern | $110 | $18 | terra61-medium → sol62-medium → sol61-low | $8.00 | 0.71 | 0.049 |
| b62 | ISBN | $168 | $125 | terra61-medium → sol62-medium → sol61-low → sol62-high | $122 | 7.35 | 0.049 |
| b63 | modern | $110 | $31 | terra61-medium → sol62-medium → sol61-low → sol62-high | $14 | 9.73 | 0.049 |
| b64 | modern | $168 | $95 | terra61-medium → sol62-medium → sol61-low → sol62-high | $91 | 5.76 | 0.049 |
| b65 | modern | $250 | $43 | terra61-medium → sol62-medium → sol61-low → sol62-high | $41 | 2.79 | 0.049 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $6.00 | 0.75 | 0.138 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.76 | 0.110 |
| b68 | pre-1950 | $40 | $20 | terra61-medium → sol61-low → sol62-medium | $10 | 0.67 | 0.136 |
| b69 | pre-1950 | $20 | $7.61 | terra61-medium → sol61-low | $3.00 | 0.30 | 0.197 |
| b70 | pre-1950 | $50 | $34 | terra61-medium → sol61-low → sol62-medium → sol62-high | $37 | 2.45 | 0.543 |
| b71 | pre-1950 | $90 | $48 | terra61-medium → sol62-medium → sol61-low → sol62-high | $48 | 3.25 | 0.354 |
| b72 | pre-1950 | $50 | $40 | terra61-medium → sol62-medium → sol62-high → sol61-low | $40 | 2.70 | 0.435 |
| b73 | pre-1950 | $55 | $55 | terra61-medium → sol61-low → sol62-high → sol62-medium | $57 | 3.98 | 0.561 |
| b74 | pre-1950 | $50 | $40 | terra61-medium → sol61-low → sol62-high → sol62-medium | $41 | 2.78 | 0.464 |
| b75 | pre-1950 | $82 | $16 | terra61-medium → sol61-low | $7.00 | 0.52 | 0.171 |
| b76 | pre-1950 | $50 | $36 | terra61-medium → sol61-low → sol62-medium → sol62-high | $36 | 2.64 | 0.349 |
| b77 | pre-1950 | $70 | $125 | terra61-medium → sol62-high → sol61-low → sol62-medium | $132 | 8.22 | 0.418 |
| b78 | pre-1950 | $100 | $52 | terra61-medium → sol62-high → sol61-low → sol62-medium | $53 | 3.39 | 0.574 |
| b79 | pre-1950 | $126 | $69 | terra61-medium → sol62-medium → sol61-low → sol62-high | $69 | 4.76 | 0.378 |
| b80 | pre-1950 | $180 | $110 | terra61-medium → sol61-low → sol62-medium → sol62-high | $115 | 7.52 | 0.351 |
| b81 | pre-1950 | $200 | $174 | terra61-medium → sol62-high → sol62-medium → sol61-low | $180 | 12.33 | 0.486 |
| b82 | pre-1950 | $160 | $110 | terra61-medium → sol62-high → sol62-medium → sol61-low | $112 | 7.46 | 0.306 |
| b83 | pre-1950 | $190 | $142 | terra61-medium → sol62-medium → sol62-high → sol61-low | $146 | 9.76 | 0.618 |
| b84 | pre-1950 | $200 | $93 | terra61-medium → sol62-medium → sol61-low → sol62-high | $93 | 6.25 | 0.435 |
| b85 | pre-1950 | $125 | $65 | terra61-medium → sol61-low → sol62-high → sol62-medium | $67 | 4.41 | 0.357 |
| b86 | pre-1950 | $100 | $43 | terra61-medium → sol62-medium → sol62-high → sol61-low | $43 | 2.95 | 0.422 |
| b87 | pre-1950 | $200 | $45 | terra61-medium → sol62-medium → sol61-low → sol62-high | $44 | 2.89 | 0.469 |
| b88 | pre-1950 | $250 | $142 | terra61-medium → sol61-low → sol62-medium → sol62-high | $142 | 9.55 | 0.631 |
| b89 | pre-1950 | $325 | $223 | terra61-medium → sol62-high → sol62-medium → sol61-low | $226 | 14.96 | 0.317 |
| b90 | pre-1950 | $1,000 | $413 | terra61-medium → sol62-medium → sol61-low → sol62-high | $413 | 28.06 | 0.551 |
