# Cascade policy from 250 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `flat` (mismatch share 0.02). Within-family error correlation ρ = 0.45. Mean LLM bias ×5.52. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $0.96 | $0.88–$1.05 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $1.38 | $1.26–$1.51 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $1.41 | $1.28–$1.56 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $5.09 | $4.66–$5.56 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $1.38 | $1.25–$1.53 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $5.29 | $4.84–$5.77 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $4.11 | $3.72–$4.55 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $12 | $11–$13 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $27 | $24–$30 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $38 | $35–$43 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $2.72 | $2.49–$2.97 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $4.90 | $4.49–$5.35 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $3.04 | $2.75–$3.36 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $3.28 | $3.00–$3.58 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $2.46 | $2.25–$2.68 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $9.30 | $8.41–$10 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $7.61 | $6.88–$8.41 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $25 | $23–$27 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $7.42 | $6.71–$8.21 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $23 | $21–$25 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $2.20 | $1.96–$2.43 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $3.54 | $3.16–$3.91 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $3.32 | $2.97–$3.67 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $2.82 | $2.52–$3.12 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $5.16 | $4.66–$5.77 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $12 | $10–$13 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $6.63 | $5.99–$7.33 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $11 | $9.54–$12 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $7.90 | $7.15–$8.74 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $190 | $171–$212 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $0.90 | $0.81–$1.00 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $1.09 | $0.97–$1.20 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $2.28 | $2.01–$2.58 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $1.38 | $1.25–$1.53 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $1.51 | $1.33–$1.71 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $1.16 | $1.03–$1.28 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $3.86 | $3.49–$4.27 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $1.20 | $1.06–$1.36 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $4.11 | $3.63–$4.66 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $2.89 | $2.52–$3.28 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $2.75 | $2.46–$3.04 |
| b42 | Egon Schiele | modern | $15 | $24 | $1.41 | $1.25–$1.62 |
| b43 | Modern Painting | modern | $40 | $22 | $4.84 | $4.27–$5.49 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $6.55 | $5.77–$7.42 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $3.16 | $2.82–$3.49 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $4.22 | $3.72–$4.84 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $6.55 | $5.85–$7.24 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $2.06 | $1.82–$2.34 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $5.09 | $4.49–$5.77 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $12 | $11–$14 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $6.46 | $5.70–$7.42 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $8.96 | $7.90–$10 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $8.52 | $7.71–$9.54 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $4.27 | $3.86–$4.66 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $21 | $19–$24 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $6.80 | $5.99–$7.80 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $6.23 | $5.49–$7.15 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $11 | $9.66–$13 |
| b59 | Night Walk | modern | $150 | — | $15 | $13–$17 |
| b60 | Moonlight | ISBN | $150 | $49 | $24 | $21–$26 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $4.11 | $3.63–$4.72 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $29 | $26–$32 |
| b63 | the Double Helix | modern | $110 | $9.91 | $7.71 | $6.80–$8.74 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $22 | $19–$24 |
| b65 | a President's Odyssey | modern | $250 | $11 | $9.91 | $8.74–$11 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $2.58 | $2.28–$2.93 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $2.62 | $2.31–$2.97 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $4.55 | $4.01–$5.22 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $1.73 | $1.53–$1.96 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $7.42 | $6.55–$8.41 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $11 | $9.42–$12 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $8.96 | $7.90–$10 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $12 | $11–$14 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $8.85 | $7.80–$10 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $3.58 | $3.16–$4.06 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $7.80 | $6.88–$8.85 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $28 | $24–$31 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $12 | $11–$14 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $15 | $13–$17 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $25 | $22–$29 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $38 | $34–$44 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $24 | $22–$28 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $32 | $28–$36 |
| b84 | Katooticut | pre-1950 | $200 | — | $21 | $18–$24 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $15 | $13–$17 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $9.78 | $8.63–$11 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $10 | $9.07–$12 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $32 | $28–$36 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $49 | $44–$56 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $91 | $81–$104 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $0.85 | $0.74–$0.97 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $1.30 | $1.13–$1.49 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $0.97 | $0.85–$1.11 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $1.16 | $1.01–$1.33 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $1.22 | $1.06–$1.40 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $1.84 | $1.60–$2.11 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $1.53 | $1.33–$1.75 |
| b98 | Over China | ISBN | $8.96 | $11 | $2.37 | $2.06–$2.72 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $0.69 | $0.60–$0.79 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $1.41 | $1.23–$1.62 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $1.33 | $1.16–$1.53 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $2.40 | $2.09–$2.75 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $2.40 | $2.09–$2.75 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $1.49 | $1.30–$1.71 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $1.47 | $1.28–$1.69 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $1.84 | $1.60–$2.11 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $3.24 | $2.82–$3.72 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $1.86 | $1.62–$2.14 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $3.63 | $3.24–$4.06 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $3.32 | $2.89–$3.81 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $4.01 | $3.58–$4.43 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $1.43 | $1.25–$1.64 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $3.41 | $2.97–$3.91 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $4.22 | $3.77–$4.72 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $2.34 | $2.01–$2.68 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $1.53 | $1.33–$1.75 |
| b117 | The Louvre | ISBN | $13 | $40 | $1.71 | $1.53–$1.91 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $2.75 | $2.40–$3.16 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $3.04 | $2.65–$3.49 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $2.22 | $1.94–$2.55 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $2.22 | $1.94–$2.55 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $12 | $11–$13 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $5.63 | $5.03–$6.30 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $7.80 | $6.97–$8.74 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $4.38 | $3.91–$4.90 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $3.77 | $3.36–$4.22 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $6.97 | $6.23–$7.80 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $5.56 | $5.03–$6.23 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $4.43 | $3.96–$4.97 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $1.11 | $0.97–$1.28 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $5.49 | $4.90–$6.15 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $2.06 | $1.84–$2.31 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $3.81 | $3.45–$4.27 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $3.16 | $2.82–$3.49 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $1.58 | $1.41–$1.75 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $5.09 | $4.55–$5.70 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $4.72 | $4.27–$5.29 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $29 | $26–$33 |
| b139 | Giving | ISBN | $85 | $3.85 | $14 | $13–$16 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $8.74 | $7.80–$9.78 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $8.21 | $7.33–$9.19 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $4.43 | $3.96–$4.90 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $1.19 | $1.00–$1.43 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $1.01 | $0.85–$1.22 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $1.02 | $0.85–$1.22 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $1.91 | $1.58–$2.31 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $1.31 | $1.09–$1.58 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $1.47 | $1.22–$1.75 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $2.89 | $2.46–$3.41 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $2.93 | $2.43–$3.49 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $1.69 | $1.40–$2.01 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $0.60 | $0.50–$0.72 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $2.58 | $2.14–$3.12 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $1.09 | $0.90–$1.30 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $1.38 | $1.19–$1.62 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $3.67 | $3.16–$4.32 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $1.53 | $1.26–$1.84 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $7.24 | $6.23–$8.52 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $2.58 | $2.14–$3.08 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $1.99 | $1.67–$2.40 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $2.28 | $1.94–$2.68 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $1.30 | $1.09–$1.56 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $4.27 | $3.63–$4.97 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $1.62 | $1.36–$1.96 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $1.28 | $1.07–$1.54 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $4.43 | $3.81–$5.22 |
| b167 | Great Maps | modern | $13 | $10 | $2.37 | $1.99–$2.86 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $1.60 | $1.33–$1.91 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $4.72 | $4.06–$5.56 |
| b170 | the English Language | modern | $12 | $12 | $2.65 | $2.22–$3.20 |
| b171 | the Castle | modern | $17 | $17 | $4.01 | $3.45–$4.72 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $3.72 | $3.20–$4.38 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $1.89 | $1.56–$2.28 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $1.84 | $1.54–$2.22 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $2.04 | $1.69–$2.43 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $5.63 | $4.78–$6.55 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $4.49 | $3.81–$5.22 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $6.38 | $5.42–$7.42 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $4.01 | $3.45–$4.72 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $3.77 | $3.24–$4.43 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $3.45 | $2.97–$4.06 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $8.21 | $6.97–$9.66 |
| b183 | Degas | modern | $23 | $14 | $3.16 | $2.68–$3.72 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $2.43 | $2.06–$2.86 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $1.86 | $1.58–$2.20 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $1.69 | $1.45–$1.99 |
| b187 | Joe Zucker | modern | $45 | $57 | $6.23 | $5.35–$7.33 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $5.22 | $4.43–$6.07 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $7.33 | $6.30–$8.63 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $8.96 | $7.71–$11 |
| b191 | History of Cartography | modern | $35 | $24 | $4.66 | $3.96–$5.49 |
| b192 | Persian Painting | modern | $30 | $17 | $2.93 | $2.49–$3.45 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $5.22 | $4.55–$5.85 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $2.93 | $2.49–$3.41 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $3.28 | $2.82–$3.86 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $1.96 | $1.67–$2.28 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $3.86 | $3.28–$4.49 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $3.96 | $3.36–$4.61 |
| b199 | The French Café | modern | $27 | $27 | $2.25 | $1.91–$2.65 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $9.91 | $8.52–$12 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $8.74 | $7.42–$10 |
| b202 | Lost Girls | modern | $66 | $37 | $14 | $12–$16 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $2.75 | $2.34–$3.20 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $8.31 | $7.06–$9.66 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $5.85 | $4.97–$6.80 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $7.80 | $6.63–$9.07 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $3.49 | $2.97–$4.06 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $11 | $9.30–$13 |
| b209 | Francis Bacon | modern | $240 | $160 | $44 | $38–$51 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $4.22 | $3.67–$4.78 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $4.17 | $3.63–$4.72 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $3.63 | $3.16–$4.11 |
| b213 | Digte | pre-1950 | $11 | — | $2.20 | $1.89–$2.55 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $2.79 | $2.43–$3.16 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $7.42 | $6.46–$8.52 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $2.34 | $2.04–$2.65 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $2.89 | $2.52–$3.28 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $4.66 | $4.06–$5.29 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $2.04 | $1.80–$2.34 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $3.49 | $3.04–$3.96 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $5.09 | $4.43–$5.77 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $5.16 | $4.49–$5.85 |
| b223 | Historic Houses of Early America | pre-1950 | $35 | $12 | $3.32 | $2.89–$3.77 |
| b224 | Many Inventions | pre-1950 | $28 | $50 | $1.94 | $1.69–$2.20 |
| b225 | Shakespeare's Comedy of the Merchant of  | pre-1950 | $20 | — | $2.89 | $2.49–$3.36 |
| b226 | Charles Auchester: a memorial | pre-1950 | $30 | — | $5.63 | $4.97–$6.46 |
| b227 | Michelangelo Architetto | pre-1950 | $45 | $45 | $7.06 | $6.23–$8.10 |
| b228 | Old Goriot | pre-1950 | $35 | $41 | $3.16 | $2.79–$3.63 |
| b229 | the Ocean of Theosophy | pre-1950 | $35 | $58 | $2.17 | $1.91–$2.49 |
| b230 | Charles H. Taylor: builder of the Boston | pre-1950 | $25 | $29 | $4.38 | $3.81–$4.97 |
| b231 | Practical Paper-making: a manual for pap | pre-1950 | $40 | — | $6.71 | $5.85–$7.61 |
| b232 | Printing of To-day: An Illustrated Surve | pre-1950 | $45 | $35 | $5.70 | $4.97–$6.55 |
| b233 | Stanley Gibbons Monthly Journal, vol. XV | pre-1950 | $45 | — | $7.80 | $6.80–$8.85 |
| b234 | Journalism in California: by John P. You | pre-1950 | $40 | $18 | $4.78 | $4.17–$5.42 |
| b235 | the Works of Virgil | pre-1950 | $20 | — | $3.67 | $3.24–$4.22 |
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $5.29 | $4.66–$6.07 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $4.27 | $3.72–$4.84 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $5.85 | $5.16–$6.71 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $5.42 | $4.72–$6.15 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $4.01 | $3.54–$4.61 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $8.74 | $7.61–$9.91 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $4.66 | $4.06–$5.29 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $5.99 | $5.29–$6.88 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $20 | $17–$22 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $4.66 | $4.06–$5.29 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $5.63 | $4.90–$6.38 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $11 | $9.42–$12 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $6.80 | $5.99–$7.80 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $7.61 | $6.71–$8.74 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $6.80 | $5.99–$7.80 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×5.24 | 5/216 |
| Good+ without shipping (v2) | 216 | ×3.36 | 13/216 |
| Good+ without shipping (round 1) | 7 | ×3.51 | 0/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×4.94 | 5/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×5.26; tightest b54 ×0.93, b193 ×0.99, b65 ×1.16, b63 ×1.29.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 3 of 216.
- b30 My Travels in Europe and America, 1893: consensus $190 vs ceiling $28 (×6.78); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $14 vs ceiling $3.85 (×3.70); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $8.21 vs ceiling $4.17 (×1.97); P(the listing is a mismatch) = 1.00

