# Cascade policy from 90 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.68, listings below value spread 0.28, mismatch share 0.08). Within-family error correlation ρ = 0.46. Mean LLM bias ×1.35. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 2 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $3.77 | $3.49–$4.11 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.70 | $5.22–$6.15 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.15 | $5.63–$6.71 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $21 | $19–$22 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $5.92 | $5.42–$6.46 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $22 | $21–$24 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $16–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $46 | $42–$51 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $105 | $95–$115 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $151 | $137–$167 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $11 | $10–$12 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $20 | $19–$22 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $13 | $12–$14 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $9.91 | $9.19–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $39 | $36–$43 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $33 | $30–$36 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $101 | $94–$110 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $32 | $29–$35 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $96 | $89–$104 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $8.52 | $7.71–$9.30 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $14 | $12–$15 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $13 | $12–$14 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $11 | $9.78–$12 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $20 | $18–$22 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $46 | $41–$50 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $26 | $24–$29 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $43 | $39–$47 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $30 | $27–$33 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $726 | $657–$803 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.77 | $3.41–$4.17 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.55 | $4.11–$5.03 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.19 | $8.31–$10 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.77 | $5.22–$6.38 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.38 | $5.70–$7.15 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.84 | $4.38–$5.35 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $14–$17 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.22 | $4.66–$5.85 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $18 | $16–$20 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $11–$14 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $10–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.38 | $5.70–$7.15 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$23 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $28 | $25–$31 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $13 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$21 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $26 | $24–$29 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $8.85 | $7.90–$9.78 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $22 | $20–$24 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $52 | $46–$58 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $28 | $25–$32 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $39 | $35–$43 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $34 | $31–$38 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $20 | $18–$22 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $90 | $81–$100 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $28 | $25–$32 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $28 | $25–$32 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $45 | $40–$49 |
| b59 | Night Walk | modern | $150 | — | $63 | $56–$70 |
| b60 | Moonlight | ISBN | $150 | $49 | $94 | $85–$104 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $18 | $16–$20 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $121 | $110–$133 |
| b63 | the Double Helix | modern | $110 | $9.91 | $32 | $29–$36 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $90 | $81–$101 |
| b65 | a President's Odyssey | modern | $250 | $11 | $43 | $38–$48 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $10 | $9.30–$12 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $10 | $9.30–$12 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $18 | $16–$20 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $6.71 | $5.99–$7.52 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $28 | $25–$32 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $41 | $38–$46 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $35 | $31–$39 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $46 | $41–$51 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $34 | $30–$38 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $14 | $12–$15 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $31 | $28–$35 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $106 | $95–$119 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $49 | $44–$55 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $58 | $52–$65 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $99 | $88–$109 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $149 | $133–$165 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $95 | $85–$105 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $124 | $110–$138 |
| b84 | Katooticut | pre-1950 | $200 | — | $80 | $71–$89 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $55 | $50–$62 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $39 | $35–$44 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $38 | $34–$43 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $127 | $113–$142 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $192 | $171–$215 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $360 | $321–$403 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×1.19 | 23/78 |
| Good+ without shipping (v2) | 78 | ×0.89 | 46/78 |
| Good+ without shipping (round 1) | 7 | ×0.87 | 4/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×1.07 | 31/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.19; tightest b60 ×0.52, b87 ×0.58, b15 ×0.63, b78 ×0.68.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 11 of 78.
- b30 My Travels in Europe and America, 1893: consensus $726 vs ceiling $28 (×25.99); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $20 vs ceiling $3.98 (×4.97); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $43 vs ceiling $11 (×3.71); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $32 vs ceiling $9.91 (×3.25); P(the listing is a mismatch) = 1.00
- b60 Moonlight: consensus $99 vs ceiling $49 (×2.01); P(the listing is a mismatch) = 0.04
- b87 the Gospel of the Red Man: an indian bible: consensus $39 vs ceiling $22 (×1.80); P(the listing is a mismatch) = 0.05
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $10 vs ceiling $6.22 (×1.63); P(the listing is a mismatch) = 0.01
- b78 the Celtic Temperament: and other essays: consensus $50 vs ceiling $33 (×1.50); P(the listing is a mismatch) = 0.02
- b73 Helena's Household: tale of Rome in the first cent: consensus $47 vs ceiling $33 (×1.43); P(the listing is a mismatch) = 0.02
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $57 vs ceiling $41 (×1.39); P(the listing is a mismatch) = 0.02
- b53 the NASA Atlas of the Solar System: consensus $35 vs ceiling $27 (×1.27); P(the listing is a mismatch) = 0.00

