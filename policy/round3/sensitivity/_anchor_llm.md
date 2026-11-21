# Cascade policy from 90 books

Scale anchor: `llm`; BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.52, listings below value spread 0.46, mismatch share 0.09). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.00. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1446-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.97 | $4.55–$5.42 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $7.24 | $6.63–$7.90 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $7.80 | $7.15–$8.63 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $27 | $24–$29 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $7.71 | $7.06–$8.52 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $28 | $26–$31 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $23 | $21–$25 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $68 | $61–$75 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $151 | $137–$167 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $220 | $199–$244 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $14 | $13–$16 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $25 | $23–$28 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $17 | $15–$19 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $17 | $16–$19 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $13 | $12–$14 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $51 | $46–$56 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $42 | $38–$46 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $128 | $118–$142 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $40 | $37–$45 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $124 | $112–$135 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $12 | $11–$14 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $20 | $18–$22 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $19 | $17–$21 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $16 | $14–$17 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $29 | $26–$32 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $66 | $60–$73 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $38 | $35–$43 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $61 | $55–$68 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $44 | $39–$48 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $1,072 | $970–$1,185 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $4.72 | $4.27–$5.29 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $5.70 | $5.09–$6.30 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $12 | $10–$13 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $7.24 | $6.55–$8.10 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $8.10 | $7.24–$9.07 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $6.07 | $5.49–$6.80 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $20 | $18–$22 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $6.80 | $6.07–$7.61 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $23 | $21–$26 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $16 | $14–$18 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $14 | $13–$16 |
| b42 | Egon Schiele | modern | $15 | $24 | $8.31 | $7.42–$9.42 |
| b43 | Modern Painting | modern | $40 | $22 | $26 | $23–$29 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $35 | $31–$39 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $17 | $15–$19 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $24 | $22–$27 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $34 | $30–$38 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $11 | $10–$13 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $28 | $25–$31 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $68 | $60–$77 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $37 | $33–$41 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $49 | $44–$55 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $44 | $39–$49 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $25 | $23–$28 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $115 | $102–$128 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $36 | $32–$40 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $38 | $33–$42 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $55 | $49–$62 |
| b59 | Night Walk | modern | $150 | — | $82 | $73–$93 |
| b60 | Moonlight | ISBN | $150 | $49 | $121 | $108–$133 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $23 | $20–$25 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $151 | $135–$169 |
| b63 | the Double Helix | modern | $110 | $9.91 | $40 | $36–$46 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $115 | $102–$130 |
| b65 | a President's Odyssey | modern | $250 | $11 | $55 | $48–$61 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $15 | $13–$17 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $15 | $14–$17 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $26 | $23–$29 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $9.78 | $8.74–$11 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $41 | $37–$46 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $60 | $54–$68 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $51 | $46–$57 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $68 | $60–$76 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $49 | $44–$55 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $20 | $18–$22 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $45 | $40–$51 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $153 | $137–$171 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $71 | $64–$80 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $86 | $77–$96 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $142 | $127–$159 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $215 | $192–$241 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $137 | $122–$153 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $180 | $161–$202 |
| b84 | Katooticut | pre-1950 | $200 | — | $116 | $104–$130 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $82 | $73–$91 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $57 | $51–$64 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $56 | $50–$63 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $185 | $165–$207 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $280 | $250–$313 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $524 | $468–$587 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 78 | ×0.92 | 50/78 |
| Good+ without shipping (v2) | 78 | ×0.70 | 60/78 |
| Good+ without shipping (round 1) | 7 | ×0.67 | 5/7 |
| cheapest copy, any condition, incl. shipping | 84 | ×0.83 | 56/84 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 78/90 books (48 eligible, 30 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×0.92; tightest b87 ×0.39, b60 ×0.41, b78 ×0.47, b73 ×0.49.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 26 of 78.
- b30 My Travels in Europe and America, 1893: consensus $1,072 vs ceiling $28 (×38.36); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $25 vs ceiling $3.98 (×6.38); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $55 vs ceiling $11 (×4.77); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $40 vs ceiling $9.91 (×4.08); P(the listing is a mismatch) = 0.99
- b87 the Gospel of the Red Man: an indian bible: consensus $57 vs ceiling $22 (×2.62); P(the listing is a mismatch) = 0.05
- b60 Moonlight: consensus $124 vs ceiling $49 (×2.52); P(the listing is a mismatch) = 0.03
- b78 the Celtic Temperament: and other essays: consensus $72 vs ceiling $33 (×2.17); P(the listing is a mismatch) = 0.03
- b73 Helena's Household: tale of Rome in the first cent: consensus $69 vs ceiling $33 (×2.11); P(the listing is a mismatch) = 0.03
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $13 vs ceiling $6.22 (×2.10); P(the listing is a mismatch) = 0.01
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $83 vs ceiling $41 (×2.03); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $220 vs ceiling $125 (×1.76); P(the listing is a mismatch) = 0.02
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $50 vs ceiling $29 (×1.74); P(the listing is a mismatch) = 0.02
- b53 the NASA Atlas of the Solar System: consensus $45 vs ceiling $27 (×1.64); P(the listing is a mismatch) = 0.01
- b80 the United States with Excursions to Mexico, Cuba,: consensus $144 vs ceiling $89 (×1.61); P(the listing is a mismatch) = 0.01
- b24 The Works of William Shakespeare: Complete: consensus $16 vs ceiling $9.99 (×1.58); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $20 vs ceiling $13 (×1.56); P(the listing is a mismatch) = 0.01
- b70 the Odyssey of Homer: translated into English blan: consensus $41 vs ceiling $28 (×1.47); P(the listing is a mismatch) = 0.01
- b14 the User Illusion: cutting consciousness down to s: consensus $17 vs ceiling $12 (×1.42); P(the listing is a mismatch) = 0.00
- b20 Le Corbusier Le Grand: consensus $125 vs ceiling $89 (×1.41); P(the listing is a mismatch) = 0.04
- b77 Mémorial de Sainte-Hélène, par le cte de Las Ca: consensus $155 vs ceiling $112 (×1.38); P(the listing is a mismatch) = 0.01
- b28 The American Conflict, vol. II: A History of the G: consensus $62 vs ceiling $45 (×1.38); P(the listing is a mismatch) = 0.01
- b33 Better English Made Easy: the Henry Thomas method: consensus $12 vs ceiling $8.78 (×1.36); P(the listing is a mismatch) = 0.03
- b02 Scribes, Warriors and Kings: The City of Copan and: consensus $7.33 vs ceiling $5.50 (×1.33); P(the listing is a mismatch) = 0.00
- b18 Ruins of Ancient Rome: the drawings of French arch: consensus $130 vs ceiling $99 (×1.31); P(the listing is a mismatch) = 0.00
- b55 Textiles: The Whole Story: Uses, Meanings, Signifi: consensus $116 vs ceiling $90 (×1.29); P(the listing is a mismatch) = 0.03
- b48 Dictionary of Art and Artists: consensus $12 vs ceiling $9.15 (×1.26); P(the listing is a mismatch) = 0.03

Learned share of mismatched ceilings: 0.09. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.13 | 0.32 | -0.01 | -0.1 | -0.07 | -1.3 | 2.2 |
| haiku55-low | ×1.13 | 0.49 | -0.00 | -0.0 | -0.16 | -2.0 | 1.9 |
| terra61-low | ×1.03 | 0.32 | -0.09 | -0.8 | -0.03 | -0.6 | 1.3 |
| sonnet55-low | ×0.85 | 0.77 | -0.22 | -0.8 | -0.49 | **-4.0** | 0.1 |
| haiku55-medium | ×1.11 | 0.42 | -0.17 | -1.1 | -0.16 | **-2.4** | 2.1 |
| sol61-low | ×1.02 | 0.19 | +0.10 | **+2.4** | +0.02 | +1.0 | 2.6 |
| terra61-medium | ×1.02 | 0.17 | +0.01 | +0.4 | +0.02 | +1.0 | 3.1 |
| haiku55-high | ×1.09 | 0.38 | -0.06 | -0.4 | -0.06 | -1.0 | 2.9 |
| terra61-high | ×1.01 | 0.24 | +0.18 | **+2.1** | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.09 | 0.35 | -0.13 | -1.0 | -0.07 | -1.2 | 5.6 |
| sol62-medium | ×0.88 | 0.18 | -0.01 | -0.1 | +0.03 | +1.8 | 5.8 |
| sol62-high | ×0.89 | 0.20 | +0.11 | **+2.6** | +0.03 | +1.7 | 10.4 |
| astra62-high | ×0.83 | 0.23 | +0.13 | +1.5 | +0.12 | **+3.2** | 7.0 |
| bf1_good | **×0.56** | 0.62 | +nan | +nan | +0.17 | +0.9 | — |
| reference | ×1.34 | 0.54 | +0.00 | +0.0 | +0.01 | +0.2 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b42 ×1.27; b50 ×1.27; b59 ×1.27; b63 ×1.27; b64 ×1.27

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $1,072)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.87; annotators say $28)
- b50's BookFinder ceiling ($322) looks like a mismatch (P = 0.57; annotators say $67)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $25)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 0.99; annotators say $40)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $55)
- sonnet55-low's error drifts with value (slope -0.49, z -4.0)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.16, z -2.4)
- sol61-low errs differently on pre-1950 books (+0.10 log, z +2.4)
- terra61-high errs differently on pre-1950 books (+0.18 log, z +2.1)
- sol62-high errs differently on pre-1950 books (+0.11 log, z +2.6)
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- bf1_good is biased ×0.56

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (20) | no ISBN, 1950+ or undated (32) | pre-1950, no ISBN (38) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.03, σ 0.18 | ×0.96, σ 0.17 | ×1.07, σ 0.16 | ×1.02, σ 0.19 |
| terra61-medium | ×1.03, σ 0.17 | ×1.00, σ 0.18 | ×1.02, σ 0.14 | ×1.02, σ 0.17 |
| sol62-medium | ×0.88, σ 0.15 | ×0.88, σ 0.15 | ×0.88, σ 0.20 | ×0.88, σ 0.18 |
| sol62-high | ×0.88, σ 0.15 | ×0.84, σ 0.17 | ×0.93, σ 0.20 | ×0.89, σ 0.20 |
| bookfinder | ×0.90, σ 0.38 (up 0.31 / down 0.44), mismatch 0.03, hit 97% | ×1.17, σ 0.44 (up 0.53 / down 0.34), mismatch 0.16, hit 71% | ×1.06, σ 0.57 (up 0.61 / down 0.53), mismatch 0.06, hit 74% | up 0.52 / down 0.46, mismatch 0.09 |
| value prior (median, spread) | $10, ×1.9 | $13, ×1.8 | $23, ×2.2 | |