Learned share of mismatched ceilings: 0.02. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | **×6.26** | 0.32 | +0.04 | +0.3 | -0.05 | -1.0 | 2.2 |
| haiku55-low | **×6.23** | 0.49 | +0.05 | +0.3 | -0.14 | -1.8 | 1.9 |
| terra61-low | **×5.70** | 0.31 | -0.04 | -0.3 | -0.01 | -0.3 | 1.3 |
| sonnet55-low | **×4.67** | 0.76 | -0.17 | -0.6 | -0.45 | **-3.8** | 0.1 |
| haiku55-medium | **×6.15** | 0.41 | -0.11 | -0.8 | -0.14 | **-2.2** | 2.1 |
| sol61-low | **×5.53** | 0.21 | +0.12 | **+4.1** | +0.02 | +1.6 | 2.4 |
| terra61-medium | **×5.61** | 0.19 | +0.09 | **+3.7** | +0.04 | **+3.4** | 2.8 |
| haiku55-high | **×5.99** | 0.38 | -0.00 | -0.0 | -0.05 | -0.8 | 2.9 |
| terra61-high | **×5.55** | 0.26 | +0.24 | **+2.5** | +0.07 | +1.7 | 5.1 |
| haiku55-xhigh | **×6.04** | 0.35 | -0.07 | -0.6 | -0.05 | -0.9 | 5.6 |
| sol62-medium | **×4.88** | 0.18 | +0.04 | +1.1 | +0.04 | **+2.4** | 5.8 |
| sol62-high | **×4.92** | 0.22 | +0.12 | **+3.6** | +0.04 | **+2.3** | 10.0 |
| astra62-high | **×4.57** | 0.24 | +0.18 | **+2.1** | +0.12 | **+3.2** | 7.0 |
| bf1_good | **×3.01** | 0.63 | +nan | +nan | +0.33 | +1.3 | — |
| reference | **×6.57** | 0.52 | +0.15 | **+2.2** | -0.01 | -0.2 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b146 ×1.46; b153 ×1.46; b173 ×1.46; b147 ×1.46; b157 ×1.46