Learned share of mismatched ceilings: 0.08. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | **×1.54** | 0.32 | +0.11 | +0.9 | -0.05 | -1.0 | 2.2 |
| haiku55-low | **×1.53** | 0.49 | +0.12 | +0.7 | -0.14 | -1.8 | 1.9 |
| terra61-low | ×1.40 | 0.32 | +0.03 | +0.3 | -0.01 | -0.2 | 1.3 |
| sonnet55-low | ×1.15 | 0.77 | -0.10 | -0.4 | -0.49 | **-3.9** | 0.1 |
| haiku55-medium | **×1.51** | 0.41 | -0.04 | -0.3 | -0.15 | **-2.2** | 2.1 |
| sol61-low | ×1.38 | 0.21 | +0.23 | **+5.0** | +0.04 | +2.0 | 2.6 |
| terra61-medium | ×1.38 | 0.19 | +0.15 | **+3.6** | +0.04 | **+2.2** | 3.1 |
| haiku55-high | ×1.47 | 0.38 | +0.07 | +0.5 | -0.05 | -0.7 | 2.9 |
| terra61-high | ×1.36 | 0.27 | +0.31 | **+3.1** | +0.08 | +1.8 | 5.1 |
| haiku55-xhigh | ×1.48 | 0.35 | -0.00 | -0.0 | -0.05 | -0.8 | 5.6 |
| sol62-medium | ×1.19 | 0.19 | +0.13 | **+3.1** | +0.06 | **+3.1** | 5.8 |
| sol62-high | ×1.20 | 0.22 | +0.24 | **+5.1** | +0.06 | **+2.5** | 10.4 |
| astra62-high | ×1.12 | 0.25 | +0.25 | **+2.7** | +0.14 | **+3.3** | 7.0 |
| bf1_good | ×0.72 | 0.62 | +nan | +nan | +0.18 | +1.0 | — |
| reference | **×1.82** | 0.55 | +0.13 | +1.1 | +0.03 | +0.6 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b69 ×1.25; b38 ×1.25; b44 ×1.25; b49 ×1.25; b54 ×1.25

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $726)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.60; annotators say $22)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $20)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $32)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $43)
- luna6-low is biased ×1.54
- haiku55-low is biased ×1.53
- sonnet55-low's error drifts with value (slope -0.49, z -3.9)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium is biased ×1.51
- haiku55-medium's error drifts with value (slope -0.15, z -2.2)
- sol61-low errs differently on pre-1950 books (+0.23 log, z +5.0)
- terra61-medium errs differently on pre-1950 books (+0.15 log, z +3.6)
- terra61-medium's error drifts with value (slope +0.04, z +2.2)
- terra61-high errs differently on pre-1950 books (+0.31 log, z +3.1)
- sol62-medium errs differently on pre-1950 books (+0.13 log, z +3.1)
- sol62-medium's error drifts with value (slope +0.06, z +3.1)
- sol62-high errs differently on pre-1950 books (+0.24 log, z +5.1)
- sol62-high's error drifts with value (slope +0.06, z +2.5)
- astra62-high errs differently on pre-1950 books (+0.25 log, z +2.7)
- astra62-high's error drifts with value (slope +0.14, z +3.3)
- reference is biased ×1.82

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 2 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.33, σ 0.18 | ×1.23, σ 0.17 | ×1.57, σ 0.16 | ×1.38, σ 0.21 |
| terra61-medium | ×1.32, σ 0.16 | ×1.29, σ 0.18 | ×1.49, σ 0.14 | ×1.38, σ 0.19 |
| sol62-medium | ×1.12, σ 0.13 | ×1.14, σ 0.14 | ×1.28, σ 0.21 | ×1.19, σ 0.19 |
| sol62-high | ×1.13, σ 0.13 | ×1.07, σ 0.17 | ×1.37, σ 0.20 | ×1.20, σ 0.22 |
| bookfinder | ×1.01, σ 0.29 (up 0.29 / down 0.28), mismatch 0.03, hit 97% | ×1.56, σ 0.46 (up 0.70 / down 0.14), mismatch 0.14, hit 73% | ×1.48, σ 0.59 (up 0.81 / down 0.32), mismatch 0.06, hit 74% | up 0.68 / down 0.28, mismatch 0.08 |
| value prior (median, spread) | $8, ×1.9 | $10, ×1.8 | $16, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 73% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 4.54 |
| 1 | terra61-medium | 0.048 | 1.27 |
| 2 | sol61-low | 0.063 | 1.00 |
| 3 | sol62-medium | 0.131 | 0.90 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.153
- sol61-low: +0.112
- sol62-medium: +0.099

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 64% | 100% | 60% | 22% | 0.115 | 0.25 | terra61-medium → sol61-low |
| $10–$30 | 34% | 100% | 63% | 95% | 0.212 | 0.70 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 2% | 100% | 99% | 100% | 0.242 | 5.09 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 62% | 49% | 0.151 | 0.51 | |

### no ISBN, 1950+ or undated

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 52% | 80% | 100% | 21% | 0.129 | 0.28 | sol61-low → terra61-medium |
| $10–$30 | 45% | 93% | 100% | 77% | 0.209 | 0.79 | sol61-low → sol62-medium → terra61-medium |
| $30–$100 | 3% | 100% | 100% | 100% | 0.242 | 5.17 | sol61-low → sol62-medium → terra61-medium |
| all | 100% | 86% | 100% | 49% | 0.169 | 0.68 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 28% | 100% | 60% | 2% | 0.089 | 0.27 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 15% | 0.130 | 1.15 | terra61-medium → sol61-low |
| $30–$100 | 20% | 100% | 100% | 99% | 0.241 | 4.61 | terra61-medium → sol62-medium → sol61-low |
| $100– | 1% | 100% | 100% | 100% | 0.242 | 8.83 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 88% | 28% | 0.141 | 1.65 | |