## The policy

Candidates: tiers run on at least 90% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 97% of ISBN books, 71% of no ISBN, 1950+ or undated books, 74% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 7.15 |
| 1 | terra61-medium | 0.048 | 1.92 |
| 2 | sol61-low | 0.063 | 1.49 |
| 3 | sol62-medium | 0.131 | 1.34 |
| 4 | sol62-high | 0.260 | 1.32 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.236
- sol61-low: +0.177
- sol62-medium: +0.060
- sol62-high: +0.017

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 50% | 100% | 71% | 14% | 0% | 0.111 | 0.28 | terra61-medium → sol61-low |
| $10–$30 | 45% | 100% | 97% | 73% | 1% | 0.208 | 0.78 | terra61-medium → sol62-medium → sol61-low |
| $30–$100 | 5% | 100% | 100% | 100% | 16% | 0.285 | 5.06 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 84% | 45% | 1% | 0.164 | 0.75 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 36% | 100% | 88% | 21% | 0% | 0.131 | 0.33 | terra61-medium → sol61-low |
| $10–$30 | 56% | 100% | 100% | 75% | 3% | 0.217 | 0.87 | terra61-medium → sol61-low → sol62-medium |
| $30–$100 | 8% | 100% | 100% | 100% | 22% | 0.300 | 5.02 | terra61-medium → sol62-medium → sol61-low |
| all | 100% | 100% | 96% | 58% | 3% | 0.193 | 1.01 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-medium | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 14% | 100% | 71% | 3% | 0% | 0.098 | 0.29 | terra61-medium → sol61-low |
| $10–$30 | 49% | 100% | 100% | 13% | 13% | 0.161 | 1.31 | terra61-medium → sol61-low |
| $30–$100 | 33% | 100% | 100% | 84% | 28% | 0.294 | 4.67 | terra61-medium → sol61-low → sol62-medium |
| $100– | 3% | 100% | 100% | 100% | 100% | 0.502 | 8.42 | terra61-medium → sol62-medium → sol62-high → sol61-low |
| all | 100% | 100% | 96% | 38% | 19% | 0.207 | 2.50 | |

Candidates the menu passed over: bookfinder ($0.081)

## Leave-one-out