**Flags**

- values sit well below the typical ceiling (median ×5.26): the tightest listings, not the typical one, are setting the scale
- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $190)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $14)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $8.21)
- luna6-low is biased ×6.26
- haiku55-low is biased ×6.23
- terra61-low is biased ×5.70
- sonnet55-low is biased ×4.67
- sonnet55-low's error drifts with value (slope -0.45, z -3.8)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium is biased ×6.15
- haiku55-medium's error drifts with value (slope -0.14, z -2.2)
- sol61-low is biased ×5.53
- sol61-low errs differently on pre-1950 books (+0.12 log, z +4.1)
- terra61-medium is biased ×5.61
- terra61-medium errs differently on pre-1950 books (+0.09 log, z +3.7)
- terra61-medium's error drifts with value (slope +0.04, z +3.4)
- haiku55-high is biased ×5.99
- terra61-high is biased ×5.55
- terra61-high errs differently on pre-1950 books (+0.24 log, z +2.5)
- haiku55-xhigh is biased ×6.04
- sol62-medium is biased ×4.88
- sol62-medium's error drifts with value (slope +0.04, z +2.4)
- sol62-high is biased ×4.92
- sol62-high errs differently on pre-1950 books (+0.12 log, z +3.6)
- sol62-high's error drifts with value (slope +0.04, z +2.3)
- astra62-high is biased ×4.57
- astra62-high errs differently on pre-1950 books (+0.18 log, z +2.1)
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- bf1_good is biased ×3.01
- reference is biased ×6.57
- reference errs differently on pre-1950 books (+0.15 log, z +2.2)

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950, no ISBN (79) | pooled |
|---|---|---|---|---|
| sol61-low | ×5.32, σ 0.16 | ×5.36, σ 0.23 | ×5.94, σ 0.18 | ×5.53, σ 0.21 |
| terra61-medium | ×5.40, σ 0.16 | ×5.51, σ 0.20 | ×5.95, σ 0.18 | ×5.61, σ 0.19 |
| sol62-high | ×4.74, σ 0.15 | ×4.72, σ 0.24 | ×5.25, σ 0.20 | ×4.92, σ 0.22 |
| value prior (median, spread) | $2, ×1.9 | $2, ×2.0 | $5, ×2.1 | |

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 95% of ISBN books, 89% of no ISBN, 1950+ or undated books, 69% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 0.51 |
| 1 | terra61-medium | 0.048 | 0.21 |
| 2 | sol61-low | 0.062 | 0.18 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.048
- sol61-low: +0.022

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|
| $0.00–$10 | 100% | 100% | 9% | 0.054 | 0.04 | terra61-medium |
| $10–$30 | 0% | 100% | 100% | 0.110 | 0.56 | terra61-medium → sol61-low |
| all | 100% | 100% | 10% | 0.054 | 0.04 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|
| $0.00–$10 | 98% | 100% | 19% | 0.060 | 0.10 | terra61-medium |
| $10–$30 | 2% | 100% | 100% | 0.110 | 0.83 | terra61-medium → sol61-low |
| all | 100% | 100% | 20% | 0.061 | 0.11 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|
| $0.00–$10 | 85% | 100% | 45% | 0.076 | 0.19 | terra61-medium |
| $10–$30 | 15% | 100% | 99% | 0.110 | 0.84 | terra61-medium → sol61-low |
| $30–$100 | 1% | 100% | 100% | 0.110 | 8.24 | terra61-medium → sol61-low |
| all | 100% | 100% | 53% | 0.081 | 0.33 | |