Candidates the menu passed over: sol62-high ($0.260), bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.02 | — | 0.84 | 0.178 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.02 | +0.00 ± 0.00 | 0.84 | 0.183 | 5% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.04 | +0.03 ± 0.02 | 0.86 | 0.180 | 6% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.05 | +0.03 ± 0.04 | 0.79 | 0.259 | 100% | 90 |
| cascade | 1.06 | +0.05 ± 0.03 | 0.89 | 0.175 | 0% | 90 |
| greedy, ≤3 tiers | 1.06 | +0.05 ± 0.03 | 0.89 | 0.175 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.06 | +0.05 ± 0.03 | 0.89 | 0.175 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.07 | +0.05 ± 0.04 | 0.81 | 0.254 | 100% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.07 | +0.05 ± 0.06 | 0.93 | 0.142 | 9% | 90 |
| cascade, then BookFinder ceiling | 1.08 | +0.06 ± 0.04 | 0.82 | 0.256 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.08 | +0.06 ± 0.07 | 0.95 | 0.134 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.12 | +0.10 ± 0.06 | 0.90 | 0.215 | 100% | 90 |
| menu: sol61-low + terra61-medium | 1.14 | +0.12 ± 0.08 | 1.04 | 0.105 | 0% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.16 | +0.14 ± 0.08 | 1.00 | 0.161 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.17 | +0.15 ± 0.08 | 1.05 | 0.118 | 14% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.19 | +0.17 ± 0.09 | 1.02 | 0.165 | 10% | 90 |
| menu: terra61-medium + sol62-medium | 1.20 | +0.18 ± 0.09 | 1.05 | 0.149 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.20 | +0.19 ± 0.08 | 1.02 | 0.189 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.21 | +0.19 ± 0.10 | 1.02 | 0.191 | 8% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.21 | +0.20 ± 0.11 | 1.03 | 0.185 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.22 | +0.20 ± 0.08 | 0.98 | 0.236 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.23 | +0.21 ± 0.10 | 1.07 | 0.155 | 10% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.23 | +0.21 ± 0.10 | 1.05 | 0.179 | 7% | 90 |
| menu: sol61-low + sol62-medium | 1.23 | +0.22 ± 0.11 | 1.06 | 0.173 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.24 | +0.22 ± 0.11 | 0.99 | 0.250 | 100% | 90 |
| menu: terra61-medium + sol62-high | 1.24 | +0.22 ± 0.11 | 1.11 | 0.132 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.26 | +0.24 ± 0.09 | 1.03 | 0.227 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.26 | +0.24 ± 0.11 | 1.02 | 0.241 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.26 | +0.24 ± 0.10 | 1.12 | 0.139 | 14% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.32 | +0.30 ± 0.09 | 1.09 | 0.229 | 100% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.33 | +0.31 ± 0.09 | 1.17 | 0.159 | 12% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.34 | +0.32 ± 0.10 | 1.14 | 0.193 | 100% | 90 |
| menu: sol62-medium + sol62-high | 1.36 | +0.34 ± 0.09 | 1.21 | 0.152 | 0% | 90 |
| BookFinder first, then sol62-medium | 1.42 | +0.40 ± 0.14 | 1.20 | 0.212 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.43 | +0.41 ± 0.14 | 1.28 | 0.143 | 13% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.43 | +0.41 ± 0.15 | 1.28 | 0.152 | 20% | 90 |
| menu: sol62-medium | 1.44 | +0.42 ± 0.14 | 1.31 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.44 | +0.42 ± 0.14 | 1.31 | 0.131 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.45 | +0.43 ± 0.14 | 1.23 | 0.212 | 100% | 90 |
| menu: sol61-low + sol62-high | 1.46 | +0.45 ± 0.16 | 1.32 | 0.143 | 0% | 90 |
| menu: bookfinder + sol62-high | 1.51 | +0.49 ± 0.11 | 1.25 | 0.268 | 11% | 90 |
| menu: sol62-high | 1.56 | +0.54 ± 0.12 | 1.30 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.56 | +0.54 ± 0.12 | 1.30 | 0.260 | 0% | 90 |
| menu: terra61-medium | 1.58 | +0.56 ± 0.26 | 1.53 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.58 | +0.56 ± 0.26 | 1.53 | 0.048 | 0% | 90 |
| menu: bookfinder + terra61-medium | 1.59 | +0.57 ± 0.25 | 1.53 | 0.067 | 24% | 90 |
| BookFinder first, then sol62-high | 1.60 | +0.58 ± 0.10 | 1.28 | 0.324 | 100% | 90 |
| menu: bookfinder + sol61-low | 1.67 | +0.65 ± 0.19 | 1.58 | 0.090 | 32% | 90 |
| BookFinder first, then sol61-low | 1.67 | +0.65 ± 0.19 | 1.53 | 0.144 | 100% | 90 |
| menu: sol61-low | 1.67 | +0.65 ± 0.21 | 1.61 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 1.67 | +0.65 ± 0.21 | 1.61 | 0.063 | 0% | 90 |
| BookFinder first, then terra61-medium | 1.68 | +0.67 ± 0.24 | 1.55 | 0.130 | 100% | 90 |
| sol62-medium (raw) | 3.06 | +2.04 ± 0.61 | 2.93 | 0.131 | 0% | 90 |
| sol62-high (raw) | 3.08 | +2.06 ± 0.49 | 2.82 | 0.260 | 0% | 90 |
| fixed routing | 4.44 | +3.42 ± 0.83 | 4.34 | 0.105 | 84% | 90 |
| bookfinder alone (prior on a miss) | 4.85 | +3.83 ± 0.87 | 4.77 | 0.081 | 100% | 90 |
| menu: bookfinder | 4.85 | +3.83 ± 0.87 | 4.77 | 0.081 | 100% | 90 |
| terra61-medium (raw) | 5.43 | +4.41 ± 0.96 | 5.38 | 0.048 | 0% | 90 |
| sol61-low (raw) | 6.11 | +5.09 ± 1.05 | 6.04 | 0.063 | 0% | 90 |
| prior only | 6.64 | +5.62 ± 0.97 | 6.64 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.63 | — | 1.49 | 0.144 | 1% | 30 |
| terra61-high (bias-corrected) | 1.66 | +0.03 ± 0.23 | 1.57 | 0.083 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.67 | +0.04 ± 0.04 | 1.53 | 0.143 | 0% | 30 |
| menu: sol61-low + terra61-medium | 1.68 | +0.05 ± 0.09 | 1.58 | 0.105 | 0% | 30 |
| menu: sol61-low | 1.68 | +0.05 ± 0.30 | 1.62 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 1.68 | +0.05 ± 0.30 | 1.62 | 0.062 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.71 | +0.08 ± 0.04 | 1.49 | 0.213 | 100% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 1.71 | +0.08 ± 0.19 | 1.54 | 0.171 | 0% | 30 |
| menu: sol61-low + sol62-high | 1.71 | +0.08 ± 0.28 | 1.57 | 0.144 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.72 | +0.09 ± 0.19 | 1.54 | 0.179 | 13% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.72 | +0.09 ± 0.10 | 1.61 | 0.113 | 10% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.73 | +0.10 ± 0.28 | 1.57 | 0.164 | 24% | 30 |
| menu: sol61-low + sol62-medium | 1.75 | +0.12 ± 0.21 | 1.58 | 0.160 | 0% | 30 |
| BookFinder first, then sol61-low | 1.75 | +0.12 ± 0.24 | 1.60 | 0.144 | 100% | 30 |
| menu: bookfinder + sol61-low | 1.75 | +0.12 ± 0.30 | 1.66 | 0.087 | 35% | 30 |
| menu: terra61-medium + sol62-high | 1.75 | +0.12 ± 0.15 | 1.63 | 0.120 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 1.76 | +0.13 ± 0.21 | 1.59 | 0.169 | 13% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.77 | +0.14 ± 0.10 | 1.58 | 0.187 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.77 | +0.14 ± 0.22 | 1.55 | 0.219 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.78 | +0.15 ± 0.19 | 1.54 | 0.241 | 100% | 30 |
| menu: bookfinder + sol62-high | 1.79 | +0.16 ± 0.18 | 1.54 | 0.251 | 11% | 30 |
| menu: terra61-medium | 1.80 | +0.17 ± 0.19 | 1.75 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 1.80 | +0.17 ± 0.19 | 1.75 | 0.050 | 0% | 30 |
| menu: sol62-high | 1.81 | +0.18 ± 0.18 | 1.57 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 1.81 | +0.18 ± 0.18 | 1.57 | 0.244 | 0% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 1.82 | +0.19 ± 0.21 | 1.59 | 0.231 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 1.83 | +0.20 ± 0.14 | 1.70 | 0.130 | 22% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.83 | +0.20 ± 0.11 | 1.66 | 0.172 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.83 | +0.20 ± 0.11 | 1.66 | 0.173 | 1% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.85 | +0.22 ± 0.12 | 1.68 | 0.169 | 1% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 1.88 | +0.25 ± 0.09 | 1.68 | 0.196 | 100% | 30 |
| cascade | 1.90 | +0.27 ± 0.13 | 1.73 | 0.168 | 0% | 30 |
| greedy, ≤3 tiers | 1.90 | +0.27 ± 0.13 | 1.73 | 0.168 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.90 | +0.27 ± 0.13 | 1.73 | 0.168 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.90 | +0.27 ± 0.11 | 1.63 | 0.265 | 100% | 30 |
| menu: bookfinder + terra61-medium | 1.90 | +0.27 ± 0.19 | 1.83 | 0.072 | 30% | 30 |
| cascade, then BookFinder ceiling | 1.90 | +0.27 ± 0.12 | 1.65 | 0.251 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.92 | +0.29 ± 0.12 | 1.66 | 0.261 | 100% | 30 |
| BookFinder first, then terra61-medium | 1.92 | +0.29 ± 0.15 | 1.79 | 0.132 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.95 | +0.32 ± 0.20 | 1.80 | 0.155 | 1% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.95 | +0.32 ± 0.20 | 1.80 | 0.154 | 0% | 30 |
| BookFinder first, then sol62-high | 1.96 | +0.33 ± 0.21 | 1.66 | 0.301 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.01 | +0.38 ± 0.22 | 1.86 | 0.147 | 2% | 30 |
| menu: terra61-medium + sol62-medium | 2.01 | +0.38 ± 0.22 | 1.86 | 0.146 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.10 | +0.47 ± 0.17 | 1.85 | 0.245 | 100% | 30 |
| menu: sol62-medium + sol62-high | 2.10 | +0.47 ± 0.29 | 1.96 | 0.138 | 0% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 2.14 | +0.51 ± 0.29 | 1.99 | 0.146 | 10% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 2.15 | +0.52 ± 0.19 | 1.91 | 0.237 | 100% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 2.16 | +0.53 ± 0.29 | 1.94 | 0.219 | 100% | 30 |
| astra62-high (bias-corrected) | 2.19 | +0.56 ± 0.34 | 1.77 | 0.425 | 0% | 30 |
| menu: sol62-medium | 2.24 | +0.61 ± 0.39 | 2.11 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 2.24 | +0.61 ± 0.39 | 2.11 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 2.25 | +0.62 ± 0.39 | 2.12 | 0.136 | 11% | 30 |
| BookFinder first, then sol62-medium | 2.28 | +0.65 ± 0.39 | 2.07 | 0.209 | 100% | 30 |
| terra61-low (bias-corrected) | 2.71 | +1.08 ± 0.41 | 2.68 | 0.022 | 0% | 30 |
| luna6-low (bias-corrected) | 2.74 | +1.11 ± 0.41 | 2.72 | 0.023 | 0% | 30 |
| haiku55-high (bias-corrected) | 3.04 | +1.41 ± 0.54 | 3.01 | 0.029 | 0% | 30 |
| sol62-high (raw) | 3.18 | +1.55 ± 0.97 | 2.93 | 0.244 | 0% | 30 |
| haiku55-medium (bias-corrected) | 3.26 | +1.63 ± 0.75 | 3.23 | 0.023 | 0% | 30 |
| haiku55-xhigh (bias-corrected) | 3.40 | +1.77 ± 0.80 | 3.33 | 0.068 | 0% | 30 |
| sol62-medium (raw) | 3.52 | +1.89 ± 1.52 | 3.40 | 0.127 | 0% | 30 |
| fixed routing | 3.57 | +1.94 ± 0.94 | 3.47 | 0.101 | 79% | 30 |
| astra62-high (raw) | 3.67 | +2.04 ± 1.55 | 3.24 | 0.425 | 0% | 30 |
| haiku55-low (bias-corrected) | 3.69 | +2.06 ± 0.91 | 3.67 | 0.020 | 0% | 30 |
| bookfinder alone (prior on a miss) | 4.10 | +2.47 ± 1.18 | 4.02 | 0.082 | 100% | 30 |
| menu: bookfinder | 4.10 | +2.47 ± 1.18 | 4.02 | 0.082 | 100% | 30 |
| sonnet55-low (bias-corrected) | 5.55 | +3.92 ± 1.11 | 5.53 | 0.018 | 0% | 30 |
| terra61-high (raw) | 5.61 | +3.98 ± 1.85 | 5.53 | 0.083 | 0% | 30 |
| prior only | 5.77 | +4.14 ± 1.29 | 5.77 | 0.000 | 0% | 30 |
| sol61-low (raw) | 7.06 | +5.43 ± 1.91 | 6.99 | 0.062 | 0% | 30 |
| terra61-medium (raw) | 7.06 | +5.43 ± 2.07 | 7.01 | 0.050 | 0% | 30 |
| luna6-low (raw) | 8.04 | +6.41 ± 2.27 | 8.02 | 0.023 | 0% | 30 |
| terra61-low (raw) | 8.13 | +6.50 ± 2.44 | 8.11 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 9.41 | +7.78 ± 2.71 | 9.34 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 9.97 | +8.34 ± 3.47 | 9.94 | 0.029 | 0% | 30 |
| haiku55-medium (raw) | 10.29 | +8.66 ± 3.08 | 10.27 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 10.52 | +8.89 ± 2.76 | 10.50 | 0.020 | 0% | 30 |
| sonnet55-low (raw) | 11.28 | +9.65 ± 3.17 | 11.26 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| BookFinder first, then sol62-medium | 1.63 | — | 1.42 | 0.212 | 100% | 90 |
| menu: bookfinder + sol62-medium | 1.65 | +0.02 ± 0.06 | 1.51 | 0.143 | 13% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 1.65 | +0.02 ± 0.09 | 1.42 | 0.229 | 100% | 90 |
| menu: terra61-medium + sol62-high | 1.66 | +0.03 ± 0.22 | 1.53 | 0.132 | 0% | 90 |
| menu: sol62-medium | 1.66 | +0.03 ± 0.07 | 1.53 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 1.66 | +0.03 ± 0.07 | 1.53 | 0.131 | 0% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 1.67 | +0.04 ± 0.11 | 1.51 | 0.159 | 12% | 90 |
| menu: sol61-low + terra61-medium | 1.68 | +0.05 ± 0.14 | 1.58 | 0.105 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.69 | +0.06 ± 0.21 | 1.55 | 0.139 | 14% | 90 |
| menu: terra61-medium + sol62-medium | 1.69 | +0.06 ± 0.20 | 1.54 | 0.149 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.73 | +0.10 ± 0.20 | 1.57 | 0.155 | 10% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.74 | +0.10 ± 0.14 | 1.62 | 0.118 | 14% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.75 | +0.11 ± 0.13 | 1.60 | 0.142 | 9% | 90 |
| menu: bookfinder + sol62-high | 1.75 | +0.11 ± 0.18 | 1.48 | 0.268 | 11% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.75 | +0.11 ± 0.20 | 1.57 | 0.179 | 7% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.75 | +0.12 ± 0.13 | 1.62 | 0.134 | 0% | 90 |
| menu: sol61-low + sol62-medium | 1.75 | +0.12 ± 0.21 | 1.58 | 0.173 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.75 | +0.12 ± 0.19 | 1.53 | 0.227 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.78 | +0.14 ± 0.20 | 1.58 | 0.193 | 100% | 90 |
| menu: sol62-high | 1.78 | +0.14 ± 0.19 | 1.52 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 1.78 | +0.14 ± 0.19 | 1.52 | 0.260 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.78 | +0.15 ± 0.19 | 1.54 | 0.241 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.80 | +0.16 ± 0.14 | 1.61 | 0.189 | 100% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.80 | +0.16 ± 0.20 | 1.63 | 0.161 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.80 | +0.16 ± 0.20 | 1.63 | 0.165 | 10% | 90 |
| menu: sol62-medium + sol62-high | 1.81 | +0.18 ± 0.16 | 1.66 | 0.152 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.82 | +0.18 ± 0.19 | 1.58 | 0.236 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.84 | +0.20 ± 0.23 | 1.64 | 0.191 | 8% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.85 | +0.21 ± 0.16 | 1.67 | 0.180 | 6% | 90 |
| BookFinder first, then sol62-high | 1.85 | +0.21 ± 0.18 | 1.52 | 0.324 | 100% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.86 | +0.22 ± 0.24 | 1.67 | 0.185 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.86 | +0.22 ± 0.14 | 1.64 | 0.215 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.86 | +0.23 ± 0.15 | 1.61 | 0.254 | 100% | 90 |
| cascade | 1.86 | +0.23 ± 0.17 | 1.69 | 0.175 | 0% | 90 |
| greedy, ≤3 tiers | 1.86 | +0.23 ± 0.17 | 1.69 | 0.175 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.86 | +0.23 ± 0.17 | 1.69 | 0.175 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.86 | +0.23 ± 0.22 | 1.61 | 0.250 | 100% | 90 |
| cascade, then BookFinder ceiling | 1.89 | +0.26 ± 0.15 | 1.64 | 0.256 | 100% | 90 |
| menu: terra61-medium | 1.92 | +0.28 ± 0.32 | 1.87 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 1.92 | +0.28 ± 0.32 | 1.87 | 0.048 | 0% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.92 | +0.28 ± 0.25 | 1.77 | 0.152 | 20% | 90 |
| menu: sol61-low + sol62-high | 1.94 | +0.31 ± 0.26 | 1.80 | 0.143 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.95 | +0.32 ± 0.24 | 1.74 | 0.212 | 100% | 90 |
| menu: bookfinder + terra61-medium | 1.95 | +0.32 ± 0.32 | 1.89 | 0.067 | 24% | 90 |
| menu: sol61-low | 2.02 | +0.39 ± 0.26 | 1.96 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.02 | +0.39 ± 0.26 | 1.96 | 0.063 | 0% | 90 |
| menu: bookfinder + sol61-low | 2.03 | +0.40 ± 0.25 | 1.94 | 0.090 | 32% | 90 |
| BookFinder first, then sol61-low | 2.05 | +0.42 ± 0.24 | 1.91 | 0.144 | 100% | 90 |
| BookFinder first, then terra61-medium | 2.05 | +0.42 ± 0.31 | 1.92 | 0.130 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.16 | +0.53 ± 0.20 | 1.98 | 0.178 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.23 | +0.59 ± 0.21 | 2.04 | 0.183 | 5% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.28 | +0.64 ± 0.21 | 2.02 | 0.259 | 100% | 90 |
| sol62-high (raw) | 3.23 | +1.59 ± 0.39 | 2.97 | 0.260 | 0% | 90 |
| sol62-medium (raw) | 3.25 | +1.62 ± 0.55 | 3.12 | 0.131 | 0% | 90 |
| fixed routing | 4.62 | +2.99 ± 0.79 | 4.52 | 0.105 | 84% | 90 |
| bookfinder alone (prior on a miss) | 4.89 | +3.26 ± 0.74 | 4.81 | 0.081 | 100% | 90 |
| menu: bookfinder | 4.89 | +3.26 ± 0.74 | 4.81 | 0.081 | 100% | 90 |
| terra61-medium (raw) | 5.57 | +3.93 ± 0.94 | 5.52 | 0.048 | 0% | 90 |
| sol61-low (raw) | 6.26 | +4.63 ± 1.03 | 6.20 | 0.063 | 0% | 90 |
| prior only | 6.64 | +5.01 ± 0.84 | 6.64 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90