Each book held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 90 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| cascade | 1.34 | — | 1.15 | 0.181 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 1.34 | +0.00 ± 0.00 | 1.15 | 0.181 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 1.34 | +0.00 ± 0.01 | 1.15 | 0.187 | 3% | 90 |
| greedy, ≤3 tiers | 1.35 | +0.02 ± 0.01 | 1.18 | 0.170 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 1.35 | +0.02 ± 0.01 | 1.18 | 0.170 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 1.35 | +0.02 ± 0.01 | 1.18 | 0.173 | 3% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 1.40 | +0.07 ± 0.02 | 1.15 | 0.252 | 100% | 90 |
| cascade, then BookFinder ceiling | 1.41 | +0.08 ± 0.01 | 1.15 | 0.262 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 1.42 | +0.08 ± 0.02 | 1.18 | 0.237 | 100% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 1.53 | +0.20 ± 0.21 | 1.39 | 0.144 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.53 | +0.20 ± 0.21 | 1.38 | 0.151 | 9% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 1.53 | +0.20 ± 0.08 | 1.35 | 0.186 | 6% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 1.54 | +0.20 ± 0.08 | 1.35 | 0.186 | 0% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 1.57 | +0.24 ± 0.13 | 1.37 | 0.204 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 1.58 | +0.24 ± 0.10 | 1.41 | 0.160 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 1.58 | +0.24 ± 0.10 | 1.41 | 0.166 | 7% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 1.59 | +0.25 ± 0.08 | 1.34 | 0.249 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.59 | +0.26 ± 0.21 | 1.36 | 0.234 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 1.64 | +0.30 ± 0.10 | 1.41 | 0.229 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium | 1.65 | +0.31 ± 0.13 | 1.45 | 0.192 | 10% | 90 |
| menu: sol61-low + sol62-medium | 1.65 | +0.32 ± 0.14 | 1.47 | 0.183 | 0% | 90 |
| menu: sol61-low + terra61-medium | 1.68 | +0.34 ± 0.23 | 1.58 | 0.101 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 1.68 | +0.35 ± 0.23 | 1.57 | 0.111 | 11% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 1.72 | +0.39 ± 0.13 | 1.48 | 0.248 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 1.73 | +0.39 ± 0.22 | 1.52 | 0.211 | 9% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 1.75 | +0.41 ± 0.23 | 1.57 | 0.183 | 100% | 90 |
| menu: terra61-medium + sol62-high | 1.78 | +0.44 ± 0.24 | 1.64 | 0.137 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 1.80 | +0.47 ± 0.22 | 1.54 | 0.269 | 100% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 1.81 | +0.48 ± 0.24 | 1.66 | 0.150 | 17% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 1.85 | +0.51 ± 0.24 | 1.64 | 0.207 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 1.87 | +0.54 ± 0.24 | 1.68 | 0.191 | 24% | 90 |
| menu: sol61-low + sol62-high | 1.90 | +0.57 ± 0.25 | 1.71 | 0.187 | 0% | 90 |
| BookFinder first, then sol61-low + sol62-high | 1.92 | +0.58 ± 0.24 | 1.67 | 0.241 | 100% | 90 |
| menu: terra61-medium | 2.02 | +0.68 ± 0.30 | 1.97 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 2.02 | +0.68 ± 0.30 | 1.97 | 0.048 | 0% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 2.03 | +0.70 ± 0.22 | 1.84 | 0.189 | 24% | 90 |
| menu: bookfinder + terra61-medium | 2.03 | +0.70 ± 0.29 | 1.96 | 0.071 | 27% | 90 |
| menu: sol62-medium + sol62-high | 2.07 | +0.73 ± 0.23 | 1.89 | 0.172 | 0% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 2.09 | +0.75 ± 0.22 | 1.84 | 0.246 | 100% | 90 |
| BookFinder first, then terra61-medium | 2.12 | +0.79 ± 0.29 | 1.99 | 0.130 | 100% | 90 |
| menu: bookfinder + sol61-low | 2.14 | +0.81 ± 0.26 | 2.05 | 0.094 | 40% | 90 |
| menu: bookfinder + sol62-high | 2.20 | +0.86 ± 0.23 | 1.92 | 0.271 | 12% | 90 |
| menu: bookfinder + sol62-medium | 2.20 | +0.86 ± 0.28 | 2.04 | 0.154 | 25% | 90 |
| menu: sol62-medium | 2.20 | +0.87 ± 0.28 | 2.07 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 2.20 | +0.87 ± 0.28 | 2.07 | 0.131 | 0% | 90 |
| menu: sol61-low | 2.20 | +0.87 ± 0.27 | 2.14 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.20 | +0.87 ± 0.27 | 2.14 | 0.063 | 0% | 90 |
| BookFinder first, then sol61-low | 2.21 | +0.87 ± 0.26 | 2.06 | 0.144 | 100% | 90 |
| BookFinder first, then sol62-medium | 2.25 | +0.92 ± 0.28 | 2.04 | 0.212 | 100% | 90 |
| BookFinder first, then sol62-high | 2.29 | +0.95 ± 0.23 | 1.94 | 0.341 | 100% | 90 |
| sol62-medium (raw) | 2.32 | +0.99 ± 0.35 | 2.19 | 0.131 | 0% | 90 |
| menu: sol62-high | 2.38 | +1.05 ± 0.32 | 2.12 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 2.38 | +1.05 ± 0.32 | 2.12 | 0.260 | 0% | 90 |
| sol62-high (raw) | 2.60 | +1.27 ± 0.35 | 2.34 | 0.260 | 0% | 90 |
| terra61-medium (raw) | 2.70 | +1.36 ± 0.56 | 2.65 | 0.048 | 0% | 90 |
| sol61-low (raw) | 3.27 | +1.93 ± 0.63 | 3.20 | 0.063 | 0% | 90 |
| fixed routing | 4.68 | +3.34 ± 0.68 | 4.57 | 0.105 | 84% | 90 |
| bookfinder alone (prior on a miss) | 7.14 | +5.80 ± 1.33 | 7.06 | 0.081 | 100% | 90 |
| menu: bookfinder | 7.14 | +5.80 ± 1.33 | 7.06 | 0.081 | 100% | 90 |
| prior only | 9.19 | +7.85 ± 1.45 | 9.19 | 0.000 | 0% | 90 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: sol61-low + sol62-high | 2.72 | — | 2.53 | 0.191 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-high | 2.73 | +0.01 ± 0.02 | 2.53 | 0.198 | 38% | 30 |
| BookFinder first, then sol61-low + sol62-high | 2.82 | +0.10 ± 0.05 | 2.57 | 0.247 | 100% | 30 |
| menu: sol62-high | 2.82 | +0.11 ± 0.16 | 2.58 | 0.244 | 0% | 30 |
| sol62-high (bias-corrected) | 2.82 | +0.11 ± 0.16 | 2.58 | 0.244 | 0% | 30 |
| menu: bookfinder + sol62-high | 2.84 | +0.12 ± 0.16 | 2.58 | 0.252 | 8% | 30 |
| cascade | 2.87 | +0.15 ± 0.23 | 2.68 | 0.183 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 2.87 | +0.15 ± 0.23 | 2.68 | 0.183 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 2.88 | +0.17 ± 0.23 | 2.68 | 0.198 | 4% | 30 |
| greedy, ≤3 tiers | 2.91 | +0.20 ± 0.25 | 2.75 | 0.167 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.91 | +0.20 ± 0.25 | 2.75 | 0.167 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.92 | +0.20 ± 0.25 | 2.74 | 0.173 | 5% | 30 |
| menu: bookfinder + sol61-low | 2.92 | +0.20 ± 0.23 | 2.81 | 0.106 | 60% | 30 |
| menu: sol61-low | 2.93 | +0.21 ± 0.23 | 2.87 | 0.062 | 0% | 30 |
| sol61-low (bias-corrected) | 2.93 | +0.21 ± 0.23 | 2.87 | 0.062 | 0% | 30 |
| menu: sol61-low + sol62-medium + sol62-high | 2.93 | +0.21 ± 0.24 | 2.72 | 0.210 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.94 | +0.22 ± 0.24 | 2.72 | 0.218 | 10% | 30 |
| terra61-high (bias-corrected) | 2.95 | +0.24 ± 0.31 | 2.87 | 0.083 | 0% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 2.95 | +0.24 ± 0.23 | 2.69 | 0.264 | 100% | 30 |
| cascade, then BookFinder ceiling | 2.96 | +0.24 ± 0.23 | 2.69 | 0.266 | 100% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.99 | +0.27 ± 0.25 | 2.75 | 0.236 | 100% | 30 |
| BookFinder first, then sol61-low | 2.99 | +0.28 ± 0.23 | 2.85 | 0.144 | 100% | 30 |
| BookFinder first, then sol62-high | 3.01 | +0.29 ± 0.20 | 2.68 | 0.326 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 3.05 | +0.33 ± 0.24 | 2.76 | 0.292 | 100% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 3.09 | +0.37 ± 0.26 | 2.89 | 0.203 | 10% | 30 |
| menu: terra61-medium + sol62-medium + sol62-high | 3.10 | +0.38 ± 0.26 | 2.89 | 0.207 | 0% | 30 |
| menu: sol61-low + sol62-medium | 3.11 | +0.39 ± 0.30 | 2.92 | 0.189 | 0% | 30 |
| menu: bookfinder + sol61-low + sol62-medium | 3.12 | +0.41 ± 0.30 | 2.93 | 0.198 | 10% | 30 |
| menu: terra61-medium + sol62-medium | 3.15 | +0.43 ± 0.29 | 2.98 | 0.167 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-medium | 3.16 | +0.44 ± 0.29 | 2.98 | 0.173 | 10% | 30 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 3.16 | +0.45 ± 0.26 | 2.89 | 0.277 | 100% | 30 |
| BookFinder first, then terra61-medium + sol62-medium | 3.23 | +0.51 ± 0.29 | 2.98 | 0.249 | 100% | 30 |
| BookFinder first, then sol61-low + sol62-medium | 3.23 | +0.52 ± 0.30 | 2.96 | 0.271 | 100% | 30 |
| sol62-high (raw) | 3.26 | +0.55 ± 0.36 | 3.02 | 0.244 | 0% | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 3.28 | +0.56 ± 0.59 | 3.12 | 0.164 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 3.28 | +0.57 ± 0.57 | 3.11 | 0.180 | 19% | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 3.35 | +0.64 ± 0.57 | 3.11 | 0.247 | 100% | 30 |
| menu: sol61-low + terra61-medium | 3.40 | +0.68 ± 0.62 | 3.29 | 0.106 | 0% | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 3.40 | +0.68 ± 0.61 | 3.28 | 0.120 | 16% | 30 |
| menu: bookfinder + sol62-medium + sol62-high | 3.44 | +0.72 ± 0.45 | 3.26 | 0.184 | 23% | 30 |
| BookFinder first, then sol61-low + terra61-medium | 3.47 | +0.75 ± 0.61 | 3.28 | 0.189 | 100% | 30 |
| menu: terra61-medium + sol62-high | 3.48 | +0.77 ± 0.57 | 3.35 | 0.134 | 0% | 30 |
| BookFinder first, then sol62-medium + sol62-high | 3.50 | +0.78 ± 0.45 | 3.26 | 0.241 | 100% | 30 |
| menu: sol62-medium + sol62-high | 3.50 | +0.78 ± 0.45 | 3.32 | 0.178 | 0% | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 3.50 | +0.79 ± 0.56 | 3.34 | 0.158 | 32% | 30 |
| menu: bookfinder + terra61-medium | 3.51 | +0.79 ± 0.61 | 3.43 | 0.082 | 40% | 30 |
| menu: terra61-medium | 3.51 | +0.80 ± 0.64 | 3.46 | 0.050 | 0% | 30 |
| terra61-medium (bias-corrected) | 3.51 | +0.80 ± 0.64 | 3.46 | 0.050 | 0% | 30 |
| BookFinder first, then terra61-medium + sol62-high | 3.53 | +0.81 ± 0.56 | 3.32 | 0.207 | 100% | 30 |
| BookFinder first, then terra61-medium | 3.54 | +0.82 ± 0.61 | 3.40 | 0.132 | 100% | 30 |
| astra62-high (bias-corrected) | 3.63 | +0.92 ± 0.54 | 3.21 | 0.425 | 0% | 30 |
| menu: sol62-medium | 3.65 | +0.93 ± 0.63 | 3.52 | 0.127 | 0% | 30 |
| sol62-medium (bias-corrected) | 3.65 | +0.93 ± 0.63 | 3.52 | 0.127 | 0% | 30 |
| menu: bookfinder + sol62-medium | 3.65 | +0.93 ± 0.63 | 3.50 | 0.150 | 26% | 30 |
| BookFinder first, then sol62-medium | 3.71 | +0.99 ± 0.63 | 3.50 | 0.209 | 100% | 30 |
| terra61-high (raw) | 3.90 | +1.19 ± 0.99 | 3.82 | 0.083 | 0% | 30 |
| luna6-low (bias-corrected) | 3.93 | +1.21 ± 0.62 | 3.91 | 0.023 | 0% | 30 |
| sol62-medium (raw) | 3.96 | +1.24 ± 0.91 | 3.83 | 0.127 | 0% | 30 |
| terra61-low (bias-corrected) | 4.02 | +1.30 ± 0.41 | 4.00 | 0.022 | 0% | 30 |
| haiku55-xhigh (bias-corrected) | 4.35 | +1.64 ± 0.79 | 4.28 | 0.068 | 0% | 30 |
| astra62-high (raw) | 4.39 | +1.67 ± 0.91 | 3.96 | 0.425 | 0% | 30 |
| sol61-low (raw) | 4.60 | +1.88 ± 0.92 | 4.54 | 0.062 | 0% | 30 |
| fixed routing | 4.73 | +2.01 ± 0.50 | 4.62 | 0.101 | 79% | 30 |
| terra61-medium (raw) | 4.81 | +2.09 ± 1.04 | 4.76 | 0.050 | 0% | 30 |
| haiku55-medium (bias-corrected) | 5.33 | +2.62 ± 1.16 | 5.31 | 0.023 | 0% | 30 |
| luna6-low (raw) | 5.38 | +2.66 ± 1.39 | 5.35 | 0.023 | 0% | 30 |
| haiku55-high (bias-corrected) | 5.51 | +2.79 ± 1.27 | 5.48 | 0.029 | 0% | 30 |
| haiku55-low (bias-corrected) | 5.83 | +3.12 ± 1.38 | 5.81 | 0.020 | 0% | 30 |
| bookfinder alone (prior on a miss) | 6.09 | +3.38 ± 1.66 | 6.01 | 0.082 | 100% | 30 |
| menu: bookfinder | 6.09 | +3.38 ± 1.66 | 6.01 | 0.082 | 100% | 30 |
| terra61-low (raw) | 6.55 | +3.83 ± 1.51 | 6.52 | 0.022 | 0% | 30 |
| haiku55-xhigh (raw) | 6.62 | +3.90 ± 1.61 | 6.55 | 0.068 | 0% | 30 |
| haiku55-high (raw) | 7.22 | +4.51 ± 2.51 | 7.19 | 0.029 | 0% | 30 |
| prior only | 8.11 | +5.40 ± 1.88 | 8.11 | 0.000 | 0% | 30 |
| haiku55-medium (raw) | 8.56 | +5.84 ± 2.23 | 8.53 | 0.023 | 0% | 30 |
| haiku55-low (raw) | 8.72 | +6.00 ± 2.01 | 8.70 | 0.020 | 0% | 30 |
| sonnet55-low (bias-corrected) | 9.42 | +6.71 ± 1.95 | 9.41 | 0.018 | 0% | 30 |
| sonnet55-low (raw) | 11.55 | +8.84 ± 2.97 | 11.53 | 0.018 | 0% | 30 |

