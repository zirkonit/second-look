# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.64, listings below value spread 0.31, mismatch share 0.09). Within-family error correlation ρ = 0.80. Mean LLM bias ×1.29. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $3.81 | $3.49–$4.22 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.16 | $4.72–$5.70 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $5.99 | $5.42–$6.55 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $20 | $19–$22 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $5.77 | $5.29–$6.38 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $23 | $21–$25 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $16–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $49 | $45–$54 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $109 | $100–$121 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $171 | $157–$190 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $10 | $9.42–$11 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $13 | $12–$14 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $12–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $9.78 | $8.96–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $45 | $41–$50 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $32 | $29–$35 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $105 | $96–$116 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $33 | $30–$36 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $96 | $88–$105 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $9.30 | $8.41–$10 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $15 | $14–$17 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $16 | $14–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $11 | $10–$12 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $23 | $21–$25 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $51 | $47–$57 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $30 | $27–$33 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $56 | $51–$62 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $33 | $30–$36 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $783 | $717–$866 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.63 | $3.24–$4.06 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.17 | $3.72–$4.66 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $10 | $9.19–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.85 | $5.22–$6.55 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.46 | $5.77–$7.24 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.66 | $4.17–$5.22 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $15 | $13–$17 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.16 | $4.61–$5.77 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $18 | $16–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $12–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $10–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.07 | $5.42–$6.80 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$23 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $30 | $26–$33 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $13 | $12–$14 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$21 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $27 | $24–$31 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $8.41 | $7.52–$9.42 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $22 | $20–$25 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $48 | $43–$53 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $29 | $26–$32 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $40 | $36–$45 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $35 | $31–$39 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $20 | $18–$22 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $91 | $82–$101 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $29 | $26–$33 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $26 | $23–$29 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $51 | $46–$57 |
| b59 | Night Walk | modern | $150 | — | $62 | $55–$69 |
| b60 | Moonlight | ISBN | $150 | $49 | $90 | $81–$101 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $18 | $16–$20 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $118 | $105–$132 |
| b63 | the Double Helix | modern | $110 | $9.91 | $37 | $33–$41 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $93 | $83–$104 |
| b65 | a President's Odyssey | modern | $250 | $11 | $44 | $39–$49 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $10–$13 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $10–$13 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $20 | $17–$22 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $7.52 | $6.71–$8.52 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $31 | $27–$34 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $46 | $41–$53 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $39 | $35–$44 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $51 | $46–$57 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $38 | $33–$42 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $15 | $14–$17 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $35 | $31–$39 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $110 | $99–$124 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $55 | $49–$62 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $65 | $57–$73 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $109 | $97–$122 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $163 | $146–$182 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $104 | $93–$118 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $135 | $121–$153 |
| b84 | Katooticut | pre-1950 | $200 | — | $88 | $79–$100 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $61 | $55–$69 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $44 | $39–$49 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $43 | $38–$48 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $146 | $128–$163 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $212 | $190–$238 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $398 | $355–$445 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.17 | 25/78 |
| Good+ without shipping (v2) | 78 | ×0.87 | 47/78 |
| Good+ without shipping (round 1) | 7 | ×0.88 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.08 | 36/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.18; tightest b87 ×0.51, b60 ×0.54, b78 ×0.60, b15 ×0.64.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 14 of 78.
- b30 My Travels in Europe and America, 1893: consensus $783 vs ceiling $28 (×28.02); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $20 vs ceiling $3.98 (×4.97); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $44 vs ceiling $11 (×3.85); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $37 vs ceiling $9.91 (×3.74); P(the listing is a mismatch) = 1.00
- b87 the Gospel of the Red Man: an indian bible: consensus $45 vs ceiling $22 (×2.04); P(the listing is a mismatch) = 0.05
- b60 Moonlight: consensus $95 vs ceiling $49 (×1.94); P(the listing is a mismatch) = 0.04
- b78 the Celtic Temperament: and other essays: consensus $57 vs ceiling $33 (×1.73); P(the listing is a mismatch) = 0.03
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $10 vs ceiling $6.22 (×1.61); P(the listing is a mismatch) = 0.01
- b73 Helena's Household: tale of Rome in the first cent: consensus $53 vs ceiling $33 (×1.60); P(the listing is a mismatch) = 0.02
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $63 vs ceiling $41 (×1.54); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $165 vs ceiling $125 (×1.32); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $38 vs ceiling $29 (×1.32); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $36 vs ceiling $27 (×1.31); P(the listing is a mismatch) = 0.00
- b28 The American Conflict, vol. II: A History of the G: consensus $57 vs ceiling $45 (×1.26); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.47 | 0.33 | -0.01 | -0.0 | -0.08 | -1.5 | 2.2 |
| haiku55-low | ×1.46 | 0.50 | +0.01 | +0.0 | -0.17 | **-2.1** | 1.9 |
| terra61-low | ×1.33 | 0.34 | -0.08 | -0.7 | -0.04 | -0.7 | 1.3 |
| sonnet55-low | ×1.09 | 0.79 | -0.21 | -0.7 | -0.51 | **-4.0** | 0.1 |
| haiku55-medium | ×1.44 | 0.44 | -0.16 | -1.0 | -0.18 | **-2.5** | 2.1 |
| sol61-low | ×1.32 | 0.20 | +0.12 | **+2.9** | +0.02 | +0.9 | 2.6 |
| terra61-medium | ×1.31 | 0.18 | +0.04 | +1.1 | +0.02 | +1.0 | 3.1 |
| haiku55-high | ×1.40 | 0.40 | -0.05 | -0.3 | -0.07 | -1.2 | 2.9 |
| terra61-high | ×1.30 | 0.26 | +0.19 | **+2.0** | +0.05 | +1.2 | 5.1 |
| haiku55-xhigh | ×1.42 | 0.36 | -0.12 | -0.9 | -0.08 | -1.3 | 5.6 |
| sol62-medium | ×1.14 | 0.19 | +0.02 | +0.5 | +0.03 | +1.8 | 5.8 |
| sol62-high | ×1.15 | 0.22 | +0.14 | **+2.8** | +0.03 | +1.3 | 10.4 |
| astra62-high | ×1.07 | 0.24 | +0.14 | +1.6 | +0.11 | **+2.8** | 7.0 |
| bf1_good | ×0.73 | 0.61 | +nan | +nan | +0.16 | +0.9 | — |
| reference | **×1.73** | 0.54 | +0.03 | +0.2 | +0.01 | +0.2 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b72 ×1.27; b68 ×1.27; b84 ×1.27; b88 ×1.27; b49 ×1.27

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $783)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.69; annotators say $22)
- b50's BookFinder ceiling ($322) looks like a mismatch (P = 0.51; annotators say $47)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $20)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $37)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $44)
- haiku55-low's error drifts with value (slope -0.17, z -2.1)
- sonnet55-low's error drifts with value (slope -0.51, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.18, z -2.5)
- sol61-low errs differently on pre-1950 books (+0.12 log, z +2.9)
- terra61-high errs differently on pre-1950 books (+0.19 log, z +2.0)
- sol62-high errs differently on pre-1950 books (+0.14 log, z +2.8)
- astra62-high's error drifts with value (slope +0.11, z +2.8)
- reference is biased ×1.73

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.34, σ 0.19 | ×1.23, σ 0.16 | ×1.40, σ 0.17 | ×1.32, σ 0.20 |
| terra61-medium | ×1.33, σ 0.16 | ×1.27, σ 0.20 | ×1.34, σ 0.13 | ×1.31, σ 0.18 |
| sol62-medium | ×1.14, σ 0.14 | ×1.12, σ 0.14 | ×1.15, σ 0.22 | ×1.14, σ 0.19 |
| sol62-high | ×1.14, σ 0.17 | ×1.06, σ 0.22 | ×1.22, σ 0.22 | ×1.15, σ 0.22 |
| bookfinder | ×1.09, σ 0.35 (up 0.40 / down 0.29), mismatch 0.03, hit 97% | ×1.45, σ 0.47 (up 0.68 / down 0.21), mismatch 0.15, hit 71% | ×1.34, σ 0.56 (up 0.73 / down 0.37), mismatch 0.06, hit 74% | up 0.64 / down 0.31, mismatch 0.09 |
| value prior (median, spread) | $8, ×2.0 | $10, ×1.9 | $18, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 71% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 4.94 |
| 1 | terra61-medium | 0.048 | 1.35 |
| 2 | sol61-low | 0.063 | 1.07 |
| 3 | sol62-medium | 0.131 | 0.96 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.205
- sol61-low: +0.114
- sol62-medium: +0.105

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 65% | 100% | 51% | 14% | 0.099 | 0.25 | terra61-medium |
| $10–$30 | 33% | 100% | 73% | 85% | 0.205 | 0.71 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 100% | 0.242 | 5.05 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 59% | 39% | 0.137 | 0.51 | |