## Frozen policies on 60 new books

EM, priors and BookFinder hit rates fit on the first 30 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source. This is the round-2 recommendation tested on books it never saw.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium | 1.71 | — | 1.59 | 0.128 | 20% | 60 |
| menu: sol61-low + terra61-medium | 1.74 | +0.03 ± 0.05 | 1.63 | 0.109 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium | 1.77 | +0.05 ± 0.07 | 1.59 | 0.179 | 100% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.81 | +0.09 ± 0.27 | 1.62 | 0.181 | 15% | 60 |
| menu: terra61-medium | 1.82 | +0.11 ± 0.35 | 1.77 | 0.047 | 0% | 60 |
| terra61-medium (bias-corrected) | 1.82 | +0.11 ± 0.35 | 1.77 | 0.047 | 0% | 60 |
| menu: bookfinder + terra61-medium | 1.82 | +0.11 ± 0.33 | 1.71 | 0.113 | 80% | 60 |
| BookFinder first, then terra61-medium | 1.84 | +0.12 ± 0.33 | 1.71 | 0.128 | 100% | 60 |
| menu: terra61-medium + sol62-medium | 1.86 | +0.14 ± 0.28 | 1.69 | 0.167 | 0% | 60 |
| BookFinder first, then terra61-medium + sol62-medium | 1.87 | +0.16 ± 0.28 | 1.65 | 0.222 | 100% | 60 |
| menu: bookfinder + sol61-low | 1.90 | +0.19 ± 0.13 | 1.80 | 0.097 | 36% | 60 |
| menu: bookfinder + terra61-medium + sol62-high | 1.96 | +0.25 ± 0.19 | 1.72 | 0.237 | 57% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.96 | +0.25 ± 0.12 | 1.79 | 0.168 | 18% | 60 |
| menu: bookfinder + sol62-medium | 1.97 | +0.25 ± 0.29 | 1.80 | 0.163 | 35% | 60 |
| BookFinder first, then sol61-low | 1.97 | +0.26 ± 0.15 | 1.83 | 0.144 | 100% | 60 |
| menu: terra61-medium + sol62-high | 1.98 | +0.26 ± 0.19 | 1.73 | 0.250 | 0% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.98 | +0.27 ± 0.13 | 1.77 | 0.209 | 100% | 60 |
| BookFinder first, then terra61-medium + sol62-high | 1.98 | +0.27 ± 0.19 | 1.73 | 0.258 | 100% | 60 |
| menu: sol61-low + terra61-medium + sol62-high | 1.99 | +0.28 ± 0.14 | 1.83 | 0.163 | 0% | 60 |
| BookFinder first, then sol62-medium | 2.01 | +0.30 ± 0.29 | 1.80 | 0.208 | 100% | 60 |
| menu: sol61-low | 2.04 | +0.33 ± 0.21 | 1.98 | 0.063 | 0% | 60 |
| sol61-low (bias-corrected) | 2.04 | +0.33 ± 0.21 | 1.98 | 0.063 | 0% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.05 | +0.33 ± 0.24 | 1.88 | 0.167 | 9% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.06 | +0.34 ± 0.24 | 1.90 | 0.159 | 0% | 60 |
| menu: sol62-medium | 2.07 | +0.35 ± 0.29 | 1.93 | 0.133 | 0% | 60 |
| sol62-medium (bias-corrected) | 2.07 | +0.35 ± 0.29 | 1.93 | 0.133 | 0% | 60 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.09 | +0.38 ± 0.29 | 1.88 | 0.214 | 22% | 60 |
| menu: bookfinder + sol61-low + sol62-medium | 2.14 | +0.42 ± 0.27 | 1.96 | 0.176 | 16% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.14 | +0.43 ± 0.24 | 1.91 | 0.233 | 100% | 60 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.17 | +0.45 ± 0.29 | 1.92 | 0.248 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-high | 2.18 | +0.46 ± 0.19 | 2.02 | 0.158 | 23% | 60 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.18 | +0.46 ± 0.30 | 1.99 | 0.190 | 0% | 60 |
| menu: sol61-low + sol62-medium | 2.20 | +0.49 ± 0.29 | 2.04 | 0.164 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-medium | 2.22 | +0.51 ± 0.27 | 1.99 | 0.237 | 100% | 60 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.23 | +0.52 ± 0.27 | 2.06 | 0.172 | 7% | 60 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.23 | +0.52 ± 0.27 | 2.07 | 0.166 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-high | 2.24 | +0.52 ± 0.20 | 2.04 | 0.202 | 100% | 60 |
| menu: bookfinder + sol62-high | 2.25 | +0.53 ± 0.23 | 1.96 | 0.291 | 27% | 60 |
| menu: sol61-low + sol62-high | 2.28 | +0.56 ± 0.23 | 2.09 | 0.184 | 0% | 60 |
| BookFinder first, then sol62-high | 2.31 | +0.59 ± 0.24 | 1.97 | 0.338 | 100% | 60 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.31 | +0.60 ± 0.26 | 2.07 | 0.240 | 100% | 60 |
| menu: sol62-high | 2.34 | +0.63 ± 0.27 | 2.07 | 0.269 | 0% | 60 |
| sol62-high (bias-corrected) | 2.34 | +0.63 ± 0.27 | 2.07 | 0.269 | 0% | 60 |
| BookFinder first, then sol62-medium + sol62-high | 2.36 | +0.64 ± 0.33 | 2.12 | 0.242 | 100% | 60 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.42 | +0.70 ± 0.31 | 2.21 | 0.205 | 14% | 60 |
| menu: bookfinder + sol62-medium + sol62-high | 2.45 | +0.73 ± 0.34 | 2.23 | 0.218 | 9% | 60 |
| menu: sol61-low + sol62-medium + sol62-high | 2.45 | +0.74 ± 0.33 | 2.26 | 0.195 | 0% | 60 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.47 | +0.75 ± 0.31 | 2.22 | 0.248 | 100% | 60 |
| menu: sol62-medium + sol62-high | 2.56 | +0.84 ± 0.36 | 2.35 | 0.208 | 0% | 60 |
| menu: bookfinder | 4.93 | +3.21 ± 0.84 | 4.85 | 0.081 | 100% | 60 |

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 46 qualify.