### All 90 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | books |
|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-medium | 2.40 | — | 2.21 | 0.192 | 10% | 90 |
| menu: sol61-low + sol62-medium | 2.41 | +0.01 ± 0.02 | 2.22 | 0.183 | 0% | 90 |
| menu: terra61-medium + sol62-high | 2.42 | +0.02 ± 0.27 | 2.28 | 0.137 | 0% | 90 |
| menu: terra61-medium + sol62-medium | 2.44 | +0.04 ± 0.17 | 2.28 | 0.160 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium | 2.45 | +0.05 ± 0.17 | 2.29 | 0.166 | 7% | 90 |
| menu: bookfinder + sol62-high | 2.46 | +0.06 ± 0.29 | 2.19 | 0.271 | 12% | 90 |
| menu: sol62-medium | 2.48 | +0.08 ± 0.31 | 2.35 | 0.131 | 0% | 90 |
| sol62-medium (bias-corrected) | 2.48 | +0.08 ± 0.31 | 2.35 | 0.131 | 0% | 90 |
| menu: bookfinder + terra61-medium + sol62-high | 2.50 | +0.10 ± 0.26 | 2.35 | 0.150 | 17% | 90 |
| menu: bookfinder + sol62-medium | 2.51 | +0.11 ± 0.31 | 2.35 | 0.154 | 25% | 90 |
| BookFinder first, then sol61-low + sol62-medium | 2.52 | +0.12 ± 0.03 | 2.27 | 0.248 | 100% | 90 |
| menu: bookfinder + sol61-low + sol62-high | 2.52 | +0.12 ± 0.26 | 2.33 | 0.191 | 24% | 90 |
| menu: sol61-low + sol62-medium + sol62-high | 2.52 | +0.12 ± 0.13 | 2.32 | 0.204 | 0% | 90 |
| menu: sol61-low + sol62-high | 2.53 | +0.13 ± 0.26 | 2.34 | 0.187 | 0% | 90 |
| BookFinder first, then terra61-medium + sol62-high | 2.53 | +0.13 ± 0.26 | 2.32 | 0.207 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium | 2.53 | +0.13 ± 0.17 | 2.30 | 0.229 | 100% | 90 |
| menu: terra61-medium | 2.56 | +0.16 ± 0.33 | 2.51 | 0.048 | 0% | 90 |
| terra61-medium (bias-corrected) | 2.56 | +0.16 ± 0.33 | 2.51 | 0.048 | 0% | 90 |
| BookFinder first, then sol62-medium | 2.57 | +0.17 ± 0.31 | 2.35 | 0.212 | 100% | 90 |
| menu: bookfinder + sol62-medium + sol62-high | 2.58 | +0.18 ± 0.33 | 2.39 | 0.189 | 24% | 90 |
| BookFinder first, then sol61-low + sol62-high | 2.58 | +0.18 ± 0.26 | 2.34 | 0.241 | 100% | 90 |
| sol62-medium (raw) | 2.58 | +0.18 ± 0.36 | 2.45 | 0.131 | 0% | 90 |
| BookFinder first, then sol62-high | 2.59 | +0.19 ± 0.29 | 2.25 | 0.341 | 100% | 90 |
| menu: sol62-medium + sol62-high | 2.60 | +0.20 ± 0.32 | 2.43 | 0.172 | 0% | 90 |
| menu: bookfinder + terra61-medium | 2.61 | +0.21 ± 0.31 | 2.54 | 0.071 | 27% | 90 |
| menu: sol61-low + terra61-medium + sol62-high | 2.62 | +0.22 ± 0.32 | 2.48 | 0.144 | 0% | 90 |
| BookFinder first, then sol62-medium + sol62-high | 2.64 | +0.24 ± 0.33 | 2.40 | 0.246 | 100% | 90 |
| menu: sol62-high | 2.64 | +0.24 ± 0.31 | 2.38 | 0.260 | 0% | 90 |
| sol62-high (bias-corrected) | 2.64 | +0.24 ± 0.31 | 2.38 | 0.260 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 2.65 | +0.25 ± 0.32 | 2.50 | 0.151 | 9% | 90 |
| menu: bookfinder + terra61-medium + sol62-medium + sol62-high | 2.66 | +0.26 ± 0.17 | 2.47 | 0.186 | 6% | 90 |
| menu: sol61-low + terra61-medium | 2.67 | +0.27 ± 0.34 | 2.56 | 0.101 | 0% | 90 |
| menu: terra61-medium + sol62-medium + sol62-high | 2.68 | +0.28 ± 0.17 | 2.49 | 0.186 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium | 2.68 | +0.28 ± 0.34 | 2.57 | 0.111 | 11% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | 2.69 | +0.29 ± 0.27 | 2.51 | 0.173 | 3% | 90 |
| greedy, ≤3 tiers | 2.69 | +0.29 ± 0.27 | 2.52 | 0.170 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium | 2.69 | +0.29 ± 0.27 | 2.52 | 0.170 | 0% | 90 |
| menu: bookfinder + sol61-low | 2.70 | +0.30 ± 0.20 | 2.60 | 0.094 | 40% | 90 |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | 2.71 | +0.31 ± 0.29 | 2.50 | 0.211 | 9% | 90 |
| menu: sol61-low | 2.72 | +0.32 ± 0.20 | 2.66 | 0.063 | 0% | 90 |
| sol61-low (bias-corrected) | 2.72 | +0.32 ± 0.20 | 2.66 | 0.063 | 0% | 90 |
| BookFinder first, then terra61-medium | 2.72 | +0.32 ± 0.32 | 2.59 | 0.130 | 100% | 90 |
| BookFinder first, then terra61-medium + sol62-medium + sol62-high | 2.73 | +0.33 ± 0.16 | 2.48 | 0.249 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.76 | +0.36 ± 0.33 | 2.53 | 0.234 | 100% | 90 |
| BookFinder first, then sol61-low | 2.77 | +0.37 ± 0.20 | 2.63 | 0.144 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium | 2.82 | +0.42 ± 0.34 | 2.64 | 0.183 | 100% | 90 |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | 2.82 | +0.42 ± 0.29 | 2.55 | 0.269 | 100% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium | 2.82 | +0.42 ± 0.28 | 2.59 | 0.237 | 100% | 90 |
| sol62-high (raw) | 2.84 | +0.44 ± 0.32 | 2.58 | 0.260 | 0% | 90 |
| terra61-medium (raw) | 3.29 | +0.89 ± 0.58 | 3.24 | 0.048 | 0% | 90 |
| cascade | 3.55 | +1.15 ± 0.35 | 3.37 | 0.181 | 0% | 90 |
| menu: sol61-low + terra61-medium + sol62-medium + sol62-high | 3.55 | +1.15 ± 0.35 | 3.37 | 0.181 | 0% | 90 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium + sol62-high | 3.68 | +1.29 ± 0.39 | 3.50 | 0.187 | 3% | 90 |
| sol61-low (raw) | 3.81 | +1.41 ± 0.60 | 3.74 | 0.063 | 0% | 90 |
| BookFinder first, then sol61-low + terra61-medium + sol62-medium + sol62-high | 3.82 | +1.42 ± 0.40 | 3.57 | 0.252 | 100% | 90 |
| cascade, then BookFinder ceiling | 3.85 | +1.45 ± 0.39 | 3.58 | 0.262 | 100% | 90 |
| fixed routing | 4.95 | +2.55 ± 0.62 | 4.85 | 0.105 | 84% | 90 |
| bookfinder alone (prior on a miss) | 7.21 | +4.81 ± 1.19 | 7.13 | 0.081 | 100% | 90 |
| menu: bookfinder | 7.21 | +4.81 ± 1.19 | 7.13 | 0.081 | 100% | 90 |
| prior only | 9.19 | +6.79 ± 1.29 | 9.19 | 0.000 | 0% | 90 |

