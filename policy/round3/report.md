# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.64, listings below value spread 0.31, mismatch share 0.08). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.28. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $3.96 | $3.63–$4.32 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.77 | $5.29–$6.30 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.23 | $5.63–$6.80 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $21 | $19–$23 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.07 | $5.49–$6.63 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $22 | $20–$24 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $17–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $53 | $48–$57 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $118 | $106–$130 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $171 | $155–$190 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $11 | $10–$12 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $20 | $19–$22 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $13 | $12–$14 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $12–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $9.91 | $9.07–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $40 | $37–$44 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $33 | $30–$36 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $102 | $94–$112 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $32 | $29–$35 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $97 | $89–$106 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $9.54 | $8.74–$11 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $15 | $14–$17 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $15 | $13–$16 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $12 | $11–$13 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $23 | $21–$25 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $51 | $46–$57 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $30 | $27–$33 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $48 | $43–$53 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $34 | $31–$38 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $834 | $754–$911 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.77 | $3.36–$4.17 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.49 | $4.06–$5.03 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.30 | $8.31–$10 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.77 | $5.22–$6.46 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.38 | $5.70–$7.15 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.84 | $4.32–$5.42 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $14–$17 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.35 | $4.72–$5.99 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $18 | $16–$20 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $11–$14 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $10–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.55 | $5.77–$7.33 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$23 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $28 | $25–$31 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $13 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $27 | $24–$30 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $8.96 | $8.00–$10 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $22 | $20–$25 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $53 | $48–$60 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $28 | $25–$32 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $39 | $35–$44 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $35 | $31–$38 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $20 | $18–$22 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $90 | $82–$101 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $29 | $25–$32 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $29 | $26–$33 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $44 | $39–$49 |
| b59 | Night Walk | modern | $150 | — | $64 | $57–$72 |
| b60 | Moonlight | ISBN | $150 | $49 | $93 | $84–$104 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $18 | $16–$20 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $121 | $108–$133 |
| b63 | the Double Helix | modern | $110 | $9.91 | $32 | $28–$36 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $90 | $81–$102 |
| b65 | a President's Odyssey | modern | $250 | $11 | $43 | $38–$48 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $10–$13 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $11–$13 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $20 | $18–$23 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $7.61 | $6.80–$8.52 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $32 | $29–$36 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $47 | $42–$53 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $40 | $36–$45 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $52 | $47–$58 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $38 | $34–$43 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $15 | $14–$17 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $35 | $31–$39 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $121 | $108–$135 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $55 | $49–$61 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $67 | $60–$75 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $110 | $99–$124 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $167 | $149–$187 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $106 | $95–$121 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $140 | $125–$157 |
| b84 | Katooticut | pre-1950 | $200 | — | $90 | $81–$101 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $63 | $56–$70 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $44 | $39–$49 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $43 | $38–$48 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $144 | $127–$161 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $218 | $194–$244 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $408 | $360–$456 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.17 | 25/78 |
| Good+ without shipping (v2) | 78 | ×0.89 | 47/78 |
| Good+ without shipping (round 1) | 7 | ×0.85 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.05 | 34/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.18; tightest b87 ×0.51, b60 ×0.53, b78 ×0.61, b15 ×0.63.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 14 of 78.
- b30 My Travels in Europe and America, 1893: consensus $834 vs ceiling $28 (×29.84); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $20 vs ceiling $3.98 (×5.03); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $43 vs ceiling $11 (×3.76); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $32 vs ceiling $9.91 (×3.25); P(the listing is a mismatch) = 1.00
- b87 the Gospel of the Red Man: an indian bible: consensus $45 vs ceiling $22 (×2.04); P(the listing is a mismatch) = 0.05
- b60 Moonlight: consensus $97 vs ceiling $49 (×1.99); P(the listing is a mismatch) = 0.03
- b78 the Celtic Temperament: and other essays: consensus $56 vs ceiling $33 (×1.68); P(the listing is a mismatch) = 0.02
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $10 vs ceiling $6.22 (×1.65); P(the listing is a mismatch) = 0.01
- b73 Helena's Household: tale of Rome in the first cent: consensus $53 vs ceiling $33 (×1.62); P(the listing is a mismatch) = 0.02
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $64 vs ceiling $41 (×1.58); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $169 vs ceiling $125 (×1.35); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $39 vs ceiling $29 (×1.35); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $35 vs ceiling $27 (×1.29); P(the listing is a mismatch) = 0.00
- b80 the United States with Excursions to Mexico, Cuba,: consensus $112 vs ceiling $89 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.08. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.45 | 0.32 | -0.00 | -0.0 | -0.07 | -1.3 | 2.2 |
| haiku55-low | ×1.44 | 0.49 | +0.01 | +0.1 | -0.15 | -2.0 | 1.9 |
| terra61-low | ×1.32 | 0.32 | -0.08 | -0.7 | -0.03 | -0.5 | 1.3 |
| sonnet55-low | ×1.08 | 0.77 | -0.21 | -0.7 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.42 | 0.42 | -0.15 | -1.0 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.31 | 0.19 | +0.11 | **+2.7** | +0.02 | +1.2 | 2.6 |
| terra61-medium | ×1.30 | 0.18 | +0.03 | +0.8 | +0.02 | +1.2 | 3.1 |
| haiku55-high | ×1.39 | 0.38 | -0.04 | -0.3 | -0.06 | -1.0 | 2.9 |
| terra61-high | ×1.29 | 0.24 | +0.20 | **+2.2** | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.40 | 0.35 | -0.11 | -0.9 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×1.13 | 0.18 | +0.01 | +0.3 | +0.04 | **+2.0** | 5.8 |
| sol62-high | ×1.13 | 0.20 | +0.13 | **+3.0** | +0.04 | +1.9 | 10.4 |
| astra62-high | ×1.06 | 0.23 | +0.14 | +1.7 | +0.12 | **+3.2** | 7.0 |
| bf1_good | ×0.70 | 0.62 | +nan | +nan | +0.17 | +0.9 | — |
| reference | **×1.72** | 0.55 | +0.02 | +0.1 | +0.01 | +0.2 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b64 ×1.27; b65 ×1.27; b90 ×1.27; b42 ×1.27; b46 ×1.27

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $834)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.61; annotators say $22)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $20)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $32)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $43)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low errs differently on pre-1950 books (+0.11 log, z +2.7)
- terra61-high errs differently on pre-1950 books (+0.20 log, z +2.2)
- sol62-medium's error drifts with value (slope +0.04, z +2.0)
- sol62-high errs differently on pre-1950 books (+0.13 log, z +3.0)
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- reference is biased ×1.72

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.31, σ 0.18 | ×1.23, σ 0.17 | ×1.38, σ 0.16 | ×1.31, σ 0.19 |
| terra61-medium | ×1.31, σ 0.17 | ×1.27, σ 0.18 | ×1.32, σ 0.15 | ×1.30, σ 0.18 |
| sol62-medium | ×1.12, σ 0.15 | ×1.13, σ 0.15 | ×1.13, σ 0.20 | ×1.13, σ 0.18 |
| sol62-high | ×1.12, σ 0.15 | ×1.07, σ 0.18 | ×1.20, σ 0.20 | ×1.13, σ 0.20 |
| bookfinder | ×1.08, σ 0.35 (up 0.40 / down 0.30), mismatch 0.03, hit 97% | ×1.48, σ 0.48 (up 0.70 / down 0.21), mismatch 0.14, hit 72% | ×1.33, σ 0.57 (up 0.73 / down 0.38), mismatch 0.06, hit 74% | up 0.64 / down 0.31, mismatch 0.08 |
| value prior (median, spread) | $8, ×1.9 | $10, ×1.8 | $18, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 72% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 4.93 |
| 1 | terra61-medium | 0.048 | 1.37 |
| 2 | sol61-low | 0.063 | 1.08 |
| 3 | sol62-medium | 0.131 | 0.99 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.176
- sol61-low: +0.126
- sol62-medium: +0.089

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 63% | 100% | 63% | 12% | 0.104 | 0.26 | terra61-medium → sol61-low |
| $10–$30 | 34% | 100% | 92% | 73% | 0.201 | 0.77 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 100% | 0.242 | 5.48 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 74% | 35% | 0.141 | 0.56 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 51% | 100% | 83% | 18% | 0.125 | 0.29 | terra61-medium → sol61-low |
| $10–$30 | 45% | 100% | 99% | 70% | 0.203 | 0.84 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 4% | 100% | 99% | 100% | 0.241 | 5.63 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 91% | 45% | 0.164 | 0.73 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 23% | 100% | 68% | 3% | 0.095 | 0.32 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 19% | 0.135 | 1.22 | terra61-medium → sol61-low |
| $30–$100 | 24% | 100% | 100% | 98% | 0.240 | 4.77 | terra61-medium → sol61-low → sol62-medium |
| $100– | 1% | 100% | 100% | 100% | 0.242 | 9.55 | terra61-medium → sol61-low → sol62-medium |
| all | 100% | 100% | 92% | 35% | 0.152 | 1.98 | |