**Selected: menu: sol61-low + terra61-medium** (API 10.5¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium** | +0.12 ± 0.08 | +0.05 ± 0.09 | +0.05 ± 0.14 | +0.03 ± 0.05 | 1.6 | 10.5 | no |
| menu: terra61-medium + sol62-medium + sol62-high | +0.14 ± 0.08 | +0.32 ± 0.20 | +0.16 ± 0.20 | +0.46 ± 0.30 | 1.7 | 16.1 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.03 ± 0.02 | +0.22 ± 0.12 | +0.21 ± 0.16 | +0.33 ± 0.24 | 1.9 | 18.0 | no |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | +0.17 ± 0.09 | +0.32 ± 0.20 | +0.16 ± 0.20 | +0.38 ± 0.29 | 1.9 | 16.5 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.15 ± 0.08 | +0.09 ± 0.10 | +0.10 ± 0.14 | best | 2.0 | 11.8 | no |
| menu: terra61-medium + sol62-medium | +0.18 ± 0.09 | +0.38 ± 0.22 | +0.06 ± 0.20 | +0.14 ± 0.28 | 2.0 | 14.9 | no |
| menu: sol61-low + sol62-medium | +0.22 ± 0.11 | +0.12 ± 0.21 | +0.12 ± 0.21 | +0.49 ± 0.29 | 2.0 | 17.3 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.10 ± 0.06 | +0.08 ± 0.04 | +0.22 ± 0.14 | +0.27 ± 0.13 | 2.1 | 21.5 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.06 ± 0.07 | +0.04 ± 0.04 | +0.12 ± 0.13 | +0.28 ± 0.14 | 2.1 | 13.4 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.05 ± 0.03 | +0.27 ± 0.13 | +0.23 ± 0.17 | +0.34 ± 0.24 | 2.1 | 17.5 | no |
| menu: terra61-medium + sol62-high | +0.22 ± 0.11 | +0.12 ± 0.15 | +0.03 ± 0.22 | +0.26 ± 0.19 | 2.1 | 13.2 | no |
| menu: bookfinder + sol61-low + sol62-medium | +0.21 ± 0.10 | +0.13 ± 0.21 | +0.11 ± 0.20 | +0.42 ± 0.27 | 2.1 | 17.9 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.05 ± 0.06 | best | +0.11 ± 0.13 | +0.25 ± 0.12 | 2.1 | 14.2 | no |
| menu: terra61-medium | +0.56 ± 0.26 | +0.17 ± 0.19 | +0.28 ± 0.32 | +0.11 ± 0.35 | 2.2 | 4.8 | no |
| menu: bookfinder + terra61-medium + sol62-medium | +0.21 ± 0.10 | +0.38 ± 0.22 | +0.10 ± 0.20 | +0.09 ± 0.27 | 2.2 | 15.5 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.20 ± 0.11 | +0.08 ± 0.19 | +0.22 ± 0.24 | +0.74 ± 0.33 | 2.2 | 18.5 | no |
| BookFinder first, then sol61-low + sol62-medium | +0.24 ± 0.11 | +0.19 ± 0.21 | +0.15 ± 0.19 | +0.51 ± 0.27 | 2.3 | 24.1 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.19 ± 0.10 | +0.09 ± 0.19 | +0.20 ± 0.23 | +0.70 ± 0.31 | 2.3 | 19.1 | no |
| menu: bookfinder + terra61-medium | +0.57 ± 0.25 | +0.27 ± 0.19 | +0.32 ± 0.32 | +0.11 ± 0.33 | 2.3 | 6.7 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | +0.05 ± 0.04 | +0.29 ± 0.12 | +0.23 ± 0.15 | +0.43 ± 0.24 | 2.3 | 25.4 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $3.77 | terra61-medium → sol61-low | $2.00 | 0.86 | 0.080 |
| b02 | ISBN | $6.07 | $5.70 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.18 | 0.080 |
| b03 | modern | $8.49 | $6.15 | terra61-medium | $2.00 | 0.60 | 0.080 |
| b04 | ISBN | $17 | $21 | terra61-medium → sol62-medium → sol61-low | $10 | 0.47 | 0.080 |
| b05 | modern | $11 | $5.92 | sol61-low → terra61-medium | $2.00 | 0.40 | 0.080 |
| b06 | ISBN | $23 | $22 | terra61-medium → sol62-medium → sol61-low | $11 | 0.57 | 0.065 |
| b07 | modern | $25 | $18 | sol61-low → sol62-medium → terra61-medium | $8.00 | 0.55 | 0.065 |
| b08 | pre-1950 | $60 | $46 | terra61-medium → sol61-low → sol62-medium | $45 | 3.43 | 0.505 |
| b09 | pre-1950 | $190 | $105 | terra61-medium → sol62-medium → sol61-low | $100 | 8.16 | 0.495 |
| b10 | pre-1950 | $600 | $151 | terra61-medium → sol62-medium → sol61-low | $144 | 38.70 | 0.485 |
| b11 | ISBN | $13 | $11 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.20 | 0.048 |
| b12 | ISBN | $25 | $20 | terra61-medium → sol62-medium → sol61-low | $11 | 1.87 | 0.048 |
| b13 | modern | $25 | $13 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.28 | 0.205 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol62-medium | $6.00 | 0.43 | 0.048 |
| b15 | ISBN | $50 | $9.91 | terra61-medium → sol62-medium | $5.00 | 0.43 | 0.048 |
| b16 | modern | $70 | $39 | terra61-medium → sol62-medium → sol61-low | $47 | 9.65 | 0.077 |
| b17 | modern | $82 | $33 | sol61-low → sol62-medium → terra61-medium | $14 | 16.47 | 0.077 |
| b18 | ISBN | $100 | $101 | terra61-medium → sol62-medium → sol61-low | $104 | 5.47 | 0.077 |
| b19 | modern | $119 | $32 | sol61-low → sol62-medium → terra61-medium | $31 | 5.15 | 0.077 |
| b20 | modern | $447 | $96 | sol61-low → terra61-medium → sol62-medium | $90 | 8.65 | 0.077 |
| b21 | pre-1950 | $9.38 | $8.52 | terra61-medium → sol61-low | $3.00 | 0.82 | 0.157 |
| b22 | pre-1950 | $20 | $14 | terra61-medium → sol61-low | $6.00 | 0.44 | 0.125 |
| b23 | pre-1950 | $23 | $13 | terra61-medium → sol61-low | $6.00 | 0.36 | 0.110 |
| b24 | pre-1950 | $25 | $11 | terra61-medium → sol61-low | $5.00 | 0.22 | 0.138 |
| b25 | pre-1950 | $35 | $20 | terra61-medium → sol61-low | $10 | 0.64 | 0.238 |
| b26 | pre-1950 | $80 | $46 | terra61-medium → sol62-medium → sol61-low | $48 | 3.38 | 0.396 |
| b27 | pre-1950 | $100 | $26 | terra61-medium → sol61-low → sol62-medium | $13 | 2.01 | 0.155 |
| b28 | pre-1950 | $112 | $43 | terra61-medium → sol61-low → sol62-medium | $50 | 3.40 | 0.440 |
| b29 | pre-1950 | $300 | $30 | terra61-medium → sol61-low → sol62-medium | $14 | 11.36 | 0.505 |
| b30 | pre-1950 | $530 | $726 | terra61-medium → sol61-low → sol62-medium | $773 | 48.94 | 0.694 |
| b31 | ISBN | $4.89 | $3.77 | terra61-medium | $1.00 | 0.20 | 0.052 |
| b32 | ISBN | $2.51 | $4.55 | terra61-medium → sol61-low | $2.00 | 0.03 | 0.052 |
| b33 | modern | $8.78 | $9.19 | sol61-low → terra61-medium → sol62-medium | $5.00 | 0.82 | 0.052 |
| b34 | ISBN | $8.42 | $5.77 | terra61-medium → sol61-low | $2.00 | 0.25 | 0.052 |
| b35 | modern | $7.00 | $6.38 | sol61-low → terra61-medium → sol62-medium | $3.00 | 0.27 | 0.052 |
| b36 | ISBN | $7.97 | $4.84 | terra61-medium → sol61-low | $2.00 | 0.01 | 0.109 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol62-medium → sol61-low | $7.00 | 0.54 | 0.109 |
| b38 | modern | $10 | $5.22 | sol61-low → terra61-medium → sol62-medium | $2.00 | 0.04 | 0.239 |
| b39 | modern | $11 | $18 | sol61-low → sol62-medium → terra61-medium | $9.00 | 0.76 | 0.109 |
| b40 | modern | $12 | $13 | sol61-low → sol62-medium → terra61-medium | $6.00 | 0.42 | 0.109 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol62-medium | $6.00 | 0.66 | 0.101 |
| b42 | modern | $15 | $6.38 | sol61-low → terra61-medium | $3.00 | 0.21 | 0.101 |
| b43 | modern | $40 | $21 | sol61-low → sol62-medium → terra61-medium | $10 | 0.66 | 0.101 |
| b44 | modern | $36 | $28 | sol61-low → sol62-medium → terra61-medium | $14 | 3.82 | 0.101 |
| b45 | ISBN | $25 | $13 | terra61-medium → sol62-medium | $6.00 | 0.35 | 0.101 |
| b46 | modern | $24 | $19 | sol61-low → sol62-medium → terra61-medium | $9.00 | 0.65 | 0.058 |
| b47 | ISBN | $45 | $26 | terra61-medium → sol62-medium → sol61-low | $13 | 1.55 | 0.058 |
| b48 | modern | $52 | $8.85 | terra61-medium → sol61-low → sol62-medium | $4.00 | 0.17 | 0.058 |
| b49 | modern | $52 | $22 | sol61-low → sol62-medium → terra61-medium | $10 | 0.87 | 0.058 |
| b50 | modern | $95 | $52 | sol61-low → terra61-medium → sol62-medium | $48 | 3.90 | 0.058 |
| b51 | modern | $89 | $28 | sol61-low → terra61-medium → sol62-medium | $14 | 7.20 | 0.074 |
| b52 | modern | $85 | $39 | sol61-low → sol62-medium → terra61-medium | $38 | 2.75 | 0.074 |
| b53 | ISBN | $51 | $34 | terra61-medium → sol62-medium → sol61-low | $37 | 3.50 | 0.074 |
| b54 | modern | $60 | $20 | sol61-low → sol62-medium → terra61-medium | $9.00 | 0.77 | 0.074 |
| b55 | modern | $89 | $90 | sol61-low → terra61-medium → sol62-medium | $91 | 6.03 | 0.074 |
| b56 | modern | $96 | $28 | sol61-low → sol62-medium → terra61-medium | $14 | 4.95 | 0.118 |
| b57 | modern | $50 | $28 | sol61-low → sol62-medium → terra61-medium | $13 | 3.13 | 0.227 |
| b58 | modern | $59 | $45 | terra61-medium → sol62-medium → sol61-low | $50 | 3.82 | 0.118 |
| b59 | modern | $150 | $63 | terra61-medium → sol62-medium → sol61-low | $63 | 4.47 | 0.559 |
| b60 | ISBN | $150 | $94 | terra61-medium → sol62-medium → sol61-low | $96 | 8.13 | 0.118 |
| b61 | modern | $110 | $18 | sol61-low → terra61-medium → sol62-medium | $8.00 | 0.74 | 0.049 |
| b62 | ISBN | $168 | $121 | terra61-medium → sol62-medium → sol61-low | $118 | 8.20 | 0.049 |
| b63 | modern | $110 | $32 | sol61-low → sol62-medium → terra61-medium | $33 | 6.59 | 0.049 |
| b64 | modern | $168 | $90 | sol61-low → sol62-medium → terra61-medium | $89 | 6.13 | 0.049 |
| b65 | modern | $250 | $43 | terra61-medium → sol62-medium → sol61-low | $41 | 3.11 | 0.049 |
| b66 | pre-1950 | $18 | $10 | terra61-medium → sol61-low | $5.00 | 0.34 | 0.138 |
| b67 | pre-1950 | $12 | $10 | terra61-medium → sol61-low | $5.00 | 0.34 | 0.110 |
| b68 | pre-1950 | $40 | $18 | terra61-medium → sol61-low | $8.00 | 0.70 | 0.136 |
| b69 | pre-1950 | $20 | $6.71 | terra61-medium | $3.00 | 0.13 | 0.197 |
| b70 | pre-1950 | $50 | $28 | terra61-medium → sol61-low → sol62-medium | $13 | 11.65 | 0.543 |
| b71 | pre-1950 | $90 | $41 | terra61-medium → sol62-medium → sol61-low | $43 | 2.98 | 0.354 |
| b72 | pre-1950 | $50 | $35 | terra61-medium → sol61-low → sol62-medium | $36 | 2.90 | 0.435 |
| b73 | pre-1950 | $55 | $46 | terra61-medium → sol61-low → sol62-medium | $49 | 3.53 | 0.561 |
| b74 | pre-1950 | $50 | $34 | terra61-medium → sol61-low → sol62-medium | $34 | 3.10 | 0.464 |
| b75 | pre-1950 | $82 | $14 | terra61-medium → sol61-low | $6.00 | 0.52 | 0.171 |
| b76 | pre-1950 | $50 | $31 | terra61-medium → sol61-low → sol62-medium | $14 | 13.47 | 0.349 |
| b77 | pre-1950 | $70 | $106 | terra61-medium → sol62-medium → sol61-low | $116 | 6.72 | 0.418 |
| b78 | pre-1950 | $100 | $49 | terra61-medium → sol61-low → sol62-medium | $53 | 3.80 | 0.574 |
| b79 | pre-1950 | $126 | $58 | terra61-medium → sol61-low → sol62-medium | $58 | 4.57 | 0.378 |
| b80 | pre-1950 | $180 | $99 | terra61-medium → sol61-low → sol62-medium | $106 | 8.32 | 0.351 |
| b81 | pre-1950 | $200 | $149 | terra61-medium → sol61-low → sol62-medium | $155 | 10.67 | 0.486 |
| b82 | pre-1950 | $160 | $95 | terra61-medium → sol61-low → sol62-medium | $96 | 6.76 | 0.306 |
| b83 | pre-1950 | $190 | $124 | terra61-medium → sol61-low → sol62-medium | $128 | 9.05 | 0.618 |
| b84 | pre-1950 | $200 | $80 | terra61-medium → sol61-low → sol62-medium | $81 | 5.80 | 0.435 |
| b85 | pre-1950 | $125 | $55 | terra61-medium → sol61-low → sol62-medium | $58 | 4.02 | 0.357 |
| b86 | pre-1950 | $100 | $39 | terra61-medium → sol61-low → sol62-medium | $39 | 2.79 | 0.422 |
| b87 | pre-1950 | $200 | $38 | terra61-medium → sol62-medium → sol61-low | $39 | 2.74 | 0.469 |
| b88 | pre-1950 | $250 | $127 | terra61-medium → sol61-low → sol62-medium | $135 | 9.55 | 0.631 |
| b89 | pre-1950 | $325 | $192 | terra61-medium → sol61-low → sol62-medium | $199 | 13.94 | 0.317 |
| b90 | pre-1950 | $1,000 | $360 | terra61-medium → sol61-low → sol62-medium | $346 | 34.12 | 0.551 |