Tiers the greedy menu picked across the 90 folds: terra61-medium 90/90, sol61-low 90/90, sol62-medium 90/90, sol62-high 89/90

## Selection

All 46 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 2 of 46 qualify.

**Selected: menu: sol61-low + terra61-medium + sol62-high** (API 14.4¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium + sol62-high** | +0.20 ± 0.21 | +0.56 ± 0.59 | +0.22 ± 0.32 | 1.0 | 14.4 | yes |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.20 ± 0.21 | +0.57 ± 0.57 | +0.25 ± 0.32 | 1.0 | 15.1 | yes |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.26 ± 0.21 | +0.64 ± 0.57 | +0.36 ± 0.33 | 1.2 | 23.4 | no |
| menu: sol61-low + terra61-medium + sol62-medium | +0.02 ± 0.01 | +0.20 ± 0.25 | +0.29 ± 0.27 | 1.2 | 17.0 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-medium | +0.02 ± 0.01 | +0.20 ± 0.25 | +0.29 ± 0.27 | 1.3 | 17.3 | no |
| menu: sol61-low + terra61-medium | +0.34 ± 0.23 | +0.68 ± 0.62 | +0.27 ± 0.34 | 1.5 | 10.1 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.35 ± 0.23 | +0.68 ± 0.61 | +0.28 ± 0.34 | 1.5 | 11.1 | no |
| menu: bookfinder + sol61-low + sol62-medium + sol62-high | +0.39 ± 0.22 | +0.22 ± 0.24 | +0.31 ± 0.29 | 1.8 | 21.1 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.41 ± 0.23 | +0.75 ± 0.61 | +0.42 ± 0.34 | 1.8 | 18.3 | no |
| menu: terra61-medium + sol62-high | +0.44 ± 0.24 | +0.77 ± 0.57 | +0.02 ± 0.27 | 1.8 | 13.7 | no |
| menu: sol61-low + sol62-medium + sol62-high | +0.24 ± 0.13 | +0.21 ± 0.24 | +0.12 ± 0.13 | 1.9 | 20.4 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.48 ± 0.24 | +0.79 ± 0.56 | +0.10 ± 0.26 | 2.0 | 15.0 | no |
| BookFinder first, then sol61-low + sol62-medium + sol62-high | +0.47 ± 0.22 | +0.33 ± 0.24 | +0.42 ± 0.29 | 2.1 | 26.9 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.51 ± 0.24 | +0.81 ± 0.56 | +0.13 ± 0.26 | 2.1 | 20.7 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.54 ± 0.24 | +0.01 ± 0.02 | +0.12 ± 0.26 | 2.3 | 19.1 | no |
| menu: terra61-medium | +0.68 ± 0.30 | +0.80 ± 0.64 | +0.16 ± 0.33 | 2.3 | 4.8 | no |
| menu: sol61-low + sol62-high | +0.57 ± 0.25 | best | +0.13 ± 0.26 | 2.3 | 18.7 | no |
| menu: sol61-low + sol62-medium | +0.32 ± 0.14 | +0.39 ± 0.30 | +0.01 ± 0.02 | 2.3 | 18.3 | no |
| menu: bookfinder + terra61-medium | +0.70 ± 0.29 | +0.79 ± 0.61 | +0.21 ± 0.31 | 2.4 | 7.1 | no |
| BookFinder first, then sol61-low + sol62-high | +0.58 ± 0.24 | +0.10 ± 0.05 | +0.18 ± 0.26 | 2.4 | 24.1 | no |

## Leave-one-out paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.97 | terra61-medium | $2.00 | 0.00 | 0.080 |
| b02 | ISBN | $6.07 | $7.24 | terra61-medium → sol61-low → sol62-medium | $3.00 | 0.10 | 0.080 |
| b03 | modern | $8.49 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.38 | 0.080 |
| b04 | ISBN | $17 | $27 | terra61-medium → sol62-medium → sol61-low | $13 | 1.29 | 0.080 |
| b05 | modern | $11 | $7.71 | terra61-medium → sol61-low | $3.00 | 0.35 | 0.080 |
| b06 | ISBN | $23 | $28 | terra61-medium → sol62-medium → sol61-low | $14 | 3.15 | 0.065 |
| b07 | modern | $25 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 0.63 | 0.065 |
| b08 | pre-1950 | $60 | $68 | terra61-medium → sol61-low → sol62-medium | $64 | 5.17 | 0.505 |
| b09 | pre-1950 | $190 | $151 | terra61-medium → sol62-medium → sol61-low → sol62-high | $144 | 11.42 | 0.495 |
| b10 | pre-1950 | $600 | $220 | terra61-medium → sol62-medium → sol61-low → sol62-high | $210 | 38.45 | 0.485 |
| b11 | ISBN | $13 | $14 | terra61-medium → sol61-low | $7.00 | 0.37 | 0.048 |
| b12 | ISBN | $25 | $25 | terra61-medium → sol61-low → sol62-medium | $14 | 2.09 | 0.048 |
| b13 | modern | $25 | $17 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.47 | 0.205 |
| b14 | ISBN | $30 | $17 | terra61-medium → sol62-medium | $8.00 | 0.46 | 0.048 |
| b15 | ISBN | $50 | $13 | terra61-medium → sol62-medium → sol61-low | $6.00 | 0.30 | 0.048 |
| b16 | modern | $70 | $51 | terra61-medium → sol62-medium → sol61-low → sol62-high | $55 | 5.65 | 0.077 |
| b17 | modern | $82 | $42 | terra61-medium → sol61-low → sol62-medium | $38 | 3.87 | 0.077 |
| b18 | ISBN | $100 | $128 | terra61-medium → sol61-low → sol62-medium → sol62-high | $133 | 8.38 | 0.077 |
| b19 | modern | $119 | $40 | terra61-medium → sol62-medium → sol61-low | $40 | 2.37 | 0.077 |
| b20 | modern | $447 | $124 | terra61-medium → sol61-low → sol62-medium → sol62-high | $115 | 9.61 | 0.077 |
| b21 | pre-1950 | $9.38 | $12 | terra61-medium → sol61-low | $5.00 | 0.69 | 0.157 |
| b22 | pre-1950 | $20 | $20 | terra61-medium → sol61-low | $9.00 | 0.70 | 0.125 |
| b23 | pre-1950 | $23 | $19 | terra61-medium → sol61-low | $9.00 | 0.57 | 0.110 |
| b24 | pre-1950 | $25 | $16 | terra61-medium → sol61-low | $7.00 | 0.46 | 0.138 |
| b25 | pre-1950 | $35 | $29 | terra61-medium → sol61-low → sol62-medium → sol62-high | $14 | 7.01 | 0.238 |
| b26 | pre-1950 | $80 | $66 | terra61-medium → sol61-low → sol62-medium | $70 | 5.41 | 0.396 |
| b27 | pre-1950 | $100 | $38 | terra61-medium → sol62-medium → sol61-low | $39 | 2.42 | 0.155 |
| b28 | pre-1950 | $112 | $61 | terra61-medium → sol62-medium → sol61-low | $69 | 5.05 | 0.440 |
| b29 | pre-1950 | $300 | $44 | terra61-medium → sol61-low → sol62-medium | $43 | 3.11 | 0.505 |
| b30 | pre-1950 | $530 | $1,072 | terra61-medium → sol62-high → sol61-low → sol62-medium | $1,113 | 67.80 | 0.694 |
| b31 | ISBN | $4.89 | $4.72 | terra61-medium | $2.00 | 0.02 | 0.052 |
| b32 | ISBN | $2.51 | $5.70 | terra61-medium | $2.00 | 0.23 | 0.052 |
| b33 | modern | $8.78 | $12 | terra61-medium → sol61-low → sol62-medium | $6.00 | 0.70 | 0.052 |
| b34 | ISBN | $8.42 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.15 | 0.052 |
| b35 | modern | $7.00 | $8.10 | terra61-medium → sol61-low | $3.00 | 0.59 | 0.052 |
| b36 | ISBN | $7.97 | $6.07 | terra61-medium → sol61-low → sol62-medium | $2.00 | 0.51 | 0.109 |
| b37 | ISBN | $11 | $20 | terra61-medium → sol62-medium → sol61-low | $10 | 0.79 | 0.109 |
| b38 | modern | $10 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.13 | 0.239 |
| b39 | modern | $11 | $23 | terra61-medium → sol61-low → sol62-medium | $11 | 0.78 | 0.109 |
| b40 | modern | $12 | $16 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.70 | 0.109 |
| b41 | ISBN | $15 | $14 | terra61-medium → sol61-low | $6.00 | 0.77 | 0.101 |
| b42 | modern | $15 | $8.31 | sol61-low → terra61-medium | $4.00 | 0.33 | 0.101 |
| b43 | modern | $40 | $26 | terra61-medium → sol61-low → sol62-medium | $13 | 1.74 | 0.101 |
| b44 | modern | $36 | $35 | terra61-medium → sol62-medium → sol61-low | $36 | 3.49 | 0.101 |
| b45 | ISBN | $25 | $17 | terra61-medium → sol61-low → sol62-medium | $8.00 | 0.58 | 0.101 |
| b46 | modern | $24 | $24 | terra61-medium → sol61-low → sol62-medium | $12 | 1.01 | 0.058 |
| b47 | ISBN | $45 | $34 | terra61-medium → sol62-medium → sol61-low | $35 | 3.86 | 0.058 |
| b48 | modern | $52 | $11 | terra61-medium → sol61-low → sol62-medium | $5.00 | 0.34 | 0.058 |
| b49 | modern | $52 | $28 | terra61-medium → sol62-medium → sol61-low | $13 | 4.26 | 0.058 |
| b50 | modern | $95 | $68 | sol61-low → sol62-medium → terra61-medium | $61 | 5.11 | 0.058 |
| b51 | modern | $89 | $37 | terra61-medium → sol62-medium → sol61-low | $35 | 3.31 | 0.074 |
| b52 | modern | $85 | $49 | terra61-medium → sol61-low → sol62-medium | $49 | 3.46 | 0.074 |
| b53 | ISBN | $51 | $44 | terra61-medium → sol61-low → sol62-medium | $46 | 3.48 | 0.074 |
| b54 | modern | $60 | $25 | terra61-medium → sol61-low → sol62-medium | $12 | 1.38 | 0.074 |
| b55 | modern | $89 | $115 | terra61-medium → sol62-medium → sol62-high → sol61-low | $116 | 8.41 | 0.074 |
| b56 | modern | $96 | $36 | terra61-medium → sol62-medium → sol61-low | $36 | 2.91 | 0.118 |
| b57 | modern | $50 | $38 | terra61-medium → sol62-medium → sol61-low | $35 | 3.01 | 0.227 |
| b58 | modern | $59 | $55 | terra61-medium → sol62-medium → sol61-low | $61 | 5.38 | 0.118 |
| b59 | modern | $150 | $82 | terra61-medium → sol61-low → sol62-medium | $81 | 5.90 | 0.559 |
| b60 | ISBN | $150 | $121 | terra61-medium → sol62-medium → sol62-high → sol61-low | $122 | 8.61 | 0.118 |
| b61 | modern | $110 | $23 | terra61-medium → sol61-low → sol62-medium | $10 | 1.13 | 0.049 |
| b62 | ISBN | $168 | $151 | terra61-medium → sol62-medium → sol61-low → sol62-high | $149 | 10.13 | 0.049 |
| b63 | modern | $110 | $40 | terra61-medium → sol61-low → sol62-medium | $43 | 3.70 | 0.049 |
| b64 | modern | $168 | $115 | sol61-low → sol62-medium → terra61-medium → sol62-high | $113 | 8.04 | 0.049 |
| b65 | modern | $250 | $55 | terra61-medium → sol62-medium → sol61-low | $52 | 4.20 | 0.049 |
| b66 | pre-1950 | $18 | $15 | terra61-medium → sol61-low | $7.00 | 0.48 | 0.138 |
| b67 | pre-1950 | $12 | $15 | terra61-medium → sol61-low | $8.00 | 0.95 | 0.110 |
| b68 | pre-1950 | $40 | $26 | terra61-medium → sol61-low | $12 | 1.90 | 0.136 |
| b69 | pre-1950 | $20 | $9.78 | terra61-medium → sol61-low | $4.00 | 0.49 | 0.197 |
| b70 | pre-1950 | $50 | $41 | terra61-medium → sol61-low → sol62-high | $46 | 3.79 | 0.543 |
| b71 | pre-1950 | $90 | $60 | terra61-medium → sol61-low → sol62-medium | $62 | 4.40 | 0.354 |
| b72 | pre-1950 | $50 | $51 | terra61-medium → sol61-low → sol62-medium | $51 | 3.69 | 0.435 |
| b73 | pre-1950 | $55 | $68 | terra61-medium → sol61-low → sol62-medium | $71 | 5.32 | 0.561 |
| b74 | pre-1950 | $50 | $49 | terra61-medium → sol61-low → sol62-medium | $49 | 3.50 | 0.464 |
| b75 | pre-1950 | $82 | $20 | terra61-medium → sol61-low | $9.00 | 0.84 | 0.171 |
| b76 | pre-1950 | $50 | $45 | terra61-medium → sol62-medium → sol61-low | $43 | 3.93 | 0.349 |
| b77 | pre-1950 | $70 | $153 | terra61-medium → sol61-low → sol62-medium → sol62-high | $165 | 10.95 | 0.418 |
| b78 | pre-1950 | $100 | $71 | terra61-medium → sol62-medium → sol61-low | $74 | 5.31 | 0.574 |
| b79 | pre-1950 | $126 | $86 | terra61-medium → sol61-low → sol62-medium → sol62-high | $85 | 6.63 | 0.378 |
| b80 | pre-1950 | $180 | $142 | terra61-medium → sol61-low → sol62-medium → sol62-high | $146 | 10.29 | 0.351 |
| b81 | pre-1950 | $200 | $215 | terra61-medium → sol62-high → sol61-low → sol62-medium | $226 | 16.70 | 0.486 |
| b82 | pre-1950 | $160 | $137 | terra61-medium → sol62-high → sol61-low → sol62-medium | $140 | 9.95 | 0.306 |
| b83 | pre-1950 | $190 | $180 | terra61-medium → sol61-low → sol62-high → sol62-medium | $182 | 13.10 | 0.618 |
| b84 | pre-1950 | $200 | $116 | terra61-medium → sol61-low → sol62-medium → sol62-high | $118 | 8.51 | 0.435 |
| b85 | pre-1950 | $125 | $82 | terra61-medium → sol61-low → sol62-medium → sol62-high | $84 | 5.95 | 0.357 |
| b86 | pre-1950 | $100 | $57 | terra61-medium → sol61-low → sol62-medium | $57 | 4.10 | 0.422 |
| b87 | pre-1950 | $200 | $56 | terra61-medium → sol61-low → sol62-medium | $57 | 3.99 | 0.469 |
| b88 | pre-1950 | $250 | $185 | terra61-medium → sol62-high → sol62-medium → sol61-low | $187 | 13.40 | 0.631 |
| b89 | pre-1950 | $325 | $280 | terra61-medium → sol62-high → sol61-low → sol62-medium | $287 | 20.43 | 0.317 |
| b90 | pre-1950 | $1,000 | $524 | terra61-medium → sol61-low → sol62-high → sol62-medium | $524 | 38.54 | 0.551 |