Candidates the menu passed over: sol62-high ($0.256)

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| cascade | 0.26 | — | 0.20 | 0.062 | 0% |  | 250 |
| greedy, ≤3 tiers | 0.26 | +0.00 ± 0.00 | 0.20 | 0.062 | 0% |  | 250 |
| menu: sol61-low + terra61-medium | 0.26 | +0.00 ± 0.00 | 0.20 | 0.062 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 0.26 | +0.00 ± 0.01 | 0.20 | 0.066 | 0% |  | 250 |
| menu: terra61-medium + sol62-high | 0.31 | +0.05 ± 0.02 | 0.26 | 0.054 | 0% |  | 250 |
| menu: sol61-low + sol62-high | 0.32 | +0.05 ± 0.02 | 0.25 | 0.069 | 0% |  | 250 |
| cascade, then BookFinder ceiling | 0.33 | +0.07 ± 0.00 | 0.20 | 0.134 | 100% |  | 250 |
| menu: terra61-medium | 0.34 | +0.08 ± 0.02 | 0.29 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 0.34 | +0.08 ± 0.02 | 0.29 | 0.048 | 0% |  | 250 |
| menu: sol61-low | 0.36 | +0.10 ± 0.03 | 0.30 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 0.36 | +0.10 ± 0.03 | 0.30 | 0.062 | 0% |  | 250 |
| menu: sol62-high | 0.58 | +0.32 ± 0.06 | 0.52 | 0.065 | 0% | 6 | 250 |
| prior only | 0.94 | +0.68 ± 0.16 | 0.94 | 0.000 | 0% |  | 250 |
| bookfinder alone (prior on a miss) | 1.01 | +0.75 ± 0.16 | 0.94 | 0.072 | 100% |  | 250 |
| fixed routing | 9.27 | +9.03 ± 1.50 | 9.18 | 0.083 | 93% |  | 202 |
| sol61-low (raw) | 13.03 | +12.76 ± 1.32 | 12.96 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 13.16 | +12.90 ± 1.27 | 13.11 | 0.048 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| cascade | 0.29 | — | 0.24 | 0.058 | 0% |  | 30 |
| greedy, ≤3 tiers | 0.29 | +0.00 ± 0.00 | 0.24 | 0.058 | 0% |  | 30 |
| menu: sol61-low + terra61-medium | 0.29 | +0.00 ± 0.00 | 0.24 | 0.058 | 0% |  | 30 |
| menu: sol61-low | 0.30 | +0.01 ± 0.07 | 0.24 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 0.30 | +0.01 ± 0.07 | 0.24 | 0.060 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 0.31 | +0.01 ± 0.01 | 0.25 | 0.061 | 0% |  | 30 |
| menu: sol61-low + sol62-high | 0.33 | +0.03 ± 0.07 | 0.26 | 0.066 | 0% |  | 30 |
| menu: terra61-medium | 0.34 | +0.04 ± 0.07 | 0.29 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 0.34 | +0.04 ± 0.07 | 0.29 | 0.048 | 0% |  | 30 |
| menu: terra61-medium + sol62-high | 0.35 | +0.06 ± 0.07 | 0.30 | 0.054 | 0% |  | 30 |
| terra61-low (bias-corrected) | 0.37 | +0.07 ± 0.08 | 0.35 | 0.022 | 0% |  | 30 |
| cascade, then BookFinder ceiling | 0.38 | +0.08 ± 0.00 | 0.24 | 0.140 | 100% |  | 30 |
| terra61-high (bias-corrected) | 0.39 | +0.09 ± 0.08 | 0.30 | 0.083 | 0% |  | 30 |
| luna6-low (bias-corrected) | 0.40 | +0.11 ± 0.11 | 0.38 | 0.023 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 0.40 | +0.11 ± 0.08 | 0.33 | 0.066 | 0% |  | 30 |
| menu: sol62-high | 0.49 | +0.19 ± 0.09 | 0.37 | 0.120 | 0% |  | 30 |
| sol62-high (bias-corrected) | 0.49 | +0.19 ± 0.07 | 0.24 | 0.244 | 0% |  | 30 |
| sol62-medium (bias-corrected) | 0.49 | +0.19 ± 0.12 | 0.36 | 0.125 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 0.49 | +0.20 ± 0.13 | 0.46 | 0.030 | 0% |  | 30 |
| haiku55-medium (bias-corrected) | 0.50 | +0.21 ± 0.16 | 0.48 | 0.023 | 0% |  | 30 |
| haiku55-low (bias-corrected) | 0.67 | +0.38 ± 0.23 | 0.65 | 0.020 | 0% |  | 30 |
| astra62-high (bias-corrected) | 0.76 | +0.46 ± 0.11 | 0.33 | 0.423 | 0% |  | 30 |
| prior only | 0.80 | +0.51 ± 0.27 | 0.80 | 0.000 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 0.88 | +0.58 ± 0.27 | 0.86 | 0.017 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 0.88 | +0.59 ± 0.27 | 0.80 | 0.081 | 100% |  | 30 |
| fixed routing | 6.84 | +6.55 ± 2.42 | 6.74 | 0.104 | 83% |  | 30 |
| sol62-medium (raw) | 8.73 | +8.43 ± 2.91 | 8.60 | 0.125 | 0% |  | 30 |
| sol62-high (raw) | 8.94 | +8.64 ± 2.52 | 8.69 | 0.244 | 0% |  | 30 |
| astra62-high (raw) | 9.15 | +8.86 ± 2.97 | 8.73 | 0.423 | 0% |  | 30 |
| terra61-high (raw) | 11.30 | +11.01 ± 3.34 | 11.22 | 0.083 | 0% |  | 30 |
| terra61-medium (raw) | 12.10 | +11.80 ± 3.49 | 12.05 | 0.048 | 0% |  | 30 |
| sol61-low (raw) | 12.14 | +11.85 ± 3.38 | 12.08 | 0.060 | 0% |  | 30 |
| sonnet55-low (raw) | 12.38 | +12.08 ± 2.88 | 12.36 | 0.017 | 0% |  | 30 |
| terra61-low (raw) | 13.43 | +13.14 ± 3.63 | 13.41 | 0.022 | 0% |  | 30 |
| luna6-low (raw) | 13.73 | +13.43 ± 3.41 | 13.70 | 0.023 | 0% |  | 30 |
| haiku55-xhigh (raw) | 14.25 | +13.95 ± 4.00 | 14.18 | 0.066 | 0% |  | 30 |
| haiku55-medium (raw) | 14.34 | +14.04 ± 3.81 | 14.31 | 0.023 | 0% |  | 30 |
| haiku55-high (raw) | 14.47 | +14.18 ± 4.40 | 14.44 | 0.030 | 0% |  | 30 |
| haiku55-low (raw) | 15.33 | +15.04 ± 4.50 | 15.31 | 0.020 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| cascade | 0.40 | — | 0.34 | 0.062 | 0% |  | 250 |
| greedy, ≤3 tiers | 0.40 | +0.00 ± 0.00 | 0.34 | 0.062 | 0% |  | 250 |
| menu: sol61-low + terra61-medium | 0.40 | +0.00 ± 0.00 | 0.34 | 0.062 | 0% |  | 250 |
| menu: sol61-low + sol62-high | 0.40 | +0.00 ± 0.04 | 0.33 | 0.069 | 0% |  | 250 |
| menu: terra61-medium + sol62-high | 0.42 | +0.03 ± 0.03 | 0.37 | 0.054 | 0% |  | 250 |
| menu: sol61-low | 0.43 | +0.03 ± 0.04 | 0.37 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 0.43 | +0.03 ± 0.04 | 0.37 | 0.062 | 0% |  | 250 |
| menu: terra61-medium | 0.44 | +0.04 ± 0.03 | 0.39 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 0.44 | +0.04 ± 0.03 | 0.39 | 0.048 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 0.45 | +0.05 ± 0.03 | 0.38 | 0.066 | 0% |  | 250 |
| cascade, then BookFinder ceiling | 0.47 | +0.07 ± 0.00 | 0.34 | 0.134 | 100% |  | 250 |
| menu: sol62-high | 0.61 | +0.21 ± 0.05 | 0.55 | 0.065 | 0% | 6 | 250 |
| prior only | 0.94 | +0.54 ± 0.15 | 0.94 | 0.000 | 0% |  | 250 |
| bookfinder alone (prior on a miss) | 1.01 | +0.61 ± 0.15 | 0.94 | 0.072 | 100% |  | 250 |
| fixed routing | 9.29 | +8.94 ± 1.49 | 9.21 | 0.083 | 93% |  | 202 |
| sol61-low (raw) | 13.05 | +12.65 ± 1.31 | 12.98 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 13.15 | +12.75 ± 1.25 | 13.10 | 0.048 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: sol61-low + terra61-medium | 0.23 | — | 0.17 | 0.062 | 0% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 0.24 | +0.01 ± 0.01 | 0.18 | 0.063 | 0% |  | 160 |
| menu: sol61-low + sol62-high | 0.25 | +0.01 ± 0.02 | 0.18 | 0.067 | 0% |  | 160 |
| menu: terra61-medium + sol62-high | 0.25 | +0.02 ± 0.02 | 0.20 | 0.052 | 0% |  | 160 |
| menu: terra61-medium | 0.28 | +0.05 ± 0.05 | 0.24 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 0.28 | +0.05 ± 0.05 | 0.24 | 0.047 | 0% |  | 160 |
| menu: sol61-low | 0.32 | +0.08 ± 0.08 | 0.26 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 0.32 | +0.08 ± 0.08 | 0.26 | 0.061 | 0% |  | 160 |
| menu: sol62-high | 0.47 | +0.23 ± 0.06 | 0.32 | 0.144 | 0% | 25 | 160 |