Candidates the menu passed over: sol62-high ($0.260), bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.05 | — | 0.91 | 0.141 | 2% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.06 | +0.01 ± 0.05 | 0.87 | 0.188 | 3% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.06 | +0.01 ± 0.05 | 0.87 | 0.188 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.07 | +0.02 ± 0.02 | 0.94 | 0.138 | 0% | 90 |
| cascade | 1.08 | +0.03 ± 0.05 | 0.90 | 0.182 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.10 | +0.05 ± 0.04 | 0.84 | 0.260 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.10 | +0.05 ± 0.06 | 0.92 | 0.183 | 4% | 90 |
| greedy, ≤3 tiers | 1.12 | +0.07 ± 0.06 | 0.94 | 0.179 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.12 | +0.07 ± 0.06 | 0.94 | 0.179 | 0% | 90 |
| cascade, then BookFinder ceiling | 1.13 | +0.08 ± 0.05 | 0.87 | 0.263 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.13 | +0.08 ± 0.01 | 0.92 | 0.212 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.14 | +0.09 ± 0.05 | 0.89 | 0.255 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.17 | +0.12 ± 0.06 | 1.06 | 0.114 | 10% | 90 |
| menu: sol61-low + terra61-medium | 1.18 | +0.12 ± 0.06 | 1.07 | 0.107 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.18 | +0.13 ± 0.10 | 1.00 | 0.183 | 8% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.20 | +0.15 ± 0.11 | 1.02 | 0.177 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.24 | +0.18 ± 0.10 | 1.07 | 0.170 | 7% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.25 | +0.19 ± 0.09 | 1.08 | 0.168 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.25 | +0.20 ± 0.06 | 1.06 | 0.190 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.25 | +0.20 ± 0.09 | 1.08 | 0.169 | 4% | 90 |
| menu: sol61-low + sol62-medium | 1.25 | +0.20 ± 0.12 | 1.09 | 0.164 | 0% | 90 |
| menu: terra61-medium + sol62-high | 1.28 | +0.22 ± 0.09 | 1.14 | 0.137 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.28 | +0.22 ± 0.10 | 1.01 | 0.271 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.28 | +0.23 ± 0.10 | 1.12 | 0.155 | 6% | 90 |
| menu: terra61-medium + sol62-medium | 1.28 | +0.23 ± 0.10 | 1.14 | 0.150 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.29 | +0.23 ± 0.08 | 1.14 | 0.149 | 18% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.29 | +0.24 ± 0.08 | 1.04 | 0.249 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.33 | +0.27 ± 0.09 | 1.09 | 0.234 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.33 | +0.28 ± 0.11 | 1.08 | 0.258 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.34 | +0.29 ± 0.09 | 1.16 | 0.186 | 100% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.35 | +0.30 ± 0.10 | 1.18 | 0.167 | 15% | 90 |
| menu: sol62-medium + sol62-high | 1.40 | +0.35 ± 0.11 | 1.25 | 0.154 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.41 | +0.36 ± 0.15 | 1.25 | 0.162 | 17% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.43 | +0.38 ± 0.10 | 1.20 | 0.235 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.45 | +0.40 ± 0.13 | 1.23 | 0.216 | 100% | 90 |
| menu: sol61-low + sol62-high | 1.45 | +0.40 ± 0.16 | 1.30 | 0.148 | 0% | 90 |
| menu: bookfinder + sol62-medium | 1.52 | +0.47 ± 0.16 | 1.38 | 0.146 | 16% | 90 |
| menu: sol62-medium | 1.53 | +0.48 ± 0.16 | 1.40 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.53 | +0.48 ± 0.16 | 1.40 | 0.131 | 0% | 90 |
| BookFinder first, then sol62-medium | 1.60 | +0.55 ± 0.16 | 1.39 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low | 1.61 | +0.56 ± 0.20 | 1.52 | 0.088 | 29% | 90 |
| menu: bookfinder + sol62-high | 1.62 | +0.57 ± 0.12 | 1.35 | 0.269 | 12% | 90 |
| menu: sol62-high | 1.63 | +0.58 ± 0.13 | 1.37 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.63 | +0.58 ± 0.13 | 1.37 | 0.260 | 0% | 90 |
| BookFinder first, then sol61-low | 1.63 | +0.58 ± 0.18 | 1.49 | 0.144 | 100% | 90 |
| menu: terra61-medium | 1.65 | +0.60 ± 0.24 | 1.60 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.65 | +0.60 ± 0.24 | 1.60 | 0.048 | 0% | 90 |
| menu: bookfinder + terra61-medium | 1.66 | +0.61 ± 0.23 | 1.59 | 0.066 | 26% | 90 |
| menu: sol61-low | 1.68 | +0.62 ± 0.21 | 1.61 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.68 | +0.62 ± 0.21 | 1.61 | 0.063 | 0% | 90 |
| BookFinder first, then sol62-high | 1.69 | +0.64 ± 0.12 | 1.35 | 0.341 | 100% | 90 |
| BookFinder first, then terra61-medium | 1.75 | +0.70 ± 0.23 | 1.63 | 0.130 | 100% | 90 |
| sol62-high (raw) | 2.63 | +1.57 ± 0.37 | 2.37 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.71 | +1.65 ± 0.52 | 2.57 | 0.131 | 0% | 90 |
| fixed routing | 4.05 | +3.00 ± 0.76 | 3.94 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 4.96 | +3.90 ± 0.89 | 4.91 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.10 | +4.05 ± 0.93 | 5.02 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.10 | +4.05 ± 0.93 | 5.02 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.60 | +4.55 ± 0.96 | 5.54 | 0.063 | 0% | 90 |
| prior only | 7.00 | +5.94 ± 1.05 | 7.00 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.73 | — | 1.59 | 0.145 | 2% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.77 | +0.04 ± 0.10 | 1.66 | 0.114 | 13% | 30 |
| menu: sol61-low + terra61-medium | 1.78 | +0.05 ± 0.10 | 1.67 | 0.105 | 0% | 30 |
| menu: sol61-low | 1.78 | +0.05 ± 0.30 | 1.72 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.78 | +0.05 ± 0.30 | 1.72 | 0.062 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.78 | +0.05 ± 0.05 | 1.64 | 0.142 | 0% | 30 |
| menu: bookfinder + sol61-low | 1.78 | +0.05 ± 0.30 | 1.70 | 0.081 | 25% | 30 |
| BookFinder first, then sol61-low | 1.79 | +0.06 ± 0.24 | 1.65 | 0.144 | 100% | 30 |
| menu: sol61-low + sol62-high | 1.80 | +0.07 ± 0.27 | 1.66 | 0.144 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.82 | +0.09 ± 0.03 | 1.62 | 0.199 | 100% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.85 | +0.12 ± 0.20 | 1.68 | 0.171 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.85 | +0.12 ± 0.10 | 1.66 | 0.187 | 100% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.85 | +0.12 ± 0.19 | 1.67 | 0.181 | 13% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.86 | +0.13 ± 0.27 | 1.70 | 0.155 | 14% | 30 |
| terra61-high (bias-corrected) | 1.86 | +0.13 ± 0.25 | 1.78 | 0.083 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.86 | +0.13 ± 0.20 | 1.65 | 0.219 | 100% | 30 |
| menu: sol61-low + sol62-medium | 1.89 | +0.16 ± 0.22 | 1.73 | 0.160 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 1.90 | +0.17 ± 0.22 | 1.73 | 0.170 | 14% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 1.92 | +0.19 ± 0.13 | 1.78 | 0.134 | 18% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.92 | +0.19 ± 0.19 | 1.67 | 0.248 | 100% | 30 |
| menu: terra61-medium + sol62-high | 1.93 | +0.20 ± 0.13 | 1.81 | 0.121 | 0% | 30 |
| menu: sol62-high | 1.94 | +0.21 ± 0.18 | 1.69 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 1.94 | +0.21 ± 0.18 | 1.69 | 0.244 | 0% | 30 |
| menu: bookfinder + sol62-high | 1.94 | +0.21 ± 0.18 | 1.69 | 0.253 | 11% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.95 | +0.22 ± 0.12 | 1.77 | 0.173 | 2% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.95 | +0.22 ± 0.12 | 1.78 | 0.172 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 1.97 | +0.24 ± 0.22 | 1.73 | 0.237 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.97 | +0.24 ± 0.13 | 1.81 | 0.168 | 2% | 30 |
| menu: terra61-medium | 1.99 | +0.26 ± 0.19 | 1.94 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 1.99 | +0.26 ± 0.19 | 1.94 | 0.050 | 0% | 30 |
| menu: bookfinder + terra61-medium | 2.01 | +0.28 ± 0.19 | 1.94 | 0.072 | 31% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.01 | +0.28 ± 0.13 | 1.81 | 0.203 | 100% | 30 |
| greedy, ≤3 tiers | 2.02 | +0.29 ± 0.14 | 1.85 | 0.166 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.02 | +0.29 ± 0.14 | 1.85 | 0.166 | 0% | 30 |
| cascade | 2.02 | +0.29 ± 0.14 | 1.85 | 0.168 | 0% | 30 |
| cascade, then BookFinder ceiling | 2.06 | +0.33 ± 0.13 | 1.81 | 0.250 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.07 | +0.34 ± 0.12 | 1.80 | 0.269 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.09 | +0.36 ± 0.13 | 1.83 | 0.264 | 100% | 30 |
| BookFinder first, then sol62-high | 2.09 | +0.36 ± 0.20 | 1.77 | 0.326 | 100% | 30 |
| BookFinder first, then terra61-medium | 2.10 | +0.37 ± 0.19 | 1.96 | 0.132 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.15 | +0.42 ± 0.20 | 2.00 | 0.151 | 1% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.15 | +0.42 ± 0.20 | 2.00 | 0.150 | 0% | 30 |
| menu: terra61-medium + sol62-medium | 2.21 | +0.48 ± 0.22 | 2.07 | 0.138 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.22 | +0.49 ± 0.17 | 1.97 | 0.248 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.22 | +0.49 ± 0.22 | 2.08 | 0.140 | 2% | 30 |
| menu: sol62-medium + sol62-high | 2.23 | +0.50 ± 0.31 | 2.08 | 0.150 | 0% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.24 | +0.51 ± 0.31 | 2.08 | 0.156 | 10% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.27 | +0.54 ± 0.19 | 2.03 | 0.236 | 100% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.33 | +0.60 ± 0.31 | 2.10 | 0.232 | 100% | 30 |
| menu: sol62-medium | 2.37 | +0.64 ± 0.43 | 2.24 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.37 | +0.64 ± 0.43 | 2.24 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 2.38 | +0.65 ± 0.43 | 2.24 | 0.134 | 10% | 30 |
| BookFinder first, then sol62-medium | 2.47 | +0.74 ± 0.43 | 2.26 | 0.209 | 100% | 30 |
| astra62-high (bias-corrected) | 2.48 | +0.75 ± 0.39 | 2.06 | 0.425 | 0% | 30 |
| terra61-low (bias-corrected) | 2.68 | +0.95 ± 0.39 | 2.65 | 0.022 | 0% | 30 |
| luna6-low (bias-corrected) | 2.71 | +0.98 ± 0.50 | 2.69 | 0.023 | 0% | 30 |
| sol62-high (raw) | 2.87 | +1.14 ± 0.78 | 2.63 | 0.244 | 0% | 30 |
| haiku55-high (bias-corrected) | 3.13 | +1.40 ± 0.57 | 3.10 | 0.029 | 0% | 30 |
| sol62-medium (raw) | 3.32 | +1.59 ± 1.34 | 3.20 | 0.127 | 0% | 30 |
| fixed routing | 3.39 | +1.66 ± 0.76 | 3.29 | 0.101 | 79% | 30 |
| haiku55-xhigh (bias-corrected) | 3.45 | +1.72 ± 0.87 | 3.38 | 0.068 | 0% | 30 |
| haiku55-medium (bias-corrected) | 3.51 | +1.78 ± 0.81 | 3.49 | 0.023 | 0% | 30 |
| astra62-high (raw) | 3.52 | +1.78 ± 1.37 | 3.09 | 0.425 | 0% | 30 |
| haiku55-low (bias-corrected) | 3.87 | +2.14 ± 0.99 | 3.85 | 0.020 | 0% | 30 |
| bookfinder alone (prior on a miss) | 4.34 | +2.61 ± 1.28 | 4.26 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.34 | +2.61 ± 1.28 | 4.26 | 0.082 | 100% | 30 |
| terra61-high (raw) | 5.14 | +3.41 ± 1.64 | 5.06 | 0.083 | 0% | 30 |
| sonnet55-low (bias-corrected) | 5.69 | +3.96 ± 1.21 | 5.67 | 0.018 | 0% | 30 |
| prior only | 6.02 | +4.29 ± 1.41 | 6.02 | 0.000 | 0% | 30 |
| sol61-low (raw) | 6.56 | +4.83 ± 1.77 | 6.49 | 0.062 | 0% | 30 |
| terra61-medium (raw) | 6.61 | +4.88 ± 1.93 | 6.56 | 0.050 | 0% | 30 |
| luna6-low (raw) | 7.55 | +5.82 ± 2.20 | 7.52 | 0.023 | 0% | 30 |
| terra61-low (raw) | 7.78 | +6.05 ± 2.34 | 7.76 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 8.99 | +7.26 ± 2.58 | 8.92 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 9.54 | +7.81 ± 3.38 | 9.51 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 10.11 | +8.38 ± 3.03 | 10.08 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 10.33 | +8.60 ± 2.70 | 10.31 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.20 | +9.47 ± 3.16 | 11.18 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol62-medium + sol62-high | 1.70 | — | 1.53 | 0.167 | 15% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.74 | +0.04 ± 0.11 | 1.62 | 0.114 | 10% | 90 |
| menu: terra61-medium + sol62-high | 1.74 | +0.04 ± 0.18 | 1.60 | 0.137 | 0% | 90 |
| menu: sol61-low + terra61-medium | 1.74 | +0.04 ± 0.11 | 1.63 | 0.107 | 0% | 90 |
| menu: bookfinder + sol62-medium | 1.74 | +0.04 ± 0.10 | 1.59 | 0.146 | 16% | 90 |
| menu: sol62-medium | 1.74 | +0.04 ± 0.11 | 1.61 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.74 | +0.04 ± 0.11 | 1.61 | 0.131 | 0% | 90 |
| menu: sol62-medium + sol62-high | 1.75 | +0.05 ± 0.04 | 1.60 | 0.154 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.76 | +0.06 ± 0.17 | 1.59 | 0.170 | 7% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.77 | +0.07 ± 0.18 | 1.62 | 0.149 | 18% | 90 |
| menu: terra61-medium + sol62-medium | 1.77 | +0.07 ± 0.17 | 1.62 | 0.150 | 0% | 90 |
| menu: sol61-low + sol62-medium | 1.77 | +0.08 ± 0.18 | 1.61 | 0.164 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.78 | +0.08 ± 0.18 | 1.62 | 0.155 | 6% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.78 | +0.08 ± 0.02 | 1.55 | 0.235 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.80 | +0.10 ± 0.18 | 1.61 | 0.186 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.80 | +0.10 ± 0.15 | 1.66 | 0.141 | 2% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.82 | +0.12 ± 0.15 | 1.68 | 0.138 | 0% | 90 |
| BookFinder first, then sol62-medium | 1.82 | +0.12 ± 0.10 | 1.61 | 0.212 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.84 | +0.14 ± 0.17 | 1.61 | 0.234 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.85 | +0.15 ± 0.20 | 1.67 | 0.183 | 8% | 90 |
| menu: sol62-high | 1.86 | +0.16 ± 0.14 | 1.60 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.86 | +0.16 ± 0.14 | 1.60 | 0.260 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.86 | +0.16 ± 0.11 | 1.67 | 0.190 | 100% | 90 |
| menu: bookfinder + sol62-high | 1.86 | +0.16 ± 0.14 | 1.59 | 0.269 | 12% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.87 | +0.17 ± 0.17 | 1.61 | 0.258 | 100% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.88 | +0.18 ± 0.21 | 1.70 | 0.177 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.91 | +0.21 ± 0.14 | 1.73 | 0.183 | 4% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.92 | +0.22 ± 0.15 | 1.71 | 0.212 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.92 | +0.22 ± 0.23 | 1.76 | 0.162 | 17% | 90 |
| greedy, ≤3 tiers | 1.94 | +0.24 ± 0.14 | 1.76 | 0.179 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.94 | +0.24 ± 0.14 | 1.76 | 0.179 | 0% | 90 |
| BookFinder first, then sol62-high | 1.94 | +0.24 ± 0.14 | 1.60 | 0.341 | 100% | 90 |
| menu: sol61-low + sol62-high | 1.94 | +0.24 ± 0.24 | 1.79 | 0.148 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.94 | +0.24 ± 0.14 | 1.69 | 0.255 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.95 | +0.26 ± 0.20 | 1.68 | 0.271 | 100% | 90 |
| menu: bookfinder + sol61-low | 1.98 | +0.28 ± 0.22 | 1.89 | 0.088 | 29% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.98 | +0.28 ± 0.17 | 1.73 | 0.249 | 100% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.98 | +0.28 ± 0.16 | 1.81 | 0.168 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.98 | +0.28 ± 0.22 | 1.77 | 0.216 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.98 | +0.28 ± 0.17 | 1.81 | 0.169 | 4% | 90 |
| menu: terra61-medium | 2.00 | +0.30 ± 0.29 | 1.95 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 2.00 | +0.30 ± 0.29 | 1.95 | 0.048 | 0% | 90 |
| BookFinder first, then sol61-low | 2.01 | +0.31 ± 0.21 | 1.87 | 0.144 | 100% | 90 |
| menu: bookfinder + terra61-medium | 2.03 | +0.33 ± 0.28 | 1.97 | 0.066 | 26% | 90 |
| menu: sol61-low | 2.04 | +0.34 ± 0.23 | 1.97 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.04 | +0.34 ± 0.23 | 1.97 | 0.063 | 0% | 90 |
| BookFinder first, then terra61-medium | 2.12 | +0.42 ± 0.28 | 1.99 | 0.130 | 100% | 90 |
| cascade | 2.16 | +0.46 ± 0.21 | 1.98 | 0.182 | 0% | 90 |
| cascade, then BookFinder ceiling | 2.30 | +0.60 ± 0.23 | 2.04 | 0.263 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.55 | +0.85 ± 0.31 | 2.36 | 0.188 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.57 | +0.87 ± 0.32 | 2.39 | 0.188 | 3% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.65 | +0.95 ± 0.35 | 2.39 | 0.260 | 100% | 90 |
| sol62-high (raw) | 2.80 | +1.10 ± 0.32 | 2.54 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 2.92 | +1.23 ± 0.47 | 2.79 | 0.131 | 0% | 90 |
| fixed routing | 4.26 | +2.57 ± 0.72 | 4.16 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 5.11 | +3.41 ± 0.88 | 5.06 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.14 | +3.44 ± 0.83 | 5.05 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.14 | +3.44 ± 0.83 | 5.05 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.78 | +4.08 ± 0.96 | 5.71 | 0.063 | 0% | 90 |
| prior only | 7.00 | +5.30 ± 0.95 | 7.00 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90, sol62-high 47/90