### no ISBN, 1950+ or undated

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 51% | 74% | 100% | 23% | 0.128 | 0.29 | sol61-low → terra61-medium |
| $10–$30 | 45% | 76% | 100% | 92% | 0.221 | 0.85 | sol61-low → sol62-medium → terra61-medium |
| $30–$100 | 4% | 100% | 100% | 100% | 0.242 | 4.83 | sol61-low → sol62-medium → terra61-medium |
| all | 100% | 76% | 100% | 57% | 0.174 | 0.73 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 24% | 100% | 47% | 0% | 0.078 | 0.31 | terra61-medium |
| $10–$30 | 51% | 100% | 98% | 16% | 0.131 | 1.23 | terra61-medium → sol61-low |
| $30–$100 | 23% | 100% | 100% | 99% | 0.241 | 4.78 | terra61-medium → sol61-low → sol62-medium |
| $100– | 1% | 100% | 100% | 100% | 0.242 | 9.49 | terra61-medium → sol61-low → sol62-medium |
| all | 100% | 100% | 86% | 33% | 0.145 | 1.95 | |

Candidates the menu passed over: sol62-high ($0.260), bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.01 | — | 0.83 | 0.178 | 1% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.01 | +0.00 ± 0.00 | 0.83 | 0.178 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.05 | +0.05 ± 0.03 | 0.88 | 0.177 | 2% | 90 |
| cascade | 1.06 | +0.05 ± 0.03 | 0.88 | 0.176 | 0% | 90 |
| greedy, ≤3 tiers | 1.06 | +0.05 ± 0.03 | 0.88 | 0.176 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.06 | +0.05 ± 0.03 | 0.88 | 0.176 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.09 | +0.08 ± 0.05 | 0.95 | 0.137 | 17% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.10 | +0.09 ± 0.02 | 0.84 | 0.254 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.12 | +0.12 ± 0.07 | 1.00 | 0.124 | 0% | 90 |
| cascade, then BookFinder ceiling | 1.14 | +0.13 ± 0.04 | 0.88 | 0.257 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.14 | +0.13 ± 0.06 | 1.02 | 0.118 | 20% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.14 | +0.14 ± 0.04 | 0.89 | 0.253 | 100% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.16 | +0.15 ± 0.07 | 1.03 | 0.134 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.16 | +0.16 ± 0.07 | 1.03 | 0.139 | 7% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.17 | +0.16 ± 0.05 | 0.96 | 0.207 | 100% | 90 |
| menu: sol61-low + terra61-medium | 1.18 | +0.17 ± 0.08 | 1.07 | 0.103 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 1.20 | +0.19 ± 0.08 | 1.07 | 0.132 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.21 | +0.20 ± 0.08 | 1.07 | 0.137 | 7% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.22 | +0.22 ± 0.06 | 1.04 | 0.186 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.24 | +0.23 ± 0.07 | 1.02 | 0.222 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.25 | +0.25 ± 0.10 | 1.14 | 0.112 | 13% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.27 | +0.27 ± 0.12 | 1.10 | 0.169 | 5% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.28 | +0.27 ± 0.13 | 1.11 | 0.166 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.28 | +0.28 ± 0.08 | 1.06 | 0.220 | 100% | 90 |
| menu: terra61-medium + sol62-high | 1.29 | +0.29 ± 0.10 | 1.19 | 0.101 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.30 | +0.29 ± 0.11 | 1.13 | 0.166 | 5% | 90 |
| menu: sol61-low + sol62-medium | 1.34 | +0.34 ± 0.13 | 1.18 | 0.162 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.35 | +0.35 ± 0.10 | 1.18 | 0.171 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.37 | +0.36 ± 0.12 | 1.11 | 0.258 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.40 | +0.39 ± 0.11 | 1.14 | 0.255 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.47 | +0.47 ± 0.16 | 1.33 | 0.141 | 12% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.48 | +0.48 ± 0.14 | 1.33 | 0.155 | 12% | 90 |
| menu: sol62-medium | 1.50 | +0.49 ± 0.16 | 1.37 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.50 | +0.49 ± 0.16 | 1.37 | 0.131 | 0% | 90 |
| menu: sol62-medium + sol62-high | 1.52 | +0.51 ± 0.15 | 1.37 | 0.144 | 0% | 90 |
| BookFinder first, then sol62-medium | 1.54 | +0.54 ± 0.16 | 1.33 | 0.212 | 100% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.56 | +0.55 ± 0.14 | 1.33 | 0.226 | 100% | 90 |
| menu: bookfinder + terra61-medium | 1.56 | +0.55 ± 0.21 | 1.49 | 0.069 | 25% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.57 | +0.57 ± 0.18 | 1.45 | 0.127 | 13% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.58 | +0.57 ± 0.16 | 1.38 | 0.197 | 100% | 90 |
| menu: terra61-medium | 1.61 | +0.61 ± 0.22 | 1.56 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.61 | +0.61 ± 0.22 | 1.56 | 0.048 | 0% | 90 |
| menu: sol61-low + sol62-high | 1.64 | +0.63 ± 0.19 | 1.52 | 0.116 | 0% | 90 |
| BookFinder first, then terra61-medium | 1.67 | +0.67 ± 0.21 | 1.54 | 0.130 | 100% | 90 |
| menu: bookfinder + sol61-low | 1.71 | +0.70 ± 0.21 | 1.63 | 0.084 | 26% | 90 |
| BookFinder first, then sol61-low | 1.72 | +0.71 ± 0.19 | 1.58 | 0.144 | 100% | 90 |
| menu: sol61-low | 1.80 | +0.79 ± 0.22 | 1.73 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.80 | +0.79 ± 0.22 | 1.73 | 0.063 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.83 | +0.83 ± 0.14 | 1.55 | 0.283 | 27% | 90 |
| menu: sol62-high | 1.86 | +0.85 ± 0.15 | 1.60 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.86 | +0.85 ± 0.15 | 1.60 | 0.260 | 0% | 90 |
| BookFinder first, then sol62-high | 1.93 | +0.93 ± 0.15 | 1.59 | 0.341 | 100% | 90 |
| sol62-medium (raw) | 2.81 | +1.80 ± 0.54 | 2.67 | 0.131 | 0% | 90 |
| sol62-high (raw) | 2.99 | +1.99 ± 0.43 | 2.73 | 0.260 | 0% | 90 |
| fixed routing | 4.15 | +3.14 ± 0.78 | 4.04 | 0.105 | 84% | 90 |
| terra61-medium (raw) | 5.08 | +4.07 ± 0.89 | 5.03 | 0.048 | 0% | 90 |
| bookfinder alone (prior on a miss) | 5.10 | +4.09 ± 0.90 | 5.02 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.10 | +4.09 ± 0.90 | 5.02 | 0.081 | 100% | 90 |
| sol61-low (raw) | 5.76 | +4.76 ± 0.98 | 5.70 | 0.063 | 0% | 90 |
| prior only | 6.95 | +5.94 ± 1.02 | 6.95 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium + sol62-high | 1.66 | — | 1.55 | 0.119 | 0% | 30 |
| menu: sol61-low + terra61-medium | 1.68 | +0.02 ± 0.06 | 1.57 | 0.109 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.72 | +0.06 ± 0.17 | 1.56 | 0.166 | 3% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.72 | +0.06 ± 0.05 | 1.59 | 0.134 | 19% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.73 | +0.06 ± 0.17 | 1.56 | 0.165 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.74 | +0.08 ± 0.08 | 1.62 | 0.124 | 19% | 30 |
| menu: sol61-low + sol62-high | 1.75 | +0.09 ± 0.28 | 1.63 | 0.127 | 0% | 30 |
| menu: sol61-low + sol62-medium | 1.76 | +0.09 ± 0.19 | 1.60 | 0.162 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 1.76 | +0.10 ± 0.19 | 1.60 | 0.165 | 3% | 30 |
| menu: sol61-low | 1.77 | +0.10 ± 0.28 | 1.70 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.77 | +0.10 ± 0.28 | 1.70 | 0.062 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.79 | +0.12 ± 0.04 | 1.58 | 0.203 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.79 | +0.13 ± 0.17 | 1.56 | 0.235 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.80 | +0.14 ± 0.11 | 1.63 | 0.174 | 1% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.81 | +0.14 ± 0.28 | 1.66 | 0.142 | 18% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.81 | +0.14 ± 0.11 | 1.63 | 0.175 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.81 | +0.14 ± 0.21 | 1.61 | 0.202 | 100% | 30 |
| terra61-high (bias-corrected) | 1.81 | +0.15 ± 0.24 | 1.73 | 0.083 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.81 | +0.15 ± 0.08 | 1.62 | 0.192 | 100% | 30 |
| BookFinder first, then sol61-low | 1.82 | +0.16 ± 0.21 | 1.68 | 0.144 | 100% | 30 |
| menu: bookfinder + sol61-low | 1.83 | +0.16 ± 0.28 | 1.73 | 0.092 | 39% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 1.83 | +0.17 ± 0.19 | 1.60 | 0.233 | 100% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.83 | +0.17 ± 0.11 | 1.66 | 0.174 | 1% | 30 |
| cascade | 1.84 | +0.17 ± 0.11 | 1.66 | 0.173 | 0% | 30 |
| greedy, ≤3 tiers | 1.84 | +0.17 ± 0.11 | 1.66 | 0.173 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.84 | +0.17 ± 0.11 | 1.66 | 0.173 | 0% | 30 |
| menu: terra61-medium + sol62-high | 1.84 | +0.18 ± 0.11 | 1.74 | 0.104 | 0% | 30 |
| menu: bookfinder + sol62-high | 1.85 | +0.19 ± 0.15 | 1.59 | 0.262 | 22% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 1.88 | +0.21 ± 0.11 | 1.76 | 0.118 | 19% | 30 |
| menu: sol62-high | 1.89 | +0.22 ± 0.17 | 1.64 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 1.89 | +0.22 ± 0.17 | 1.64 | 0.244 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.90 | +0.23 ± 0.11 | 1.64 | 0.253 | 100% | 30 |
| cascade, then BookFinder ceiling | 1.91 | +0.25 ± 0.11 | 1.66 | 0.255 | 100% | 30 |
| menu: terra61-medium | 1.92 | +0.26 ± 0.15 | 1.87 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 1.92 | +0.26 ± 0.15 | 1.87 | 0.050 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.93 | +0.26 ± 0.11 | 1.67 | 0.253 | 100% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 1.94 | +0.27 ± 0.11 | 1.77 | 0.164 | 100% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.96 | +0.30 ± 0.16 | 1.82 | 0.136 | 0% | 30 |
| menu: bookfinder + terra61-medium | 1.98 | +0.32 ± 0.15 | 1.91 | 0.070 | 28% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.98 | +0.32 ± 0.16 | 1.84 | 0.144 | 10% | 30 |
| BookFinder first, then sol62-high | 2.00 | +0.34 ± 0.18 | 1.68 | 0.326 | 100% | 30 |
| menu: terra61-medium + sol62-medium | 2.01 | +0.35 ± 0.17 | 1.88 | 0.134 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.03 | +0.37 ± 0.17 | 1.89 | 0.142 | 9% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.06 | +0.39 ± 0.16 | 1.84 | 0.215 | 100% | 30 |
| BookFinder first, then terra61-medium | 2.06 | +0.40 ± 0.14 | 1.93 | 0.132 | 100% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.11 | +0.45 ± 0.17 | 1.90 | 0.214 | 100% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.11 | +0.45 ± 0.29 | 1.97 | 0.148 | 18% | 30 |
| menu: sol62-medium + sol62-high | 2.12 | +0.46 ± 0.30 | 1.99 | 0.135 | 0% | 30 |
| menu: sol62-medium | 2.13 | +0.47 ± 0.38 | 2.00 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.13 | +0.47 ± 0.38 | 2.00 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 2.13 | +0.47 ± 0.37 | 1.99 | 0.140 | 17% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.18 | +0.52 ± 0.29 | 1.97 | 0.217 | 100% | 30 |
| BookFinder first, then sol62-medium | 2.21 | +0.54 ± 0.37 | 2.00 | 0.209 | 100% | 30 |
| astra62-high (bias-corrected) | 2.35 | +0.69 ± 0.32 | 1.93 | 0.425 | 0% | 30 |
| terra61-low (bias-corrected) | 2.69 | +1.03 ± 0.43 | 2.67 | 0.022 | 0% | 30 |
| luna6-low (bias-corrected) | 2.74 | +1.08 ± 0.54 | 2.72 | 0.023 | 0% | 30 |
| sol62-high (raw) | 2.97 | +1.30 ± 0.83 | 2.72 | 0.244 | 0% | 30 |
| fixed routing | 3.28 | +1.62 ± 0.80 | 3.18 | 0.101 | 79% | 30 |
| sol62-medium (raw) | 3.32 | +1.66 ± 1.38 | 3.20 | 0.127 | 0% | 30 |
| haiku55-high (bias-corrected) | 3.37 | +1.70 ± 0.70 | 3.34 | 0.029 | 0% | 30 |
| haiku55-medium (bias-corrected) | 3.56 | +1.90 ± 0.91 | 3.54 | 0.023 | 0% | 30 |
| astra62-high (raw) | 3.57 | +1.90 ± 1.42 | 3.14 | 0.425 | 0% | 30 |
| haiku55-xhigh (bias-corrected) | 3.60 | +1.94 ± 0.89 | 3.54 | 0.068 | 0% | 30 |
| haiku55-low (bias-corrected) | 3.94 | +2.27 ± 1.06 | 3.92 | 0.020 | 0% | 30 |
| bookfinder alone (prior on a miss) | 4.19 | +2.52 ± 1.30 | 4.10 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.19 | +2.52 ± 1.30 | 4.10 | 0.082 | 100% | 30 |
| terra61-high (raw) | 5.34 | +3.68 ± 1.69 | 5.26 | 0.083 | 0% | 30 |
| sonnet55-low (bias-corrected) | 5.77 | +4.10 ± 1.26 | 5.75 | 0.018 | 0% | 30 |
| prior only | 5.92 | +4.25 ± 1.42 | 5.92 | 0.000 | 0% | 30 |
| sol61-low (raw) | 6.74 | +5.07 ± 1.82 | 6.68 | 0.062 | 0% | 30 |
| terra61-medium (raw) | 6.77 | +5.11 ± 2.00 | 6.72 | 0.050 | 0% | 30 |
| luna6-low (raw) | 7.74 | +6.07 ± 2.23 | 7.71 | 0.023 | 0% | 30 |
| terra61-low (raw) | 7.87 | +6.21 ± 2.41 | 7.85 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 9.18 | +7.51 ± 2.63 | 9.11 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 9.75 | +8.08 ± 3.43 | 9.72 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 10.31 | +8.65 ± 3.07 | 10.29 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 10.59 | +8.93 ± 2.77 | 10.57 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.27 | +9.61 ± 3.18 | 11.25 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol62-medium | 1.68 | — | 1.54 | 0.141 | 12% | 90 |
| menu: sol62-medium | 1.71 | +0.02 ± 0.02 | 1.58 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.71 | +0.02 ± 0.02 | 1.58 | 0.131 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.73 | +0.05 ± 0.21 | 1.62 | 0.112 | 13% | 90 |
| menu: terra61-medium + sol62-high | 1.76 | +0.07 ± 0.21 | 1.65 | 0.101 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.76 | +0.07 ± 0.21 | 1.62 | 0.139 | 7% | 90 |
| BookFinder first, then sol62-medium | 1.76 | +0.07 ± 0.01 | 1.55 | 0.212 | 100% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.76 | +0.08 ± 0.21 | 1.63 | 0.134 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 1.76 | +0.08 ± 0.21 | 1.63 | 0.132 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.77 | +0.09 ± 0.21 | 1.63 | 0.137 | 7% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.80 | +0.12 ± 0.20 | 1.63 | 0.166 | 5% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.82 | +0.14 ± 0.22 | 1.60 | 0.222 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.84 | +0.15 ± 0.22 | 1.62 | 0.220 | 100% | 90 |
| menu: sol61-low + sol62-medium | 1.84 | +0.15 ± 0.21 | 1.68 | 0.162 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.84 | +0.15 ± 0.21 | 1.67 | 0.171 | 100% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.84 | +0.15 ± 0.25 | 1.67 | 0.166 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.84 | +0.16 ± 0.24 | 1.67 | 0.169 | 5% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.86 | +0.17 ± 0.13 | 1.72 | 0.137 | 17% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.87 | +0.18 ± 0.14 | 1.74 | 0.124 | 0% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.88 | +0.19 ± 0.21 | 1.72 | 0.155 | 12% | 90 |
| menu: bookfinder + sol62-high | 1.88 | +0.20 ± 0.18 | 1.60 | 0.283 | 27% | 90 |
| menu: sol62-high | 1.89 | +0.20 ± 0.18 | 1.63 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.89 | +0.20 ± 0.18 | 1.63 | 0.260 | 0% | 90 |
| menu: sol62-medium + sol62-high | 1.90 | +0.21 ± 0.20 | 1.75 | 0.144 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.90 | +0.21 ± 0.20 | 1.64 | 0.255 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.93 | +0.24 ± 0.17 | 1.81 | 0.118 | 20% | 90 |
| menu: sol61-low + terra61-medium | 1.93 | +0.24 ± 0.18 | 1.83 | 0.103 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.93 | +0.25 ± 0.24 | 1.68 | 0.258 | 100% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.95 | +0.27 ± 0.20 | 1.72 | 0.226 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.96 | +0.28 ± 0.27 | 1.84 | 0.127 | 13% | 90 |
| cascade | 1.97 | +0.28 ± 0.17 | 1.79 | 0.176 | 0% | 90 |
| greedy, ≤3 tiers | 1.97 | +0.28 ± 0.17 | 1.79 | 0.176 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.97 | +0.28 ± 0.17 | 1.79 | 0.176 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.97 | +0.29 ± 0.17 | 1.79 | 0.177 | 2% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.98 | +0.29 ± 0.16 | 1.80 | 0.178 | 1% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.98 | +0.30 ± 0.16 | 1.81 | 0.178 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.98 | +0.30 ± 0.25 | 1.79 | 0.197 | 100% | 90 |
| BookFinder first, then sol62-high | 2.00 | +0.31 ± 0.18 | 1.65 | 0.341 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.00 | +0.31 ± 0.13 | 1.79 | 0.207 | 100% | 90 |
| menu: sol61-low + sol62-high | 2.01 | +0.33 ± 0.28 | 1.90 | 0.116 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 2.07 | +0.39 ± 0.17 | 1.89 | 0.186 | 100% | 90 |
| cascade, then BookFinder ceiling | 2.10 | +0.41 ± 0.17 | 1.84 | 0.257 | 100% | 90 |
| menu: bookfinder + sol61-low | 2.10 | +0.42 ± 0.27 | 2.02 | 0.084 | 26% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.10 | +0.42 ± 0.17 | 1.85 | 0.253 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.10 | +0.42 ± 0.16 | 1.85 | 0.254 | 100% | 90 |
| BookFinder first, then sol61-low | 2.12 | +0.44 ± 0.25 | 1.98 | 0.144 | 100% | 90 |
| menu: bookfinder + terra61-medium | 2.14 | +0.45 ± 0.32 | 2.07 | 0.069 | 25% | 90 |
| menu: terra61-medium | 2.15 | +0.47 ± 0.32 | 2.10 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 2.15 | +0.47 ± 0.32 | 2.10 | 0.048 | 0% | 90 |
| menu: sol61-low | 2.16 | +0.48 ± 0.28 | 2.10 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.16 | +0.48 ± 0.28 | 2.10 | 0.063 | 0% | 90 |
| BookFinder first, then terra61-medium | 2.25 | +0.56 ± 0.31 | 2.12 | 0.130 | 100% | 90 |
| sol62-high (raw) | 3.00 | +1.32 ± 0.32 | 2.75 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 3.08 | +1.40 ± 0.50 | 2.95 | 0.131 | 0% | 90 |
| fixed routing | 4.35 | +2.66 ± 0.73 | 4.24 | 0.105 | 84% | 90 |
| bookfinder alone (prior on a miss) | 5.14 | +3.45 ± 0.76 | 5.06 | 0.081 | 100% | 90 |
| menu: bookfinder | 5.14 | +3.45 ± 0.76 | 5.06 | 0.081 | 100% | 90 |
| terra61-medium (raw) | 5.25 | +3.57 ± 0.89 | 5.20 | 0.048 | 0% | 90 |
| sol61-low (raw) | 5.89 | +4.21 ± 0.97 | 5.83 | 0.063 | 0% | 90 |
| prior only | 6.95 | +5.26 ± 0.89 | 6.95 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 46 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 13.7¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | +0.08 ± 0.05 | +0.06 ± 0.05 | +0.17 ± 0.13 | 1.6 | 13.7 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.05 ± 0.03 | +0.17 ± 0.11 | +0.28 ± 0.17 | 1.7 | 17.6 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.05 ± 0.03 | +0.17 ± 0.11 | +0.29 ± 0.17 | 1.7 | 17.7 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.12 ± 0.07 | best | +0.18 ± 0.14 | 1.8 | 12.4 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | best | +0.14 ± 0.11 | +0.29 ± 0.16 | 1.9 | 17.8 | no |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | +0.00 ± 0.00 | +0.14 ± 0.11 | +0.30 ± 0.16 | 1.9 | 17.8 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.13 ± 0.06 | +0.08 ± 0.08 | +0.24 ± 0.17 | 2.1 | 11.8 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.27 ± 0.13 | +0.06 ± 0.17 | +0.15 ± 0.25 | 2.1 | 16.6 | no |
| menu: terra61-medium + sol62-medium + sol62-high | +0.15 ± 0.07 | +0.30 ± 0.16 | +0.08 ± 0.21 | 2.2 | 13.4 | no |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | +0.16 ± 0.07 | +0.32 ± 0.16 | +0.07 ± 0.21 | 2.2 | 13.9 | no |
| menu: sol61-low + terra61-medium | +0.17 ± 0.08 | +0.02 ± 0.06 | +0.24 ± 0.18 | 2.2 | 10.3 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.27 ± 0.12 | +0.06 ± 0.17 | +0.16 ± 0.24 | 2.3 | 16.9 | no |
| menu: terra61-medium + sol62-medium | +0.19 ± 0.08 | +0.35 ± 0.17 | +0.08 ± 0.21 | 2.4 | 13.2 | no |
| menu: bookfinder + terra61-medium + sol62-medium | +0.20 ± 0.08 | +0.37 ± 0.17 | +0.09 ± 0.21 | 2.4 | 13.7 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.25 ± 0.10 | +0.21 ± 0.11 | +0.05 ± 0.21 | 2.5 | 11.2 | no |
| menu: sol61-low + sol62-medium | +0.34 ± 0.13 | +0.09 ± 0.19 | +0.15 ± 0.21 | 2.6 | 16.2 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.29 ± 0.11 | +0.10 ± 0.19 | +0.12 ± 0.20 | 2.6 | 16.6 | no |
| menu: bookfinder + terra61-medium | +0.55 ± 0.21 | +0.32 ± 0.15 | +0.45 ± 0.32 | 2.6 | 6.9 | no |
| menu: terra61-medium | +0.61 ± 0.22 | +0.26 ± 0.15 | +0.47 ± 0.32 | 2.8 | 4.8 | no |
| menu: terra61-medium + sol62-high | +0.29 ± 0.10 | +0.18 ± 0.11 | +0.07 ± 0.21 | 2.9 | 10.1 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $3.81 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.70 | 0.080 |
| b02 | ISBN | $6.07 | $5.16 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.02 | 0.080 |
| b03 | modern | $8.49 | $5.99 | sol61-low → terra61-medium | $2.00 | 0.33 | 0.080 |
| b04 | ISBN | $17 | $20 | terra61-medium → sol62-medium → sol61-low | $10 | 0.58 | 0.080 |
| b05 | modern | $11 | $5.77 | sol61-low → terra61-medium | $2.00 | 0.31 | 0.080 |
| b06 | ISBN | $23 | $23 | terra61-medium → sol62-medium → sol61-low | $11 | 0.63 | 0.065 |
| b07 | modern | $25 | $18 | sol61-low → sol62-medium → terra61-medium | $8.00 | 0.54 | 0.065 |
| b08 | pre-1950 | $60 | $49 | terra61-medium → sol61-low → sol62-medium | $50 | 2.99 | 0.505 |
| b09 | pre-1950 | $190 | $109 | terra61-medium → sol61-low → sol62-medium | $109 | 6.53 | 0.495 |
| b10 | pre-1950 | $600 | $171 | terra61-medium → sol61-low → sol62-medium | $147 | 39.58 | 0.485 |
| b11 | ISBN | $13 | $10 | terra61-medium → sol61-low | $5.00 | 0.37 | 0.048 |
| b12 | ISBN | $25 | $21 | terra61-medium → sol62-medium → sol61-low | $10 | 0.68 | 0.048 |
| b13 | modern | $25 | $13 | sol61-low → terra61-medium → sol62-medium | $6.00 | 0.33 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol62-medium | $6.00 | 0.39 | 0.048 |
| b15 | ISBN | $50 | $9.78 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.55 | 0.048 |
| b16 | modern | $70 | $45 | terra61-medium → sol61-low → sol62-medium | $51 | 8.83 | 0.077 |
| b17 | modern | $82 | $32 | sol61-low → sol62-medium → terra61-medium | $30 | 6.34 | 0.077 |
| b18 | ISBN | $100 | $105 | terra61-medium → sol61-low → sol62-medium | $104 | 6.44 | 0.077 |
| b19 | modern | $119 | $33 | sol61-low → sol62-medium → terra61-medium | $31 | 4.77 | 0.077 |
| b20 | modern | $447 | $96 | sol61-low → sol62-medium → terra61-medium | $89 | 7.53 | 0.077 |
| b21 | pre-1950 | $9.38 | $9.30 | terra61-medium | $4.00 | 0.16 | 0.157 |
| b22 | pre-1950 | $20 | $15 | terra61-medium → sol61-low | $7.00 | 0.36 | 0.125 |
| b23 | pre-1950 | $23 | $16 | terra61-medium → sol61-low | $7.00 | 0.43 | 0.110 |
| b24 | pre-1950 | $25 | $11 | terra61-medium → sol61-low | $5.00 | 0.26 | 0.138 |
| b25 | pre-1950 | $35 | $23 | terra61-medium → sol61-low | $11 | 0.64 | 0.238 |
| b26 | pre-1950 | $80 | $51 | terra61-medium → sol61-low → sol62-medium | $53 | 3.48 | 0.396 |
| b27 | pre-1950 | $100 | $30 | terra61-medium → sol61-low → sol62-medium | $30 | 8.88 | 0.155 |
| b28 | pre-1950 | $112 | $56 | terra61-medium → sol61-low → sol62-medium | $52 | 4.41 | 0.440 |
| b29 | pre-1950 | $300 | $33 | terra61-medium → sol61-low → sol62-medium | $32 | 3.62 | 0.505 |
| b30 | pre-1950 | $530 | $783 | terra61-medium → sol61-low → sol62-medium | $824 | 57.74 | 0.694 |
| b31 | ISBN | $4.89 | $3.63 | terra61-medium | $1.00 | 0.09 | 0.052 |
| b32 | ISBN | $2.51 | $4.17 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.33 | 0.052 |
| b33 | modern | $8.78 | $10 | sol61-low → terra61-medium → sol62-medium | $5.00 | 0.40 | 0.052 |
| b34 | ISBN | $8.42 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.28 | 0.052 |
| b35 | modern | $7.00 | $6.46 | sol61-low → terra61-medium → sol62-medium | $3.00 | 0.29 | 0.052 |
| b36 | ISBN | $7.97 | $4.66 | terra61-medium | $2.00 | 0.06 | 0.109 |
| b37 | ISBN | $11 | $15 | terra61-medium → sol62-medium | $7.00 | 0.46 | 0.109 |
| b38 | modern | $10 | $5.16 | sol61-low → terra61-medium → sol62-medium | $2.00 | 0.02 | 0.239 |
| b39 | modern | $11 | $18 | sol61-low → sol62-medium → terra61-medium | $9.00 | 0.72 | 0.109 |
| b40 | modern | $12 | $13 | sol61-low → sol62-medium → terra61-medium | $6.00 | 0.41 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.38 | 0.101 |
| b42 | modern | $15 | $6.07 | sol61-low | $3.00 | 0.45 | 0.101 |
| b43 | modern | $40 | $21 | sol61-low → sol62-medium → terra61-medium | $10 | 0.71 | 0.101 |
| b44 | modern | $36 | $30 | sol61-low → sol62-medium → terra61-medium | $14 | 6.43 | 0.101 |
| b45 | ISBN | $25 | $13 | terra61-medium → sol62-medium | $6.00 | 0.42 | 0.101 |
| b46 | modern | $24 | $19 | sol61-low → sol62-medium → terra61-medium | $9.00 | 0.64 | 0.058 |
| b47 | ISBN | $45 | $27 | terra61-medium → sol62-medium → sol61-low | $13 | 2.86 | 0.058 |
| b48 | modern | $52 | $8.41 | sol61-low → terra61-medium → sol62-medium | $4.00 | 0.30 | 0.058 |
| b49 | modern | $52 | $22 | sol61-low → sol62-medium → terra61-medium | $10 | 0.82 | 0.058 |
| b50 | modern | $95 | $48 | terra61-medium → sol61-low → sol62-medium | $52 | 3.63 | 0.058 |
| b51 | modern | $89 | $29 | sol61-low → sol62-medium → terra61-medium | $14 | 6.81 | 0.074 |
| b52 | modern | $85 | $40 | sol61-low → sol62-medium → terra61-medium | $38 | 2.84 | 0.074 |
| b53 | ISBN | $51 | $35 | terra61-medium → sol62-medium → sol61-low | $36 | 3.35 | 0.074 |
| b54 | modern | $60 | $20 | sol61-low → sol62-medium | $9.00 | 0.69 | 0.074 |
| b55 | modern | $89 | $91 | sol61-low → sol62-medium → terra61-medium | $91 | 6.22 | 0.074 |
| b56 | modern | $96 | $29 | sol61-low → sol62-medium → terra61-medium | $13 | 5.78 | 0.118 |
| b57 | modern | $50 | $26 | sol61-low → sol62-medium → terra61-medium | $13 | 1.55 | 0.227 |
| b58 | modern | $59 | $51 | sol61-low → terra61-medium → sol62-medium | $49 | 3.66 | 0.118 |
| b59 | modern | $150 | $62 | sol61-low → terra61-medium → sol62-medium | $63 | 4.43 | 0.559 |
| b60 | ISBN | $150 | $90 | terra61-medium → sol62-medium → sol61-low | $94 | 8.05 | 0.118 |
| b61 | modern | $110 | $18 | sol61-low → sol62-medium → terra61-medium | $8.00 | 0.78 | 0.049 |
| b62 | ISBN | $168 | $118 | terra61-medium → sol62-medium → sol61-low | $112 | 8.17 | 0.049 |
| b63 | modern | $110 | $37 | terra61-medium → sol61-low → sol62-medium | $33 | 3.69 | 0.049 |
| b64 | modern | $168 | $93 | sol61-low → sol62-medium → terra61-medium | $88 | 6.73 | 0.049 |
| b65 | modern | $250 | $44 | sol61-low → terra61-medium → sol62-medium | $41 | 3.40 | 0.049 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $5.00 | 0.42 | 0.138 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.81 | 0.110 |
| b68 | pre-1950 | $40 | $20 | terra61-medium → sol61-low | $9.00 | 0.75 | 0.136 |
| b69 | pre-1950 | $20 | $7.52 | terra61-medium → sol61-low | $3.00 | 0.27 | 0.197 |
| b70 | pre-1950 | $50 | $31 | terra61-medium → sol61-low → sol62-medium | $14 | 18.78 | 0.543 |
| b71 | pre-1950 | $90 | $46 | terra61-medium → sol62-medium → sol61-low | $46 | 3.39 | 0.354 |
| b72 | pre-1950 | $50 | $39 | terra61-medium → sol61-low → sol62-medium | $39 | 2.92 | 0.435 |
| b73 | pre-1950 | $55 | $51 | terra61-medium → sol61-low → sol62-medium | $54 | 4.44 | 0.561 |
| b74 | pre-1950 | $50 | $38 | terra61-medium → sol62-medium → sol61-low | $38 | 2.78 | 0.464 |
| b75 | pre-1950 | $82 | $15 | terra61-medium → sol61-low | $7.00 | 0.52 | 0.171 |
| b76 | pre-1950 | $50 | $35 | terra61-medium → sol61-low → sol62-medium | $33 | 3.58 | 0.349 |
| b77 | pre-1950 | $70 | $110 | terra61-medium → sol61-low → sol62-medium | $116 | 7.29 | 0.418 |
| b78 | pre-1950 | $100 | $55 | terra61-medium → sol61-low → sol62-medium | $55 | 3.91 | 0.574 |
| b79 | pre-1950 | $126 | $65 | terra61-medium → sol62-medium → sol61-low | $64 | 5.05 | 0.378 |
| b80 | pre-1950 | $180 | $109 | terra61-medium → sol62-medium → sol61-low | $116 | 9.24 | 0.351 |
| b81 | pre-1950 | $200 | $163 | terra61-medium → sol62-medium → sol61-low | $169 | 12.40 | 0.486 |
| b82 | pre-1950 | $160 | $104 | terra61-medium → sol62-medium → sol61-low | $105 | 7.68 | 0.306 |
| b83 | pre-1950 | $190 | $135 | terra61-medium → sol62-medium → sol61-low | $138 | 10.14 | 0.618 |
| b84 | pre-1950 | $200 | $88 | terra61-medium → sol62-medium → sol61-low | $88 | 6.58 | 0.435 |
| b85 | pre-1950 | $125 | $61 | terra61-medium → sol62-medium → sol61-low | $64 | 4.68 | 0.357 |
| b86 | pre-1950 | $100 | $44 | terra61-medium → sol61-low → sol62-medium | $44 | 3.26 | 0.422 |
| b87 | pre-1950 | $200 | $43 | terra61-medium → sol62-medium → sol61-low | $43 | 3.16 | 0.469 |
| b88 | pre-1950 | $250 | $146 | terra61-medium → sol62-medium → sol61-low | $149 | 10.81 | 0.631 |
| b89 | pre-1950 | $325 | $212 | terra61-medium → sol61-low → sol62-medium | $218 | 15.81 | 0.317 |
| b90 | pre-1950 | $1,000 | $398 | terra61-medium → sol62-medium → sol61-low | $378 | 37.57 | 0.551 |