## Selection

All 7 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 7 qualify.

**Selected: menu: sol61-low + terra61-medium** (API 6.2¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium** | best | best | best | best | 0.0 | 6.2 | yes |
| menu: sol61-low + terra61-medium + sol62-high | +0.00 ± 0.01 | +0.01 ± 0.01 | +0.05 ± 0.03 | +0.01 ± 0.01 | 1.8 | 6.6 | no |
| menu: terra61-medium + sol62-high | +0.05 ± 0.02 | +0.06 ± 0.07 | +0.03 ± 0.03 | +0.02 ± 0.02 | 2.5 | 5.4 | no |
| menu: sol61-low + sol62-high | +0.05 ± 0.02 | +0.03 ± 0.07 | +0.00 ± 0.04 | +0.01 ± 0.02 | 2.5 | 6.9 | no |
| menu: sol61-low | +0.10 ± 0.03 | +0.01 ± 0.07 | +0.03 ± 0.04 | +0.08 ± 0.08 | 3.0 | 6.2 | no |
| menu: terra61-medium | +0.08 ± 0.02 | +0.04 ± 0.07 | +0.04 ± 0.03 | +0.05 ± 0.05 | 3.5 | 4.8 | no |
| menu: sol62-high | +0.32 ± 0.06 | +0.19 ± 0.09 | +0.21 ± 0.05 | +0.23 ± 0.06 | 5.7 | 6.5 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 7 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 7 qualify.

**Selected: menu: sol61-low + terra61-medium** (API 6.2¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: sol61-low + terra61-medium** | best | best | best | 0.0 | 6.2 | yes |
| menu: sol61-low + terra61-medium + sol62-high | +0.00 ± 0.01 | +0.01 ± 0.01 | +0.01 ± 0.01 | 1.4 | 6.6 | no |
| menu: terra61-medium + sol62-high | +0.05 ± 0.02 | +0.06 ± 0.07 | +0.02 ± 0.02 | 2.5 | 5.4 | no |
| menu: sol61-low + sol62-high | +0.05 ± 0.02 | +0.03 ± 0.07 | +0.01 ± 0.02 | 2.5 | 6.9 | no |
| menu: sol61-low | +0.10 ± 0.03 | +0.01 ± 0.07 | +0.08 ± 0.08 | 3.0 | 6.2 | no |
| menu: terra61-medium | +0.08 ± 0.02 | +0.04 ± 0.07 | +0.05 ± 0.05 | 3.5 | 4.8 | no |
| menu: sol62-high | +0.32 ± 0.06 | +0.19 ± 0.09 | +0.23 ± 0.06 | 5.7 | 6.5 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $0.96 | terra61-medium | $1.00 | 0.00 | 0.043 |
| b02 | ISBN | $6.07 | $1.38 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b03 | modern | $8.49 | $1.41 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b04 | ISBN | $17 | $5.09 | terra61-medium | $2.00 | 0.01 | 0.040 |
| b05 | modern | $11 | $1.38 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b06 | ISBN | $23 | $5.29 | terra61-medium | $2.00 | 0.01 | 0.054 |
| b07 | modern | $25 | $4.11 | terra61-medium → sol61-low | $2.00 | 0.30 | 0.100 |
| b08 | pre-1950 | $60 | $12 | terra61-medium → sol61-low | $5.00 | 0.61 | 0.246 |
| b09 | pre-1950 | $190 | $27 | terra61-medium → sol61-low | $31 | 5.07 | 0.126 |
| b10 | pre-1950 | $600 | $38 | terra61-medium → sol61-low | $40 | 3.13 | 0.136 |
| b11 | ISBN | $13 | $2.72 | terra61-medium | $1.00 | 0.00 | 0.063 |
| b12 | ISBN | $25 | $4.90 | terra61-medium → sol61-low | $2.00 | 0.01 | 0.120 |
| b13 | modern | $25 | $3.04 | terra61-medium | $1.00 | 0.00 | 0.077 |
| b14 | ISBN | $30 | $3.28 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b15 | ISBN | $50 | $2.46 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b16 | modern | $70 | $9.30 | terra61-medium → sol61-low | $6.00 | 2.02 | 0.126 |
| b17 | modern | $82 | $7.61 | terra61-medium → sol61-low | $3.00 | 0.29 | 0.100 |
| b18 | ISBN | $100 | $25 | terra61-medium → sol61-low | $32 | 10.26 | 0.119 |
| b19 | modern | $119 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.24 | 0.093 |
| b20 | modern | $447 | $23 | terra61-medium → sol61-low | $9.00 | 1.97 | 0.118 |
| b21 | pre-1950 | $9.38 | $2.20 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b22 | pre-1950 | $20 | $3.54 | terra61-medium → sol61-low | $2.00 | 0.20 | 0.137 |
| b23 | pre-1950 | $23 | $3.32 | terra61-medium | $1.00 | 0.02 | 0.040 |
| b24 | pre-1950 | $25 | $2.82 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b25 | pre-1950 | $35 | $5.16 | terra61-medium | $2.00 | 0.04 | 0.112 |
| b26 | pre-1950 | $80 | $12 | terra61-medium → sol61-low | $6.00 | 0.62 | 0.115 |
| b27 | pre-1950 | $100 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.11 | 0.164 |
| b28 | pre-1950 | $112 | $11 | terra61-medium → sol61-low | $5.00 | 0.32 | 0.151 |
| b29 | pre-1950 | $300 | $7.90 | terra61-medium → sol61-low | $3.00 | 0.62 | 0.220 |
| b30 | pre-1950 | $530 | $190 | terra61-medium → sol61-low | $171 | 23.23 | 0.239 |
| b31 | ISBN | $4.89 | $0.90 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b32 | ISBN | $2.51 | $1.09 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b33 | modern | $8.78 | $2.28 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b34 | ISBN | $8.42 | $1.38 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b35 | modern | $7.00 | $1.51 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b36 | ISBN | $7.97 | $1.16 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b37 | ISBN | $11 | $3.86 | terra61-medium | $1.00 | 0.35 | 0.040 |
| b38 | modern | $10 | $1.20 | terra61-medium | $1.00 | 0.00 | 0.060 |
| b39 | modern | $11 | $4.11 | terra61-medium | $2.00 | 0.36 | 0.040 |
| b40 | modern | $12 | $2.89 | terra61-medium | $1.00 | 0.00 | 0.074 |
| b41 | ISBN | $15 | $2.75 | terra61-medium | $1.00 | 0.00 | 0.057 |
| b42 | modern | $15 | $1.41 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b43 | modern | $40 | $4.84 | terra61-medium | $2.00 | 0.32 | 0.040 |
| b44 | modern | $36 | $6.55 | terra61-medium → sol61-low | $3.00 | 0.23 | 0.118 |
| b45 | ISBN | $25 | $3.16 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b46 | modern | $24 | $4.22 | terra61-medium → sol61-low | $2.00 | 0.11 | 0.100 |
| b47 | ISBN | $45 | $6.55 | terra61-medium → sol61-low | $3.00 | 0.21 | 0.100 |
| b48 | modern | $52 | $2.06 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b49 | modern | $52 | $5.09 | terra61-medium → sol61-low | $2.00 | 0.03 | 0.101 |
| b50 | modern | $95 | $12 | terra61-medium → sol61-low | $7.00 | 0.57 | 0.245 |
| b51 | modern | $89 | $6.46 | terra61-medium → sol61-low | $3.00 | 0.23 | 0.133 |
| b52 | modern | $85 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.27 | 0.110 |
| b53 | ISBN | $51 | $8.52 | terra61-medium → sol61-low | $4.00 | 0.37 | 0.098 |
| b54 | modern | $60 | $4.27 | terra61-medium | $2.00 | 0.02 | 0.040 |
| b55 | modern | $89 | $21 | terra61-medium → sol61-low | $9.00 | 1.28 | 0.114 |
| b56 | modern | $96 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.22 | 0.136 |
| b57 | modern | $50 | $6.23 | terra61-medium → sol61-low | $3.00 | 0.13 | 0.200 |
| b58 | modern | $59 | $11 | terra61-medium → sol61-low | $4.00 | 1.22 | 0.139 |
| b59 | modern | $150 | $15 | terra61-medium → sol61-low | $7.00 | 0.56 | 0.163 |
| b60 | ISBN | $150 | $24 | terra61-medium → sol61-low | $10 | 1.30 | 0.138 |
| b61 | modern | $110 | $4.11 | terra61-medium | $1.00 | 0.67 | 0.059 |
| b62 | ISBN | $168 | $29 | terra61-medium → sol61-low | $13 | 10.09 | 0.194 |
| b63 | modern | $110 | $7.71 | terra61-medium → sol61-low | $3.00 | 0.40 | 0.122 |
| b64 | modern | $168 | $22 | terra61-medium → sol61-low | $8.00 | 2.55 | 0.156 |
| b65 | modern | $250 | $9.91 | terra61-medium → sol61-low | $5.00 | 0.35 | 0.118 |
| b66 | pre-1950 | $18 | $2.58 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b67 | pre-1950 | $12 | $2.62 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b68 | pre-1950 | $40 | $4.55 | terra61-medium → sol61-low | $2.00 | 0.08 | 0.147 |
| b69 | pre-1950 | $20 | $1.73 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b70 | pre-1950 | $50 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.61 | 0.195 |
| b71 | pre-1950 | $90 | $11 | terra61-medium → sol61-low | $5.00 | 0.35 | 0.163 |
| b72 | pre-1950 | $50 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.26 | 0.119 |
| b73 | pre-1950 | $55 | $12 | terra61-medium → sol61-low | $5.00 | 0.76 | 0.146 |
| b74 | pre-1950 | $50 | $8.85 | terra61-medium → sol61-low | $4.00 | 0.27 | 0.139 |
| b75 | pre-1950 | $82 | $3.58 | terra61-medium → sol61-low | $2.00 | 0.20 | 0.114 |
| b76 | pre-1950 | $50 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.38 | 0.120 |
| b77 | pre-1950 | $70 | $28 | terra61-medium → sol61-low | $13 | 6.36 | 0.122 |
| b78 | pre-1950 | $100 | $12 | terra61-medium → sol61-low | $7.00 | 1.34 | 0.199 |
| b79 | pre-1950 | $126 | $15 | terra61-medium → sol61-low | $7.00 | 0.57 | 0.120 |
| b80 | pre-1950 | $180 | $25 | terra61-medium → sol61-low | $13 | 2.43 | 0.101 |
| b81 | pre-1950 | $200 | $38 | terra61-medium → sol61-low | $39 | 3.73 | 0.120 |
| b82 | pre-1950 | $160 | $24 | terra61-medium → sol61-low | $11 | 1.54 | 0.136 |
| b83 | pre-1950 | $190 | $32 | terra61-medium → sol61-low | $31 | 6.20 | 0.174 |
| b84 | pre-1950 | $200 | $21 | terra61-medium → sol61-low | $9.00 | 1.13 | 0.116 |
| b85 | pre-1950 | $125 | $15 | terra61-medium → sol61-low | $7.00 | 0.52 | 0.119 |
| b86 | pre-1950 | $100 | $9.78 | terra61-medium → sol61-low | $5.00 | 0.52 | 0.186 |
| b87 | pre-1950 | $200 | $10 | terra61-medium → sol61-low | $4.00 | 0.83 | 0.144 |
| b88 | pre-1950 | $250 | $32 | terra61-medium → sol61-low | $33 | 7.52 | 0.146 |
| b89 | pre-1950 | $325 | $49 | terra61-medium → sol61-low | $49 | 4.40 | 0.141 |
| b90 | pre-1950 | $1,000 | $91 | terra61-medium → sol61-low | $105 | 10.06 | 0.193 |
| b91 | ISBN | $3.88 | $0.85 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b92 | ISBN | $6.12 | $1.30 | terra61-medium | $1.00 | 0.00 | 0.044 |
| b93 | ISBN | $7.65 | $0.97 | terra61-medium | $1.00 | 0.00 | 0.050 |
| b94 | ISBN | $7.67 | $1.16 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b95 | ISBN | $5.55 | $1.22 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b96 | ISBN | $6.69 | $1.84 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b97 | ISBN | $5.48 | $1.53 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b98 | ISBN | $8.96 | $2.37 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b99 | ISBN | $7.39 | $0.69 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b100 | ISBN | $7.45 | $1.41 | terra61-medium | $1.00 | 0.00 | 0.055 |
| b101 | ISBN | $7.50 | $1.33 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b102 | ISBN | $5.87 | $2.40 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b103 | ISBN | $5.96 | $2.40 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b104 | ISBN | $6.13 | $1.49 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b105 | ISBN | $5.12 | $1.47 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b106 | ISBN | $7.63 | $1.84 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b107 | ISBN | $11 | $3.24 | terra61-medium | $1.00 | 0.02 | 0.039 |
| b108 | ISBN | $10 | $1.86 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b109 | ISBN | $20 | $3.63 | terra61-medium | $1.00 | 0.13 | 0.039 |
| b110 | ISBN | $18 | $3.32 | terra61-medium → sol61-low | $2.00 | 0.47 | 0.092 |
| b111 | ISBN | $13 | $4.01 | terra61-medium | $1.00 | 0.46 | 0.039 |
| b112 | ISBN | $11 | $1.43 | terra61-medium | $1.00 | 0.00 | 0.031 |
| b113 | ISBN | $10 | $3.41 | terra61-medium → sol61-low | $1.00 | 0.07 | 0.100 |
| b114 | ISBN | $13 | $4.22 | terra61-medium → sol61-low | $2.00 | 0.46 | 0.091 |
| b115 | ISBN | $11 | $2.34 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b116 | ISBN | $10 | $1.53 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b117 | ISBN | $13 | $1.71 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b118 | ISBN | $11 | $2.75 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b119 | ISBN | $15 | $3.04 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b120 | ISBN | $12 | $2.22 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b121 | ISBN | $11 | $2.22 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b122 | ISBN | $42 | $12 | terra61-medium → sol61-low | $6.00 | 0.60 | 0.119 |
| b123 | ISBN | $28 | $5.63 | terra61-medium → sol61-low | $2.00 | 0.40 | 0.119 |
| b124 | ISBN | $28 | $7.80 | terra61-medium → sol61-low | $4.00 | 0.71 | 0.091 |
| b125 | ISBN | $23 | $4.38 | terra61-medium → sol61-low | $2.00 | 0.15 | 0.093 |
| b126 | ISBN | $30 | $3.77 | terra61-medium | $1.00 | 0.24 | 0.039 |
| b127 | ISBN | $31 | $6.97 | terra61-medium | $3.00 | 0.12 | 0.039 |
| b128 | ISBN | $33 | $5.56 | terra61-medium | $2.00 | 0.19 | 0.040 |
| b129 | ISBN | $25 | $4.43 | terra61-medium → sol61-low | $2.00 | 0.16 | 0.098 |
| b130 | ISBN | $20 | $1.11 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b131 | ISBN | $27 | $5.49 | terra61-medium | $2.00 | 0.14 | 0.039 |
| b132 | ISBN | $46 | $2.06 | terra61-medium | $1.00 | 0.00 | 0.077 |
| b133 | ISBN | $23 | $3.81 | terra61-medium | $1.00 | 0.32 | 0.057 |
| b134 | ISBN | $23 | $3.16 | terra61-medium | $1.00 | 0.00 | 0.052 |
| b135 | ISBN | $30 | $1.58 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b136 | ISBN | $25 | $5.09 | terra61-medium → sol61-low | $3.00 | 0.43 | 0.099 |
| b137 | ISBN | $30 | $4.72 | terra61-medium | $2.00 | 0.03 | 0.039 |
| b138 | ISBN | $85 | $29 | terra61-medium → sol61-low | $13 | 5.56 | 0.138 |
| b139 | ISBN | $85 | $14 | terra61-medium → sol61-low | $6.00 | 0.67 | 0.112 |
| b140 | ISBN | $71 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.22 | 0.119 |
| b141 | ISBN | $50 | $8.21 | terra61-medium → sol61-low | $4.00 | 0.36 | 0.142 |
| b142 | ISBN | $56 | $4.43 | terra61-medium | $2.00 | 0.10 | 0.040 |
| b143 | modern | $3.78 | $1.19 | terra61-medium | $1.00 | 0.00 | 0.041 |
| b144 | modern | $3.98 | $1.01 | terra61-medium | $1.00 | 0.00 | 0.051 |
| b145 | modern | $4.08 | $1.02 | terra61-medium | $1.00 | 0.00 | 0.074 |
| b146 | modern | $9.62 | $1.91 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b147 | modern | $7.36 | $1.31 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b148 | modern | $7.24 | $1.47 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b149 | modern | $9.12 | $2.89 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b150 | modern | $9.98 | $2.93 | terra61-medium | $1.00 | 0.02 | 0.039 |
| b151 | modern | $6.55 | $1.69 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b152 | modern | $8.00 | $0.60 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b153 | modern | $8.25 | $2.58 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b154 | modern | $6.74 | $1.09 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b155 | modern | $14 | $1.38 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b156 | modern | $14 | $3.67 | terra61-medium | $2.00 | 0.56 | 0.040 |
| b157 | modern | $14 | $1.53 | terra61-medium | $1.00 | 0.00 | 0.073 |
| b158 | modern | $18 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.41 | 0.102 |
| b159 | modern | $13 | $2.58 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b160 | modern | $14 | $1.99 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b161 | modern | $14 | $2.28 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b162 | modern | $12 | $1.30 | terra61-medium | $1.00 | 0.00 | 0.054 |
| b163 | modern | $13 | $4.27 | terra61-medium → sol61-low | $2.00 | 0.11 | 0.091 |
| b164 | modern | $15 | $1.62 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b165 | modern | $15 | $1.28 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b166 | modern | $20 | $4.43 | terra61-medium | $1.00 | 1.56 | 0.054 |
| b167 | modern | $13 | $2.37 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b168 | modern | $11 | $1.60 | terra61-medium | $1.00 | 0.00 | 0.055 |
| b169 | modern | $20 | $4.72 | terra61-medium | $2.00 | 0.11 | 0.055 |
| b170 | modern | $12 | $2.65 | terra61-medium | $1.00 | 0.00 | 0.036 |
| b171 | modern | $17 | $4.01 | terra61-medium | $2.00 | 0.46 | 0.040 |
| b172 | modern | $16 | $3.72 | terra61-medium | $2.00 | 0.17 | 0.040 |
| b173 | modern | $14 | $1.89 | terra61-medium | $1.00 | 0.00 | 0.058 |
| b174 | modern | $12 | $1.84 | terra61-medium | $1.00 | 0.00 | 0.036 |
| b175 | modern | $12 | $2.04 | terra61-medium | $1.00 | 0.00 | 0.057 |
| b176 | modern | $12 | $5.63 | terra61-medium → sol61-low | $3.00 | 0.61 | 0.130 |
| b177 | modern | $26 | $4.49 | terra61-medium → sol61-low | $2.00 | 0.18 | 0.099 |
| b178 | modern | $20 | $6.38 | terra61-medium → sol61-low | $3.00 | 0.40 | 0.131 |
| b179 | modern | $25 | $4.01 | terra61-medium | $2.00 | 0.45 | 0.039 |
| b180 | modern | $22 | $3.77 | terra61-medium → sol61-low | $2.00 | 0.66 | 0.117 |
| b181 | modern | $29 | $3.45 | terra61-medium → sol61-low | $2.00 | 0.36 | 0.137 |
| b182 | modern | $47 | $8.21 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.099 |
| b183 | modern | $23 | $3.16 | terra61-medium → sol61-low | $1.00 | 0.33 | 0.091 |
| b184 | modern | $22 | $2.43 | terra61-medium | $1.00 | 0.00 | 0.077 |
| b185 | modern | $23 | $1.86 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b186 | modern | $32 | $1.69 | terra61-medium | $1.00 | 0.00 | 0.077 |
| b187 | modern | $45 | $6.23 | terra61-medium → sol61-low | $3.00 | 0.43 | 0.115 |
| b188 | modern | $24 | $5.22 | terra61-medium | $2.00 | 0.08 | 0.040 |
| b189 | modern | $38 | $7.33 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.099 |
| b190 | modern | $35 | $8.96 | terra61-medium → sol61-low | $7.00 | 1.42 | 0.144 |
| b191 | modern | $35 | $4.66 | terra61-medium → sol61-low | $2.00 | 0.13 | 0.111 |
| b192 | modern | $30 | $2.93 | terra61-medium | $1.00 | 0.01 | 0.040 |
| b193 | modern | $30 | $5.22 | terra61-medium | $2.00 | 0.08 | 0.040 |
| b194 | modern | $22 | $2.93 | terra61-medium | $1.00 | 0.01 | 0.040 |
| b195 | modern | $28 | $3.28 | terra61-medium | $1.00 | 0.07 | 0.040 |
| b196 | modern | $39 | $1.96 | terra61-medium | $1.00 | 0.00 | 0.055 |
| b197 | modern | $24 | $3.86 | terra61-medium | $1.00 | 0.37 | 0.058 |
| b198 | modern | $35 | $3.96 | terra61-medium → sol61-low | $1.00 | 0.47 | 0.100 |
| b199 | modern | $27 | $2.25 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b200 | modern | $58 | $9.91 | terra61-medium → sol61-low | $5.00 | 0.64 | 0.119 |
| b201 | modern | $72 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.116 |
| b202 | modern | $66 | $14 | terra61-medium → sol61-low | $7.00 | 0.71 | 0.149 |
| b203 | modern | $74 | $2.75 | terra61-medium | $1.00 | 0.00 | 0.037 |
| b204 | modern | $95 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.44 | 0.101 |
| b205 | modern | $56 | $5.85 | terra61-medium | $2.00 | 0.40 | 0.039 |
| b206 | modern | $60 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.45 | 0.101 |
| b207 | modern | $50 | $3.49 | terra61-medium | $1.00 | 0.15 | 0.040 |
| b208 | modern | $106 | $11 | terra61-medium → sol61-low | $5.00 | 0.46 | 0.100 |
| b209 | modern | $240 | $44 | terra61-medium → sol61-low | $40 | 4.91 | 0.135 |
| b210 | pre-1950 | $15 | $4.22 | terra61-medium → sol61-low | $2.00 | 0.20 | 0.120 |
| b211 | pre-1950 | $18 | $4.17 | terra61-medium → sol61-low | $2.00 | 0.26 | 0.100 |
| b212 | pre-1950 | $13 | $3.63 | terra61-medium → sol61-low | $1.00 | 0.16 | 0.136 |
| b213 | pre-1950 | $11 | $2.20 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b214 | pre-1950 | $20 | $2.79 | terra61-medium | $1.00 | 0.00 | 0.041 |
| b215 | pre-1950 | $32 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.42 | 0.138 |
| b216 | pre-1950 | $28 | $2.34 | terra61-medium | $1.00 | 0.00 | 0.041 |
| b217 | pre-1950 | $30 | $2.89 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b218 | pre-1950 | $40 | $4.66 | terra61-medium | $2.00 | 0.06 | 0.041 |
| b219 | pre-1950 | $25 | $2.04 | terra61-medium | $1.00 | 0.00 | 0.059 |
| b220 | pre-1950 | $25 | $3.49 | terra61-medium | $2.00 | 0.79 | 0.060 |
| b221 | pre-1950 | $40 | $5.09 | terra61-medium | $2.00 | 0.05 | 0.059 |
| b222 | pre-1950 | $42 | $5.16 | terra61-medium → sol61-low | $2.00 | 0.10 | 0.167 |
| b223 | pre-1950 | $35 | $3.32 | terra61-medium → sol61-low | $2.00 | 0.46 | 0.118 |
| b224 | pre-1950 | $28 | $1.94 | terra61-medium | $1.00 | 0.00 | 0.040 |
| b225 | pre-1950 | $20 | $2.89 | terra61-medium → sol61-low | $1.00 | 0.03 | 0.147 |
| b226 | pre-1950 | $30 | $5.63 | terra61-medium → sol61-low | $3.00 | 0.62 | 0.163 |
| b227 | pre-1950 | $45 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.25 | 0.118 |
| b228 | pre-1950 | $35 | $3.16 | terra61-medium | $1.00 | 0.02 | 0.116 |
| b229 | pre-1950 | $35 | $2.17 | terra61-medium | $1.00 | 0.00 | 0.076 |
| b230 | pre-1950 | $25 | $4.38 | terra61-medium | $2.00 | 0.13 | 0.053 |
| b231 | pre-1950 | $40 | $6.71 | terra61-medium → sol61-low | $4.00 | 0.98 | 0.110 |
| b232 | pre-1950 | $45 | $5.70 | terra61-medium → sol61-low | $3.00 | 0.19 | 0.165 |
| b233 | pre-1950 | $45 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.49 | 0.136 |
| b234 | pre-1950 | $40 | $4.78 | terra61-medium | $3.00 | 0.99 | 0.039 |
| b235 | pre-1950 | $20 | $3.67 | terra61-medium → sol61-low | $2.00 | 0.76 | 0.138 |
| b236 | pre-1950 | $25 | $5.29 | terra61-medium → sol61-low | $3.00 | 0.29 | 0.165 |
| b237 | pre-1950 | $25 | $4.27 | terra61-medium → sol61-low | $2.00 | 0.30 | 0.108 |
| b238 | pre-1950 | $30 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.57 | 0.138 |
| b239 | pre-1950 | $25 | $5.42 | terra61-medium → sol61-low | $2.00 | 0.18 | 0.120 |
| b240 | pre-1950 | $25 | $4.01 | terra61-medium | $2.00 | 0.22 | 0.069 |
| b241 | pre-1950 | $62 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.31 | 0.137 |
| b242 | pre-1950 | $50 | $4.66 | terra61-medium | $1.00 | 0.99 | 0.103 |
| b243 | pre-1950 | $50 | $5.99 | terra61-medium → sol61-low | $2.00 | 0.66 | 0.102 |
| b244 | pre-1950 | $50 | $20 | terra61-medium → sol61-low | $10 | 0.76 | 0.177 |
| b245 | pre-1950 | $60 | $4.66 | terra61-medium → sol61-low | $2.00 | 0.05 | 0.120 |
| b246 | pre-1950 | $75 | $5.63 | terra61-medium → sol61-low | $2.00 | 0.34 | 0.248 |
| b247 | pre-1950 | $65 | $11 | terra61-medium → sol61-low | $5.00 | 0.36 | 0.139 |
| b248 | pre-1950 | $50 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.21 | 0.101 |
| b249 | pre-1950 | $55 | $7.61 | terra61-medium → sol61-low | $3.00 | 0.69 | 0.115 |
| b250 | pre-1950 | $50 | $6.80 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.130 |