## Frozen policies on 60 new books

EM, priors and BookFinder hit rates fit on the first 30 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source. This is the round-2 recommendation tested on books it never saw.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium | 1.26 | — | 1.13 | 0.131 | 32% | 60 |
| menu: sol61-low + terra61-medium | 1.30 | +0.04 ± 0.06 | 1.19 | 0.107 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium | 1.33 | +0.07 ± 0.03 | 1.14 | 0.185 | 100% | 60 |
| menu: terra61-medium + sol62-medium | 1.33 | +0.08 ± 0.10 | 1.16 | 0.178 | 0% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.37 | +0.11 ± 0.09 | 1.21 | 0.160 | 32% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.42 | +0.16 ± 0.07 | 1.23 | 0.186 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.44 | +0.18 ± 0.09 | 1.23 | 0.213 | 100% | 60 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.47 | +0.21 ± 0.12 | 1.26 | 0.208 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.48 | +0.22 ± 0.09 | 1.23 | 0.248 | 100% | 60 |
| menu: sol61-low + terra61-medium + sol62-high | 1.50 | +0.24 ± 0.12 | 1.35 | 0.146 | 0% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.50 | +0.24 ± 0.10 | 1.28 | 0.215 | 16% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.50 | +0.25 ± 0.12 | 1.28 | 0.225 | 21% | 60 |
| menu: sol61-low + sol62-medium | 1.52 | +0.26 ± 0.16 | 1.33 | 0.183 | 0% | 60 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.54 | +0.28 ± 0.11 | 1.27 | 0.268 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-high | 1.56 | +0.31 ± 0.16 | 1.32 | 0.245 | 64% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.57 | +0.31 ± 0.12 | 1.37 | 0.199 | 0% | 60 |
| menu: bookfinder + terra61-medium + sol62-high | 1.58 | +0.32 ± 0.11 | 1.36 | 0.221 | 42% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.58 | +0.32 ± 0.21 | 1.35 | 0.234 | 100% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.58 | +0.32 ± 0.21 | 1.38 | 0.200 | 15% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.60 | +0.34 ± 0.23 | 1.40 | 0.197 | 23% | 60 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.61 | +0.35 ± 0.15 | 1.38 | 0.223 | 21% | 60 |
| BookFinder first, then terra61-medium + sol62-high | 1.61 | +0.35 ± 0.12 | 1.36 | 0.246 | 100% | 60 |
| menu: terra61-medium + sol62-high | 1.61 | +0.35 ± 0.12 | 1.34 | 0.273 | 0% | 60 |
| menu: sol61-low | 1.64 | +0.39 ± 0.22 | 1.58 | 0.063 | 0% | 60 |
| sol61-low (bias-corrected) | 1.64 | +0.39 ± 0.22 | 1.58 | 0.063 | 0% | 60 |
| menu: sol61-low + sol62-medium + sol62-high | 1.65 | +0.39 ± 0.19 | 1.44 | 0.207 | 0% | 60 |
| menu: bookfinder + terra61-medium | 1.66 | +0.40 ± 0.15 | 1.55 | 0.110 | 74% | 60 |
| menu: bookfinder + sol62-medium + sol62-high | 1.67 | +0.41 ± 0.16 | 1.46 | 0.207 | 41% | 60 |
| BookFinder first, then terra61-medium + sol62-medium | 1.67 | +0.41 ± 0.23 | 1.43 | 0.239 | 100% | 60 |
| menu: sol61-low + sol62-high | 1.67 | +0.41 ± 0.22 | 1.46 | 0.210 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-high | 1.67 | +0.42 ± 0.16 | 1.42 | 0.253 | 100% | 60 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.68 | +0.42 ± 0.16 | 1.42 | 0.263 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-medium | 1.69 | +0.43 ± 0.24 | 1.49 | 0.200 | 21% | 60 |
| BookFinder first, then sol61-low + sol62-medium | 1.72 | +0.47 ± 0.24 | 1.48 | 0.243 | 100% | 60 |
| BookFinder first, then sol62-medium + sol62-high | 1.73 | +0.47 ± 0.16 | 1.48 | 0.246 | 100% | 60 |
| BookFinder first, then terra61-medium | 1.74 | +0.49 ± 0.15 | 1.62 | 0.128 | 100% | 60 |
| menu: bookfinder + sol61-low | 1.75 | +0.49 ± 0.16 | 1.62 | 0.131 | 83% | 60 |
| menu: terra61-medium | 1.77 | +0.51 ± 0.33 | 1.72 | 0.047 | 0% | 60 |
| terra61-medium (bias-corrected) | 1.77 | +0.51 ± 0.33 | 1.72 | 0.047 | 0% | 60 |
| menu: sol62-medium + sol62-high | 1.78 | +0.52 ± 0.19 | 1.61 | 0.170 | 0% | 60 |
| BookFinder first, then sol61-low | 1.78 | +0.53 ± 0.16 | 1.64 | 0.144 | 100% | 60 |
| menu: bookfinder + sol62-medium | 1.81 | +0.55 ± 0.28 | 1.63 | 0.177 | 49% | 60 |
| menu: sol62-medium | 1.84 | +0.58 ± 0.27 | 1.70 | 0.133 | 0% | 60 |
| sol62-medium (bias-corrected) | 1.84 | +0.58 ± 0.27 | 1.70 | 0.133 | 0% | 60 |
| BookFinder first, then sol62-medium | 1.87 | +0.61 ± 0.28 | 1.66 | 0.214 | 100% | 60 |
| menu: bookfinder + sol62-high | 1.95 | +0.69 ± 0.18 | 1.63 | 0.313 | 52% | 60 |
| BookFinder first, then sol62-high | 1.97 | +0.72 ± 0.18 | 1.64 | 0.338 | 100% | 60 |
| menu: sol62-high | 2.05 | +0.80 ± 0.22 | 1.79 | 0.269 | 0% | 60 |
| sol62-high (bias-corrected) | 2.05 | +0.80 ± 0.22 | 1.79 | 0.269 | 0% | 60 |
| menu: bookfinder | 5.58 | +4.32 ± 1.20 | 5.50 | 0.081 | 100% | 60 |

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 46 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 14.1¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | best | best | +0.10 ± 0.15 | +0.11 ± 0.09 | 1.3 | 14.1 | no |
| menu: sol61-low + sol62-medium | +0.20 ± 0.12 | +0.16 ± 0.22 | +0.08 ± 0.18 | +0.26 ± 0.16 | 1.7 | 16.4 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.05 ± 0.06 | +0.24 ± 0.13 | +0.21 ± 0.14 | +0.32 ± 0.21 | 1.8 | 18.3 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.18 ± 0.10 | +0.17 ± 0.22 | +0.06 ± 0.17 | +0.43 ± 0.24 | 1.8 | 17.0 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.02 | +0.05 ± 0.05 | +0.12 ± 0.15 | +0.24 ± 0.12 | 2.0 | 13.8 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.15 ± 0.11 | +0.12 ± 0.20 | +0.18 ± 0.21 | +0.39 ± 0.19 | 2.0 | 17.7 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.12 ± 0.06 | +0.04 ± 0.10 | +0.04 ± 0.11 | best | 2.1 | 11.4 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.07 ± 0.06 | +0.29 ± 0.14 | +0.24 ± 0.14 | +0.16 ± 0.07 | 2.2 | 17.9 | no |
| menu: sol61-low + terra61-medium | +0.12 ± 0.06 | +0.05 ± 0.10 | +0.04 ± 0.11 | +0.04 ± 0.06 | 2.2 | 10.7 | no |
| menu: terra61-medium + sol62-medium + sol62-high | +0.19 ± 0.09 | +0.42 ± 0.20 | +0.28 ± 0.16 | +0.21 ± 0.12 | 2.2 | 16.8 | no |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | +0.20 ± 0.09 | +0.42 ± 0.20 | +0.28 ± 0.17 | +0.25 ± 0.12 | 2.2 | 16.9 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.13 ± 0.10 | +0.12 ± 0.19 | +0.15 ± 0.20 | +0.35 ± 0.15 | 2.3 | 18.3 | no |
| menu: bookfinder + terra61-medium + sol62-medium | +0.23 ± 0.10 | +0.49 ± 0.22 | +0.08 ± 0.18 | +0.34 ± 0.23 | 2.3 | 15.5 | no |
| menu: terra61-medium + sol62-medium | +0.23 ± 0.10 | +0.48 ± 0.22 | +0.07 ± 0.17 | +0.08 ± 0.10 | 2.3 | 15.0 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.36 ± 0.15 | +0.13 ± 0.27 | +0.22 ± 0.23 | +0.31 ± 0.16 | 2.4 | 16.2 | no |
| menu: sol61-low + sol62-high | +0.40 ± 0.16 | +0.07 ± 0.27 | +0.24 ± 0.24 | +0.41 ± 0.22 | 2.5 | 14.8 | no |
| menu: terra61-medium | +0.60 ± 0.24 | +0.26 ± 0.19 | +0.30 ± 0.29 | +0.51 ± 0.33 | 2.5 | 4.8 | no |
| menu: bookfinder + terra61-medium | +0.61 ± 0.23 | +0.28 ± 0.19 | +0.33 ± 0.28 | +0.40 ± 0.15 | 2.6 | 6.6 | no |
| BookFinder first, then sol61-low + sol62-medium | +0.28 ± 0.11 | +0.24 ± 0.22 | +0.17 ± 0.17 | +0.47 ± 0.24 | 2.7 | 25.8 | no |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | +0.22 ± 0.10 | +0.19 ± 0.19 | +0.26 ± 0.20 | +0.42 ± 0.16 | 2.7 | 27.1 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $3.96 | terra61-medium → sol61-low | $2.00 | 0.63 | 0.080 |
| b02 | ISBN | $6.07 | $5.77 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.32 | 0.080 |
| b03 | modern | $8.49 | $6.23 | terra61-medium | $2.00 | 0.65 | 0.080 |
| b04 | ISBN | $17 | $21 | terra61-medium → sol62-medium → sol61-low | $10 | 0.53 | 0.080 |
| b05 | modern | $11 | $6.07 | terra61-medium → sol61-low | $2.00 | 0.54 | 0.080 |
| b06 | ISBN | $23 | $22 | terra61-medium → sol62-medium → sol61-low | $11 | 0.65 | 0.065 |
| b07 | modern | $25 | $18 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.63 | 0.065 |
| b08 | pre-1950 | $60 | $53 | terra61-medium → sol61-low → sol62-medium | $51 | 3.99 | 0.505 |
| b09 | pre-1950 | $190 | $118 | terra61-medium → sol61-low → sol62-medium | $115 | 8.66 | 0.495 |
| b10 | pre-1950 | $600 | $171 | terra61-medium → sol62-medium → sol61-low | $157 | 33.87 | 0.485 |
| b11 | ISBN | $13 | $11 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.24 | 0.048 |
| b12 | ISBN | $25 | $20 | terra61-medium → sol62-medium → sol61-low | $11 | 1.86 | 0.048 |
| b13 | modern | $25 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.32 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low | $6.00 | 0.42 | 0.048 |
| b15 | ISBN | $50 | $9.91 | terra61-medium → sol61-low | $5.00 | 0.42 | 0.048 |
| b16 | modern | $70 | $40 | terra61-medium → sol61-low → sol62-medium | $47 | 8.45 | 0.077 |
| b17 | modern | $82 | $33 | terra61-medium → sol61-low → sol62-medium | $14 | 16.66 | 0.077 |
| b18 | ISBN | $100 | $102 | terra61-medium → sol62-medium → sol62-high → sol61-low | $105 | 6.42 | 0.077 |
| b19 | modern | $119 | $32 | terra61-medium → sol62-medium → sol61-low → sol62-high | $31 | 5.32 | 0.077 |
| b20 | modern | $447 | $97 | terra61-medium → sol62-medium → sol61-low → sol62-high | $90 | 8.07 | 0.077 |
| b21 | pre-1950 | $9.38 | $9.54 | terra61-medium → sol61-low | $4.00 | 0.33 | 0.157 |
| b22 | pre-1950 | $20 | $15 | terra61-medium → sol61-low | $7.00 | 0.45 | 0.125 |
| b23 | pre-1950 | $23 | $15 | terra61-medium → sol61-low | $7.00 | 0.43 | 0.110 |
| b24 | pre-1950 | $25 | $12 | terra61-medium → sol61-low | $6.00 | 0.45 | 0.138 |
| b25 | pre-1950 | $35 | $23 | terra61-medium → sol61-low | $11 | 0.68 | 0.238 |
| b26 | pre-1950 | $80 | $51 | terra61-medium → sol61-low → sol62-medium | $54 | 4.14 | 0.396 |
| b27 | pre-1950 | $100 | $30 | terra61-medium → sol61-low → sol62-medium | $30 | 8.54 | 0.155 |
| b28 | pre-1950 | $112 | $48 | terra61-medium → sol62-medium → sol61-low | $53 | 3.94 | 0.440 |
| b29 | pre-1950 | $300 | $34 | terra61-medium → sol61-low → sol62-medium | $33 | 3.04 | 0.505 |
| b30 | pre-1950 | $530 | $834 | terra61-medium → sol61-low → sol62-medium | $866 | 55.50 | 0.694 |
| b31 | ISBN | $4.89 | $3.77 | terra61-medium | $1.00 | 0.23 | 0.052 |
| b32 | ISBN | $2.51 | $4.49 | terra61-medium → sol61-low | $2.00 | 0.08 | 0.052 |
| b33 | modern | $8.78 | $9.30 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.81 | 0.052 |
| b34 | ISBN | $8.42 | $5.77 | terra61-medium → sol61-low | $2.00 | 0.30 | 0.052 |
| b35 | modern | $7.00 | $6.38 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.24 | 0.052 |
| b36 | ISBN | $7.97 | $4.84 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.109 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol61-low → sol62-medium | $7.00 | 0.55 | 0.109 |
| b38 | modern | $10 | $5.35 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.08 | 0.239 |
| b39 | modern | $11 | $18 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.79 | 0.109 |
| b40 | modern | $12 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.44 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.34 | 0.101 |
| b42 | modern | $15 | $6.55 | sol61-low → terra61-medium | $3.00 | 0.17 | 0.101 |
| b43 | modern | $40 | $21 | terra61-medium → sol61-low → sol62-medium | $10 | 0.69 | 0.101 |
| b44 | modern | $36 | $28 | terra61-medium → sol62-medium → sol61-low | $14 | 3.75 | 0.101 |
| b45 | ISBN | $25 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.39 | 0.101 |
| b46 | modern | $24 | $19 | sol61-low → terra61-medium → sol62-medium | $9.00 | 0.66 | 0.058 |
| b47 | ISBN | $45 | $27 | terra61-medium → sol62-medium → sol61-low | $13 | 2.07 | 0.058 |
| b48 | modern | $52 | $8.96 | terra61-medium → sol61-low → sol62-medium | $4.00 | 0.20 | 0.058 |
| b49 | modern | $52 | $22 | terra61-medium → sol61-low → sol62-medium | $10 | 0.99 | 0.058 |
| b50 | modern | $95 | $53 | sol61-low → terra61-medium → sol62-medium | $49 | 4.31 | 0.058 |
| b51 | modern | $89 | $28 | terra61-medium → sol62-medium → sol61-low | $13 | 6.83 | 0.074 |
| b52 | modern | $85 | $39 | terra61-medium → sol62-medium → sol61-low | $38 | 2.84 | 0.074 |
| b53 | ISBN | $51 | $35 | terra61-medium → sol62-medium → sol61-low | $37 | 3.35 | 0.074 |
| b54 | modern | $60 | $20 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.79 | 0.074 |
| b55 | modern | $89 | $90 | terra61-medium → sol62-medium → sol61-low | $91 | 6.37 | 0.074 |
| b56 | modern | $96 | $29 | terra61-medium → sol61-low → sol62-medium | $14 | 4.96 | 0.118 |
| b57 | modern | $50 | $29 | terra61-medium → sol62-medium → sol61-low | $13 | 5.32 | 0.227 |
| b58 | modern | $59 | $44 | terra61-medium → sol62-medium → sol61-low | $49 | 4.22 | 0.118 |
| b59 | modern | $150 | $64 | terra61-medium → sol62-medium → sol61-low | $64 | 4.62 | 0.559 |
| b60 | ISBN | $150 | $93 | terra61-medium → sol62-medium → sol61-low | $95 | 7.74 | 0.118 |
| b61 | modern | $110 | $18 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.77 | 0.049 |
| b62 | ISBN | $168 | $121 | terra61-medium → sol62-medium → sol61-low → sol62-high | $118 | 8.08 | 0.049 |
| b63 | modern | $110 | $32 | terra61-medium → sol62-medium → sol61-low | $33 | 7.40 | 0.049 |
| b64 | modern | $168 | $90 | sol61-low → sol62-medium → terra61-medium | $88 | 6.34 | 0.049 |
| b65 | modern | $250 | $43 | terra61-medium → sol62-medium → sol61-low | $41 | 3.19 | 0.049 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $6.00 | 0.65 | 0.138 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.63 | 0.110 |
| b68 | pre-1950 | $40 | $20 | terra61-medium → sol61-low → sol62-medium | $9.00 | 0.89 | 0.136 |
| b69 | pre-1950 | $20 | $7.61 | terra61-medium → sol61-low | $3.00 | 0.34 | 0.197 |
| b70 | pre-1950 | $50 | $32 | terra61-medium → sol61-low → sol62-high | $36 | 3.87 | 0.543 |
| b71 | pre-1950 | $90 | $47 | terra61-medium → sol62-medium → sol61-low | $48 | 3.41 | 0.354 |
| b72 | pre-1950 | $50 | $40 | terra61-medium → sol61-low → sol62-medium | $40 | 2.92 | 0.435 |
| b73 | pre-1950 | $55 | $52 | terra61-medium → sol61-low → sol62-medium | $55 | 4.22 | 0.561 |
| b74 | pre-1950 | $50 | $38 | terra61-medium → sol61-low → sol62-medium | $38 | 2.75 | 0.464 |
| b75 | pre-1950 | $82 | $15 | terra61-medium → sol61-low | $7.00 | 0.55 | 0.171 |
| b76 | pre-1950 | $50 | $35 | terra61-medium → sol61-low → sol62-medium | $33 | 3.72 | 0.349 |
| b77 | pre-1950 | $70 | $121 | terra61-medium → sol62-medium → sol61-low | $127 | 7.90 | 0.418 |
| b78 | pre-1950 | $100 | $55 | terra61-medium → sol61-low → sol62-medium | $57 | 4.24 | 0.574 |
| b79 | pre-1950 | $126 | $67 | terra61-medium → sol62-medium → sol61-low | $65 | 5.35 | 0.378 |
| b80 | pre-1950 | $180 | $110 | terra61-medium → sol61-low → sol62-high → sol62-medium | $115 | 8.07 | 0.351 |
| b81 | pre-1950 | $200 | $167 | terra61-medium → sol62-medium → sol61-low → sol62-high | $176 | 12.57 | 0.486 |
| b82 | pre-1950 | $160 | $106 | terra61-medium → sol62-medium → sol61-low → sol62-high | $109 | 7.81 | 0.306 |
| b83 | pre-1950 | $190 | $140 | terra61-medium → sol62-medium → sol61-low | $144 | 10.34 | 0.618 |
| b84 | pre-1950 | $200 | $90 | terra61-medium → sol62-medium → sol61-low → sol62-high | $91 | 6.69 | 0.435 |
| b85 | pre-1950 | $125 | $63 | terra61-medium → sol61-low → sol62-medium | $66 | 4.70 | 0.357 |
| b86 | pre-1950 | $100 | $44 | terra61-medium → sol62-medium → sol61-low | $44 | 3.21 | 0.422 |
| b87 | pre-1950 | $200 | $43 | terra61-medium → sol62-medium → sol61-low | $44 | 3.15 | 0.469 |
| b88 | pre-1950 | $250 | $144 | terra61-medium → sol61-low → sol62-medium | $149 | 10.81 | 0.631 |
| b89 | pre-1950 | $325 | $218 | terra61-medium → sol62-medium → sol62-high → sol61-low | $223 | 15.84 | 0.317 |
| b90 | pre-1950 | $1,000 | $408 | terra61-medium → sol62-high → sol61-low → sol62-medium | $408 | 30.34 | 0.551 |
