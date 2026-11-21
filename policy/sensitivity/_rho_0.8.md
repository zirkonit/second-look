# Cascade policy from 250 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.66, listings below value spread 0.31, mismatch share 0.07). Within-family error correlation ρ = 0.80. Mean LLM bias ×1.27. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.06 | $3.72–$4.43 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.56 | $5.09–$6.15 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.15 | $5.63–$6.71 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $22 | $20–$24 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.15 | $5.63–$6.71 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $23 | $21–$25 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $17–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $48 | $43–$53 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $115 | $102–$128 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $165 | $147–$182 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $10–$13 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $22 | $20–$24 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $14 | $12–$15 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $10 | $9.30–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $47 | $43–$52 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $35 | $32–$38 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $110 | $101–$121 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $34 | $31–$38 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $102 | $94–$112 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $9.19 | $8.21–$10 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $15 | $13–$17 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $15 | $13–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $11 | $10–$13 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $22 | $20–$25 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $49 | $44–$55 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $28 | $25–$31 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $48 | $43–$53 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $33 | $30–$37 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $783 | $708–$877 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.86 | $3.49–$4.32 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.61 | $4.11–$5.09 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $11 | $10–$13 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.99 | $5.35–$6.71 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $7.06 | $6.38–$7.90 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.97 | $4.43–$5.49 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $14–$18 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.16 | $4.61–$5.77 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $19 | $17–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $14 | $12–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $11–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $5.99 | $5.42–$6.71 |
| b43 | Modern Painting | modern | $40 | $22 | $22 | $20–$25 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $33 | $29–$37 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $14 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$21 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $28 | $25–$31 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $8.96 | $8.00–$9.91 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $24 | $21–$26 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $53 | $47–$59 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $31 | $27–$34 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $43 | $38–$47 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $36 | $32–$40 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $19–$23 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $99 | $89–$109 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $33 | $29–$36 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $24 | $22–$27 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $60 | $55–$68 |
| b59 | Night Walk | modern | $150 | — | $64 | $57–$71 |
| b60 | Moonlight | ISBN | $150 | $49 | $95 | $85–$106 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $20 | $18–$22 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $124 | $110–$137 |
| b63 | the Double Helix | modern | $110 | $9.91 | $40 | $36–$45 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $106 | $96–$119 |
| b65 | a President's Odyssey | modern | $250 | $11 | $47 | $42–$52 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $11 | $9.91–$13 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $10–$13 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $20 | $17–$22 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $7.42 | $6.46–$8.41 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $30 | $27–$34 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $45 | $40–$52 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $38 | $33–$43 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $49 | $43–$56 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $36 | $31–$41 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $15 | $13–$17 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $33 | $29–$38 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $116 | $102–$132 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $52 | $46–$60 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $64 | $56–$73 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $106 | $94–$121 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $159 | $140–$180 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $102 | $89–$116 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $133 | $118–$153 |
| b84 | Katooticut | pre-1950 | $200 | — | $87 | $76–$100 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $60 | $53–$69 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $43 | $37–$48 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $41 | $37–$47 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $137 | $119–$155 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $207 | $180–$235 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $388 | $338–$440 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $3.63 | $3.16–$4.17 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $5.85 | $5.09–$6.71 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $4.32 | $3.77–$4.97 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $5.03 | $4.38–$5.77 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $5.29 | $4.66–$6.07 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $7.52 | $6.55–$8.52 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $6.71 | $5.85–$7.71 |
| b98 | Over China | ISBN | $8.96 | $11 | $10 | $8.85–$12 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $3.12 | $2.75–$3.58 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $5.85 | $5.09–$6.63 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $5.85 | $5.09–$6.63 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $10 | $9.07–$12 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $9.78 | $8.52–$11 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $6.38 | $5.56–$7.33 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $6.15 | $5.35–$6.97 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $7.90 | $6.88–$8.96 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $13 | $12–$15 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $8.31 | $7.24–$9.54 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $16 | $14–$18 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $14 | $12–$16 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $17 | $16–$20 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $6.38 | $5.56–$7.33 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $14 | $13–$16 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $17 | $16–$20 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $10 | $8.96–$12 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $6.80 | $5.92–$7.80 |
| b117 | The Louvre | ISBN | $13 | $40 | $7.33 | $6.55–$8.21 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $12 | $10–$13 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $13 | $11–$14 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $8.85 | $7.71–$10 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $9.66 | $8.41–$11 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $49 | $44–$55 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $24 | $22–$27 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $33 | $30–$38 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $19 | $17–$21 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $16 | $14–$18 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $30 | $27–$33 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $24 | $22–$27 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $19 | $17–$21 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $4.84 | $4.22–$5.56 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $24 | $21–$27 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $9.19 | $8.21–$10 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $16 | $15–$18 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $14 | $12–$15 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $6.88 | $6.07–$7.71 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $21 | $19–$24 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $21 | $18–$23 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $125 | $112–$140 |
| b139 | Giving | ISBN | $85 | $3.85 | $61 | $55–$69 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $38 | $35–$43 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $35 | $31–$39 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $18 | $16–$20 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $5.56 | $4.66–$6.71 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $4.61 | $3.81–$5.49 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $4.66 | $3.86–$5.63 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $8.41 | $7.06–$9.91 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $5.85 | $4.90–$6.97 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $6.97 | $5.77–$8.41 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $13 | $11–$16 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $14 | $11–$16 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $7.61 | $6.38–$9.07 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $2.93 | $2.43–$3.49 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $11 | $9.30–$13 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $5.09 | $4.22–$6.07 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $6.63 | $5.63–$7.90 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $17 | $14–$20 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $7.06 | $5.92–$8.52 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $29 | $25–$34 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $12 | $9.91–$14 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $9.42 | $7.80–$11 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $11 | $9.19–$13 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $6.07 | $5.03–$7.24 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $20 | $17–$23 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $7.52 | $6.30–$9.07 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $5.85 | $4.90–$7.06 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $20 | $17–$24 |
| b167 | Great Maps | modern | $13 | $10 | $11 | $8.85–$12 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $7.24 | $5.99–$8.74 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $21 | $18–$25 |
| b170 | the English Language | modern | $12 | $12 | $12 | $10–$14 |
| b171 | the Castle | modern | $17 | $17 | $18 | $15–$21 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $17 | $15–$21 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $8.96 | $7.42–$11 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $8.52 | $7.06–$10 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $9.30 | $7.71–$11 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $26 | $22–$31 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $21 | $17–$24 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $30 | $25–$34 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $18 | $15–$21 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $17 | $14–$20 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $16 | $14–$19 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $38 | $32–$44 |
| b183 | Degas | modern | $23 | $14 | $14 | $12–$16 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $11 | $9.42–$13 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $8.10 | $6.97–$9.42 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $8.00 | $6.80–$9.42 |
| b187 | Joe Zucker | modern | $45 | $57 | $29 | $25–$34 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $22 | $19–$25 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $33 | $28–$39 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $43 | $37–$51 |
| b191 | History of Cartography | modern | $35 | $24 | $22 | $18–$25 |
| b192 | Persian Painting | modern | $30 | $17 | $14 | $12–$16 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $25 | $21–$30 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $12 | $10–$14 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $15 | $13–$18 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $8.96 | $7.61–$11 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $18 | $15–$21 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $18 | $15–$21 |
| b199 | The French Café | modern | $27 | $27 | $11 | $9.07–$13 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $47 | $40–$55 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $41 | $35–$49 |
| b202 | Lost Girls | modern | $66 | $37 | $57 | $49–$67 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $13 | $11–$15 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $37 | $31–$44 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $27 | $23–$32 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $34 | $29–$39 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $16 | $13–$19 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $50 | $43–$59 |
| b209 | Francis Bacon | modern | $240 | $160 | $190 | $163–$218 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $18 | $16–$21 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $17 | $15–$20 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $15 | $13–$17 |
| b213 | Digte | pre-1950 | $11 | — | $9.30 | $8.00–$11 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $12 | $10–$14 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $31 | $27–$36 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $9.91 | $8.63–$11 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $12 | $11–$14 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $20 | $17–$22 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $8.74 | $7.61–$10 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $15 | $13–$17 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $21 | $19–$24 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $22 | $19–$25 |
| b223 | Historic Houses of Early America | pre-1950 | $35 | $12 | $14 | $12–$16 |
| b224 | Many Inventions | pre-1950 | $28 | $50 | $8.41 | $7.33–$9.66 |
| b225 | Shakespeare's Comedy of the Merchant of  | pre-1950 | $20 | — | $12 | $10–$14 |
| b226 | Charles Auchester: a memorial | pre-1950 | $30 | — | $24 | $21–$27 |
| b227 | Michelangelo Architetto | pre-1950 | $45 | $45 | $30 | $26–$35 |
| b228 | Old Goriot | pre-1950 | $35 | $41 | $14 | $12–$16 |
| b229 | the Ocean of Theosophy | pre-1950 | $35 | $58 | $9.42 | $8.31–$11 |
| b230 | Charles H. Taylor: builder of the Boston | pre-1950 | $25 | $29 | $19 | $16–$21 |
| b231 | Practical Paper-making: a manual for pap | pre-1950 | $40 | — | $28 | $25–$32 |
| b232 | Printing of To-day: An Illustrated Surve | pre-1950 | $45 | $35 | $24 | $21–$28 |
| b233 | Stanley Gibbons Monthly Journal, vol. XV | pre-1950 | $45 | — | $33 | $28–$38 |
| b234 | Journalism in California: by John P. You | pre-1950 | $40 | $18 | $20 | $18–$23 |
| b235 | the Works of Virgil | pre-1950 | $20 | — | $16 | $14–$18 |
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $23 | $20–$26 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $18 | $16–$21 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $25 | $22–$28 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $22 | $19–$24 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $17 | $15–$20 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $37 | $32–$42 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $20 | $18–$23 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $26 | $22–$29 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $78 | $68–$88 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $20 | $17–$23 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $24 | $21–$27 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $45 | $39–$52 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $29 | $25–$33 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $33 | $28–$38 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $28 | $25–$32 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×1.18 | 70/216 |
| Good+ without shipping (v2) | 216 | ×0.74 | 138/216 |
| Good+ without shipping (round 1) | 7 | ×0.83 | 4/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×1.12 | 86/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.19; tightest b244 ×0.45, b60 ×0.52, b239 ×0.52, b87 ×0.53.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 39 of 216.
- b30 My Travels in Europe and America, 1893: consensus $783 vs ceiling $28 (×28.02); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $61 vs ceiling $3.85 (×15.90); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $35 vs ceiling $4.17 (×8.34); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.16); P(the listing is a mismatch) = 1.00
- b193 the Life and Adventures of Nicholas Nickleby: consensus $25 vs ceiling $5.17 (×4.85); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $47 vs ceiling $11 (×4.10); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $40 vs ceiling $9.91 (×4.03); P(the listing is a mismatch) = 1.00
- b204 Leonardo da Vinci: consensus $38 vs ceiling $14 (×2.71); P(the listing is a mismatch) = 0.90
- b244 History of Western Philosophy: and its connection : consensus $82 vs ceiling $35 (×2.35); P(the listing is a mismatch) = 0.07
- b60 Moonlight: consensus $101 vs ceiling $49 (×2.06); P(the listing is a mismatch) = 0.11
- b239 the Outline of History: being a plain history of l: consensus $22 vs ceiling $11 (×2.00); P(the listing is a mismatch) = 0.03
- b87 the Gospel of the Red Man: an indian bible: consensus $44 vs ceiling $22 (×1.99); P(the listing is a mismatch) = 0.03
- b142 Time Rhythm and Repose: consensus $19 vs ceiling $10 (×1.85); P(the listing is a mismatch) = 0.05
- b158 The Annals of San Francisco: Together with the Con: consensus $33 vs ceiling $18 (×1.77); P(the listing is a mismatch) = 0.11
- b120 The Scots: A Photohistory: consensus $9.42 vs ceiling $5.44 (×1.73); P(the listing is a mismatch) = 0.03
- b202 Lost Girls: consensus $64 vs ceiling $37 (×1.71); P(the listing is a mismatch) = 0.08
- b194 Cézanne: The Late Work: consensus $13 vs ceiling $7.75 (×1.71); P(the listing is a mismatch) = 0.08
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.70); P(the listing is a mismatch) = 0.03
- b78 the Celtic Temperament: and other essays: consensus $54 vs ceiling $33 (×1.62); P(the listing is a mismatch) = 0.01
- b188 The Tarim Mummies: Ancient China and the Mystery o: consensus $24 vs ceiling $15 (×1.58); P(the listing is a mismatch) = 0.05
- b73 Helena's Household: tale of Rome in the first cent: consensus $51 vs ceiling $33 (×1.54); P(the listing is a mismatch) = 0.01
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $62 vs ceiling $41 (×1.52); P(the listing is a mismatch) = 0.01
- b96 Medicine: An Illustrated History: consensus $7.90 vs ceiling $5.48 (×1.44); P(the listing is a mismatch) = 0.01
- b103 Above Mexico City: a new collection of original an: consensus $10 vs ceiling $7.24 (×1.42); P(the listing is a mismatch) = 0.01
- b107 the Vanguard Landscapes and Gardens of Martha Schw: consensus $14 vs ceiling $9.98 (×1.39); P(the listing is a mismatch) = 0.01
- b58 Modern Nature: Georgia O’Keeffe and Lake George: consensus $63 vs ceiling $45 (×1.39); P(the listing is a mismatch) = 0.03
- b53 the NASA Atlas of the Solar System: consensus $37 vs ceiling $27 (×1.36); P(the listing is a mismatch) = 0.01
- b100 Monotype: mediums and methods for painterly printm: consensus $6.07 vs ceiling $4.50 (×1.35); P(the listing is a mismatch) = 0.01
- b136 The Life and Work of Winslow Homer: consensus $22 vs ceiling $16 (×1.35); P(the listing is a mismatch) = 0.01
- b33 Better English Made Easy: the Henry Thomas method: consensus $12 vs ceiling $8.78 (×1.33); P(the listing is a mismatch) = 0.02
- b114 "the World of Art" Movement in Early 20th-Century : consensus $18 vs ceiling $14 (×1.32); P(the listing is a mismatch) = 0.01
- b126 Hometowns: An American Pilgrimage: consensus $16 vs ceiling $12 (×1.31); P(the listing is a mismatch) = 0.01
- b81 the Judicial Murder of Mary E. Surratt: consensus $161 vs ceiling $125 (×1.29); P(the listing is a mismatch) = 0.01
- b185 Enduring Creation: Art, Pain and Fortitude: consensus $8.52 vs ceiling $6.66 (×1.28); P(the listing is a mismatch) = 0.02
- b110 Shamanic Regalia: In the Far North: consensus $14 vs ceiling $11 (×1.27); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $37 vs ceiling $29 (×1.27); P(the listing is a mismatch) = 0.01
- b250 Golden Thoughts on Mother, Home and Heaven: From p: consensus $29 vs ceiling $23 (×1.27); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $16 vs ceiling $13 (×1.26); P(the listing is a mismatch) = 0.01
- b119 The French Archive: of Design and Decoration: consensus $13 vs ceiling $10 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.07. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.45 | 0.33 | +0.08 | +0.6 | -0.06 | -1.1 | 2.2 |
| haiku55-low | ×1.44 | 0.50 | +0.09 | +0.5 | -0.15 | -1.8 | 1.9 |
| terra61-low | ×1.32 | 0.33 | -0.00 | -0.0 | -0.02 | -0.4 | 1.3 |
| sonnet55-low | ×1.08 | 0.78 | -0.13 | -0.5 | -0.47 | **-3.8** | 0.1 |
| haiku55-medium | ×1.42 | 0.42 | -0.08 | -0.5 | -0.15 | **-2.2** | 2.1 |
| sol61-low | ×1.26 | 0.22 | +0.17 | **+5.8** | +0.03 | **+2.1** | 2.4 |
| terra61-medium | ×1.28 | 0.21 | +0.15 | **+5.2** | +0.05 | **+3.6** | 2.8 |
| haiku55-high | ×1.39 | 0.39 | +0.04 | +0.2 | -0.05 | -0.9 | 2.9 |
| terra61-high | ×1.28 | 0.28 | +0.28 | **+2.7** | +0.06 | +1.4 | 5.1 |
| haiku55-xhigh | ×1.40 | 0.35 | -0.03 | -0.3 | -0.05 | -1.0 | 5.6 |
| sol62-medium | ×1.12 | 0.18 | +0.10 | **+2.6** | +0.04 | **+2.5** | 5.8 |
| sol62-high | ×1.13 | 0.24 | +0.17 | **+4.9** | +0.04 | **+2.1** | 10.0 |
| astra62-high | ×1.06 | 0.25 | +0.22 | **+2.4** | +0.12 | **+3.0** | 7.0 |
| bf1_good | ×0.70 | 0.62 | +nan | +nan | +0.32 | +1.3 | — |
| reference | **×1.50** | 0.52 | +0.20 | **+2.9** | +0.01 | +0.2 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b168 ×1.46; b160 ×1.46; b150 ×1.46; b148 ×1.46; b145 ×1.46

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $783)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.73; annotators say $23)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $21)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $40)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $47)
- b117's BookFinder ceiling ($40) looks like a mismatch (P = 0.98; annotators say $7.33)
- b135's BookFinder ceiling ($30) looks like a mismatch (P = 0.84; annotators say $6.80)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $61)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $35)
- b193's BookFinder ceiling ($5.17) looks like a mismatch (P = 1.00; annotators say $25)
- b198's BookFinder ceiling ($231) looks like a mismatch (P = 0.98; annotators say $18)
- b204's BookFinder ceiling ($14) looks like a mismatch (P = 0.90; annotators say $38)
- sonnet55-low's error drifts with value (slope -0.47, z -3.8)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.15, z -2.2)
- sol61-low errs differently on pre-1950 books (+0.17 log, z +5.8)
- sol61-low's error drifts with value (slope +0.03, z +2.1)
- terra61-medium errs differently on pre-1950 books (+0.15 log, z +5.2)
- terra61-medium's error drifts with value (slope +0.05, z +3.6)
- terra61-high errs differently on pre-1950 books (+0.28 log, z +2.7)
- sol62-medium errs differently on pre-1950 books (+0.10 log, z +2.6)
- sol62-medium's error drifts with value (slope +0.04, z +2.5)
- sol62-high errs differently on pre-1950 books (+0.17 log, z +4.9)
- sol62-high's error drifts with value (slope +0.04, z +2.1)
- astra62-high errs differently on pre-1950 books (+0.22 log, z +2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.0)
- reference is biased ×1.50
- reference errs differently on pre-1950 books (+0.20 log, z +2.9)

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950, no ISBN (79) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.24, σ 0.16 | ×1.18, σ 0.23 | ×1.40, σ 0.18 | ×1.26, σ 0.22 |
| terra61-medium | ×1.26, σ 0.16 | ×1.21, σ 0.22 | ×1.41, σ 0.18 | ×1.28, σ 0.21 |
| sol62-high | ×1.11, σ 0.15 | ×1.04, σ 0.26 | ×1.24, σ 0.21 | ×1.13, σ 0.24 |
| bookfinder | ×1.09, σ 0.34 (up 0.39 / down 0.28), mismatch 0.07, hit 92% | ×1.33, σ 0.45 (up 0.61 / down 0.25), mismatch 0.10, hit 80% | ×1.52, σ 0.67 (up 0.91 / down 0.38), mismatch 0.04, hit 68% | up 0.66 / down 0.31, mismatch 0.07 |
| value prior (median, spread) | $8, ×1.9 | $11, ×2.0 | $20, ×2.1 | |

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 92% of ISBN books, 80% of no ISBN, 1950+ or undated books, 68% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.59 |
| 1 | terra61-medium | 0.048 | 1.76 |
| 2 | sol61-low | 0.062 | 1.36 |
| 3 | sol62-high | 0.256 | 1.28 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.295
- sol61-low: +0.260
- sol62-high: +0.080

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 64% | 100% | 69% | 0% | 0.091 | 0.27 | terra61-medium → sol61-low |
| $10–$30 | 34% | 100% | 100% | 5% | 0.123 | 0.80 | terra61-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 99% | 0.363 | 4.50 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 80% | 4% | 0.108 | 0.54 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 46% | 100% | 81% | 0% | 0.099 | 0.41 | terra61-medium → sol61-low |
| $10–$30 | 47% | 100% | 100% | 7% | 0.129 | 1.31 | terra61-medium → sol61-low |
| $30–$100 | 7% | 100% | 100% | 94% | 0.351 | 7.22 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 91% | 10% | 0.131 | 1.31 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 18% | 100% | 88% | 0% | 0.103 | 0.38 | terra61-medium → sol61-low |
| $10–$30 | 54% | 100% | 100% | 14% | 0.145 | 1.56 | terra61-medium → sol61-low |
| $30–$100 | 27% | 100% | 100% | 99% | 0.363 | 5.22 | terra61-medium → sol61-low → sol62-high |
| $100– | 1% | 100% | 100% | 100% | 0.366 | 10.76 | terra61-medium → sol62-high → sol61-low |
| all | 100% | 100% | 98% | 35% | 0.200 | 2.46 | |

Candidates the menu passed over: bookfinder ($0.072)

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.44 | — | 1.29 | 0.141 | 12% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.50 | +0.07 ± 0.01 | 1.30 | 0.200 | 100% |  | 250 |
| cascade | 1.50 | +0.07 ± 0.05 | 1.37 | 0.136 | 2% |  | 250 |
| cascade, then BookFinder ceiling | 1.51 | +0.07 ± 0.01 | 1.30 | 0.206 | 100% |  | 250 |
| greedy, ≤3 tiers | 1.51 | +0.07 ± 0.05 | 1.38 | 0.135 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 1.51 | +0.07 ± 0.05 | 1.38 | 0.135 | 0% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 1.55 | +0.11 ± 0.05 | 1.43 | 0.114 | 16% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 1.62 | +0.18 ± 0.05 | 1.44 | 0.171 | 100% |  | 250 |
| menu: sol61-low + terra61-medium | 1.62 | +0.18 ± 0.06 | 1.51 | 0.104 | 0% |  | 250 |
| BookFinder first, then terra61-medium + sol62-high | 1.86 | +0.42 ± 0.14 | 1.68 | 0.179 | 100% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 1.87 | +0.43 ± 0.14 | 1.73 | 0.140 | 28% | 3 | 250 |
| menu: terra61-medium + sol62-high | 1.87 | +0.43 ± 0.13 | 1.73 | 0.135 | 0% | 6 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 2.00 | +0.57 ± 0.17 | 1.84 | 0.163 | 28% | 6 | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.03 | +0.60 ± 0.17 | 1.83 | 0.206 | 100% | 5 | 250 |
| menu: sol61-low + sol62-high | 2.06 | +0.63 ± 0.18 | 1.91 | 0.158 | 0% | 11 | 250 |
| menu: terra61-medium | 2.10 | +0.67 ± 0.16 | 2.05 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.10 | +0.67 ± 0.16 | 2.05 | 0.048 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 2.13 | +0.69 ± 0.17 | 2.06 | 0.073 | 38% |  | 250 |
| BookFinder first, then terra61-medium | 2.15 | +0.71 ± 0.17 | 2.03 | 0.120 | 100% |  | 250 |
| menu: bookfinder + sol61-low | 2.26 | +0.82 ± 0.24 | 2.17 | 0.088 | 39% |  | 250 |
| BookFinder first, then sol61-low | 2.31 | +0.88 ± 0.24 | 2.18 | 0.134 | 100% |  | 250 |
| menu: sol61-low | 2.33 | +0.89 ± 0.25 | 2.27 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.33 | +0.89 ± 0.25 | 2.27 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol62-high | 2.81 | +1.37 ± 0.27 | 2.48 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 2.87 | +1.44 ± 0.27 | 2.58 | 0.291 | 51% | 53 | 250 |
| menu: sol62-high | 3.09 | +1.66 ± 0.32 | 2.84 | 0.256 | 0% | 53 | 250 |
| sol61-low (raw) | 5.33 | +3.90 ± 0.56 | 5.27 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 5.47 | +4.03 ± 0.48 | 5.42 | 0.048 | 0% |  | 250 |
| fixed routing | 5.69 | +4.35 ± 0.85 | 5.60 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 5.99 | +4.56 ± 0.76 | 5.92 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 5.99 | +4.56 ± 0.76 | 5.92 | 0.072 | 100% |  | 250 |
| prior only | 7.10 | +5.67 ± 0.80 | 7.10 | 0.000 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.70 | — | 1.56 | 0.142 | 5% |  | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.73 | +0.03 ± 0.15 | 1.53 | 0.201 | 100% |  | 30 |
| menu: sol61-low + sol62-high | 1.73 | +0.03 ± 0.19 | 1.59 | 0.138 | 0% |  | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.74 | +0.04 ± 0.19 | 1.59 | 0.147 | 11% |  | 30 |
| menu: bookfinder + sol61-low | 1.74 | +0.04 ± 0.21 | 1.66 | 0.078 | 23% |  | 30 |
| greedy, ≤3 tiers | 1.75 | +0.05 ± 0.09 | 1.61 | 0.138 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.75 | +0.05 ± 0.09 | 1.61 | 0.138 | 0% |  | 30 |
| cascade | 1.75 | +0.05 ± 0.09 | 1.61 | 0.139 | 0% |  | 30 |
| BookFinder first, then sol61-low | 1.75 | +0.05 ± 0.17 | 1.61 | 0.142 | 100% |  | 30 |
| menu: sol61-low | 1.76 | +0.06 ± 0.22 | 1.70 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 1.76 | +0.06 ± 0.22 | 1.70 | 0.060 | 0% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.77 | +0.07 ± 0.01 | 1.57 | 0.201 | 100% |  | 30 |
| cascade, then BookFinder ceiling | 1.79 | +0.09 ± 0.01 | 1.57 | 0.220 | 100% |  | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 1.82 | +0.12 ± 0.10 | 1.69 | 0.130 | 19% |  | 30 |
| BookFinder first, then terra61-medium + sol62-high | 1.83 | +0.13 ± 0.08 | 1.63 | 0.196 | 100% |  | 30 |
| menu: sol61-low + terra61-medium | 1.84 | +0.14 ± 0.15 | 1.74 | 0.102 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.84 | +0.14 ± 0.15 | 1.73 | 0.111 | 13% |  | 30 |
| menu: terra61-medium + sol62-high | 1.89 | +0.19 ± 0.14 | 1.77 | 0.116 | 0% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.92 | +0.22 ± 0.15 | 1.74 | 0.176 | 100% |  | 30 |
| terra61-high (bias-corrected) | 2.05 | +0.35 ± 0.32 | 1.97 | 0.083 | 0% |  | 30 |
| menu: terra61-medium | 2.06 | +0.36 ± 0.23 | 2.01 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 2.06 | +0.36 ± 0.23 | 2.01 | 0.048 | 0% |  | 30 |
| menu: bookfinder + terra61-medium | 2.06 | +0.37 ± 0.22 | 2.00 | 0.064 | 23% |  | 30 |
| BookFinder first, then terra61-medium | 2.08 | +0.38 ± 0.21 | 1.95 | 0.130 | 100% |  | 30 |
| sol62-medium (bias-corrected) | 2.10 | +0.40 ± 0.33 | 1.97 | 0.125 | 0% |  | 30 |
| menu: sol62-high | 2.29 | +0.59 ± 0.29 | 2.04 | 0.244 | 0% |  | 30 |
| sol62-high (bias-corrected) | 2.29 | +0.59 ± 0.29 | 2.04 | 0.244 | 0% |  | 30 |
| menu: bookfinder + sol62-high | 2.32 | +0.62 ± 0.28 | 2.05 | 0.271 | 38% |  | 30 |
| BookFinder first, then sol62-high | 2.37 | +0.67 ± 0.27 | 2.04 | 0.325 | 100% |  | 30 |
| astra62-high (bias-corrected) | 2.47 | +0.77 ± 0.31 | 2.05 | 0.423 | 0% |  | 30 |
| sol62-high (raw) | 2.66 | +0.96 ± 0.65 | 2.41 | 0.244 | 0% |  | 30 |
| terra61-low (bias-corrected) | 2.81 | +1.11 ± 0.46 | 2.79 | 0.022 | 0% |  | 30 |
| luna6-low (bias-corrected) | 2.88 | +1.19 ± 0.49 | 2.86 | 0.023 | 0% |  | 30 |
| sol62-medium (raw) | 2.91 | +1.21 ± 1.07 | 2.78 | 0.125 | 0% |  | 30 |
| astra62-high (raw) | 3.25 | +1.55 ± 1.10 | 2.82 | 0.423 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 3.37 | +1.67 ± 0.77 | 3.30 | 0.066 | 0% |  | 30 |
| fixed routing | 3.44 | +1.74 ± 0.65 | 3.34 | 0.104 | 83% |  | 30 |
| haiku55-medium (bias-corrected) | 3.74 | +2.05 ± 0.85 | 3.72 | 0.023 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 4.08 | +2.38 ± 1.23 | 4.05 | 0.030 | 0% |  | 30 |
| haiku55-low (bias-corrected) | 4.42 | +2.72 ± 1.16 | 4.40 | 0.020 | 0% |  | 30 |
| terra61-high (raw) | 4.64 | +2.94 ± 1.37 | 4.56 | 0.083 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 4.68 | +2.98 ± 1.24 | 4.60 | 0.081 | 100% |  | 30 |
| menu: bookfinder | 4.68 | +2.98 ± 1.24 | 4.60 | 0.081 | 100% |  | 30 |
| sol61-low (raw) | 5.28 | +3.58 ± 1.42 | 5.22 | 0.060 | 0% |  | 30 |
| terra61-medium (raw) | 5.37 | +3.68 ± 1.54 | 5.33 | 0.048 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 5.85 | +4.16 ± 1.22 | 5.84 | 0.017 | 0% |  | 30 |
| prior only | 6.25 | +4.55 ± 1.52 | 6.25 | 0.000 | 0% |  | 30 |
| luna6-low (raw) | 6.91 | +5.21 ± 1.70 | 6.89 | 0.023 | 0% |  | 30 |
| terra61-low (raw) | 7.00 | +5.30 ± 1.88 | 6.98 | 0.022 | 0% |  | 30 |
| haiku55-xhigh (raw) | 7.79 | +6.09 ± 2.20 | 7.72 | 0.066 | 0% |  | 30 |
| haiku55-high (raw) | 8.11 | +6.41 ± 2.78 | 8.08 | 0.030 | 0% |  | 30 |
| haiku55-medium (raw) | 8.32 | +6.62 ± 2.42 | 8.29 | 0.023 | 0% |  | 30 |
| sonnet55-low (raw) | 9.83 | +8.13 ± 2.47 | 9.81 | 0.017 | 0% |  | 30 |
| haiku55-low (raw) | 10.06 | +8.36 ± 3.16 | 10.04 | 0.020 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-high | 2.90 | — | 2.74 | 0.163 | 28% | 6 | 250 |
| menu: terra61-medium + sol62-high | 2.93 | +0.03 ± 0.19 | 2.80 | 0.135 | 0% | 6 | 250 |
| menu: bookfinder + sol61-low | 2.94 | +0.04 ± 0.24 | 2.85 | 0.088 | 39% |  | 250 |
| menu: terra61-medium | 2.94 | +0.04 ± 0.12 | 2.90 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.94 | +0.04 ± 0.12 | 2.90 | 0.048 | 0% |  | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.95 | +0.05 ± 0.03 | 2.75 | 0.206 | 100% | 5 | 250 |
| menu: sol61-low + sol62-high | 2.96 | +0.06 ± 0.11 | 2.80 | 0.158 | 0% | 11 | 250 |
| menu: sol61-low | 2.98 | +0.08 ± 0.24 | 2.92 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.98 | +0.08 ± 0.24 | 2.92 | 0.062 | 0% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 3.00 | +0.10 ± 0.20 | 2.86 | 0.140 | 28% | 3 | 250 |
| BookFinder first, then sol61-low | 3.01 | +0.11 ± 0.24 | 2.88 | 0.134 | 100% |  | 250 |
| menu: bookfinder + terra61-medium | 3.08 | +0.18 ± 0.16 | 3.01 | 0.073 | 38% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 3.09 | +0.19 ± 0.17 | 2.98 | 0.114 | 16% |  | 250 |
| BookFinder first, then terra61-medium | 3.11 | +0.21 ± 0.16 | 2.99 | 0.120 | 100% |  | 250 |
| BookFinder first, then terra61-medium + sol62-high | 3.14 | +0.24 ± 0.17 | 2.96 | 0.179 | 100% |  | 250 |
| menu: sol61-low + terra61-medium | 3.20 | +0.30 ± 0.19 | 3.09 | 0.104 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 3.21 | +0.31 ± 0.16 | 3.04 | 0.171 | 100% |  | 250 |
| BookFinder first, then sol62-high | 3.22 | +0.32 ± 0.19 | 2.89 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 3.26 | +0.36 ± 0.19 | 2.97 | 0.291 | 51% | 53 | 250 |
| menu: sol62-high | 3.39 | +0.49 ± 0.23 | 3.13 | 0.256 | 0% | 53 | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 3.59 | +0.69 ± 0.20 | 3.45 | 0.141 | 12% |  | 250 |
| greedy, ≤3 tiers | 3.64 | +0.74 ± 0.23 | 3.50 | 0.135 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 3.64 | +0.74 ± 0.23 | 3.50 | 0.135 | 0% |  | 250 |
| cascade | 3.66 | +0.76 ± 0.23 | 3.52 | 0.136 | 2% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 3.74 | +0.84 ± 0.19 | 3.54 | 0.200 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 3.91 | +1.01 ± 0.21 | 3.70 | 0.206 | 100% |  | 250 |
| sol61-low (raw) | 5.79 | +2.89 ± 0.53 | 5.73 | 0.062 | 0% |  | 250 |
| fixed routing | 6.01 | +3.53 ± 0.86 | 5.93 | 0.083 | 93% |  | 202 |
| terra61-medium (raw) | 6.02 | +3.12 ± 0.43 | 5.97 | 0.048 | 0% |  | 250 |
| bookfinder alone (prior on a miss) | 6.13 | +3.23 ± 0.74 | 6.06 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.13 | +3.23 ± 0.74 | 6.06 | 0.072 | 100% |  | 250 |
| prior only | 7.10 | +4.20 ± 0.75 | 7.10 | 0.000 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250, sol62-high 250/250, bookfinder 50/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.45 | — | 1.33 | 0.123 | 9% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.47 | +0.02 ± 0.02 | 1.28 | 0.186 | 100% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium | 1.47 | +0.02 ± 0.06 | 1.37 | 0.102 | 12% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 1.48 | +0.03 ± 0.01 | 1.36 | 0.118 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium | 1.51 | +0.06 ± 0.06 | 1.35 | 0.163 | 100% |  | 160 |
| menu: sol61-low + terra61-medium | 1.51 | +0.06 ± 0.05 | 1.42 | 0.095 | 0% |  | 160 |
| menu: bookfinder + sol61-low + sol62-high | 1.60 | +0.15 ± 0.11 | 1.45 | 0.143 | 25% | 3 | 160 |
| BookFinder first, then sol61-low + sol62-high | 1.63 | +0.19 ± 0.11 | 1.45 | 0.182 | 100% | 1 | 160 |
| menu: sol61-low + sol62-high | 1.66 | +0.21 ± 0.11 | 1.53 | 0.126 | 0% | 3 | 160 |
| menu: terra61-medium + sol62-high | 1.68 | +0.23 ± 0.10 | 1.56 | 0.116 | 0% | 3 | 160 |
| menu: bookfinder + terra61-medium + sol62-high | 1.72 | +0.27 ± 0.13 | 1.60 | 0.125 | 16% | 3 | 160 |
| BookFinder first, then terra61-medium + sol62-high | 1.73 | +0.28 ± 0.13 | 1.56 | 0.167 | 100% |  | 160 |
| menu: terra61-medium | 1.85 | +0.40 ± 0.16 | 1.80 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 1.85 | +0.40 ± 0.16 | 1.80 | 0.047 | 0% |  | 160 |
| menu: bookfinder + terra61-medium | 1.87 | +0.42 ± 0.16 | 1.80 | 0.065 | 27% |  | 160 |
| BookFinder first, then terra61-medium | 1.89 | +0.44 ± 0.16 | 1.78 | 0.117 | 100% |  | 160 |
| menu: bookfinder + sol61-low | 2.00 | +0.55 ± 0.30 | 1.91 | 0.085 | 35% |  | 160 |
| BookFinder first, then sol61-low | 2.03 | +0.58 ± 0.30 | 1.89 | 0.132 | 100% |  | 160 |
| menu: sol61-low | 2.07 | +0.62 ± 0.31 | 2.01 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 2.07 | +0.62 ± 0.31 | 2.01 | 0.061 | 0% |  | 160 |
| BookFinder first, then sol62-high | 2.51 | +1.06 ± 0.34 | 2.18 | 0.327 | 100% | 53 | 160 |
| menu: bookfinder + sol62-high | 2.66 | +1.22 ± 0.34 | 2.38 | 0.288 | 44% | 53 | 160 |
| menu: sol62-high | 3.01 | +1.56 ± 0.41 | 2.75 | 0.257 | 0% | 53 | 160 |
| menu: bookfinder | 4.51 | +3.06 ± 0.63 | 4.44 | 0.070 | 100% |  | 160 |

## Selection

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium** (API 11.4¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium** | +0.11 ± 0.05 | +0.14 ± 0.15 | +0.19 ± 0.17 | +0.02 ± 0.06 | 2.4 | 11.4 | no |
| menu: sol61-low + terra61-medium | +0.18 ± 0.06 | +0.14 ± 0.15 | +0.30 ± 0.19 | +0.06 ± 0.05 | 2.8 | 10.4 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.43 ± 0.14 | +0.12 ± 0.10 | +0.10 ± 0.20 | +0.27 ± 0.13 | 3.0 | 14.0 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.42 ± 0.14 | +0.13 ± 0.08 | +0.24 ± 0.17 | +0.28 ± 0.13 | 3.1 | 17.9 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.07 ± 0.05 | +0.05 ± 0.09 | +0.74 ± 0.23 | +0.03 ± 0.01 | 3.2 | 13.5 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.57 ± 0.17 | +0.04 ± 0.19 | best | +0.15 ± 0.11 | 3.4 | 16.3 | no |
| menu: terra61-medium + sol62-high | +0.43 ± 0.13 | +0.19 ± 0.14 | +0.03 ± 0.19 | +0.23 ± 0.10 | 3.4 | 13.5 | no |
| menu: bookfinder + sol61-low | +0.82 ± 0.24 | +0.04 ± 0.21 | +0.04 ± 0.24 | +0.55 ± 0.30 | 3.5 | 8.8 | no |
| menu: sol61-low + sol62-high | +0.63 ± 0.18 | +0.03 ± 0.19 | +0.06 ± 0.11 | +0.21 ± 0.11 | 3.5 | 15.8 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | best | best | +0.69 ± 0.20 | best | 3.5 | 14.1 | no |
| BookFinder first, then sol61-low + sol62-high | +0.60 ± 0.17 | +0.03 ± 0.15 | +0.05 ± 0.03 | +0.19 ± 0.11 | 3.6 | 20.6 | no |
| menu: sol61-low | +0.89 ± 0.25 | +0.06 ± 0.22 | +0.08 ± 0.24 | +0.62 ± 0.31 | 3.6 | 6.2 | no |
| BookFinder first, then sol61-low | +0.88 ± 0.24 | +0.05 ± 0.17 | +0.11 ± 0.24 | +0.58 ± 0.30 | 3.7 | 13.4 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.18 ± 0.05 | +0.22 ± 0.15 | +0.31 ± 0.16 | +0.06 ± 0.06 | 3.8 | 17.1 | no |
| menu: bookfinder + terra61-medium | +0.69 ± 0.17 | +0.37 ± 0.22 | +0.18 ± 0.16 | +0.42 ± 0.16 | 4.1 | 7.3 | no |
| BookFinder first, then terra61-medium | +0.71 ± 0.17 | +0.38 ± 0.21 | +0.21 ± 0.16 | +0.44 ± 0.16 | 4.2 | 12.0 | no |
| menu: terra61-medium | +0.67 ± 0.16 | +0.36 ± 0.23 | +0.04 ± 0.12 | +0.40 ± 0.16 | 4.3 | 4.8 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.07 ± 0.01 | +0.07 ± 0.01 | +0.84 ± 0.19 | +0.02 ± 0.02 | 4.8 | 20.0 | no |
| BookFinder first, then sol62-high | +1.37 ± 0.27 | +0.67 ± 0.27 | +0.32 ± 0.19 | +1.06 ± 0.34 | 5.1 | 32.8 | no |
| menu: sol62-high | +1.66 ± 0.32 | +0.59 ± 0.29 | +0.49 ± 0.23 | +1.56 ± 0.41 | 5.1 | 25.6 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 14.1¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | best | best | best | 0.0 | 14.1 | yes |
| menu: sol61-low + terra61-medium + sol62-high | +0.07 ± 0.05 | +0.05 ± 0.09 | +0.03 ± 0.01 | 2.0 | 13.5 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.11 ± 0.05 | +0.14 ± 0.15 | +0.02 ± 0.06 | 2.4 | 11.4 | no |
| menu: sol61-low + terra61-medium | +0.18 ± 0.06 | +0.14 ± 0.15 | +0.06 ± 0.05 | 2.8 | 10.4 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.43 ± 0.14 | +0.12 ± 0.10 | +0.27 ± 0.13 | 3.0 | 14.0 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.42 ± 0.14 | +0.13 ± 0.08 | +0.28 ± 0.13 | 3.1 | 17.9 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.57 ± 0.17 | +0.04 ± 0.19 | +0.15 ± 0.11 | 3.4 | 16.3 | no |
| menu: terra61-medium + sol62-high | +0.43 ± 0.13 | +0.19 ± 0.14 | +0.23 ± 0.10 | 3.4 | 13.5 | no |
| menu: bookfinder + sol61-low | +0.82 ± 0.24 | +0.04 ± 0.21 | +0.55 ± 0.30 | 3.5 | 8.8 | no |
| menu: sol61-low + sol62-high | +0.63 ± 0.18 | +0.03 ± 0.19 | +0.21 ± 0.11 | 3.5 | 15.8 | no |
| BookFinder first, then sol61-low + sol62-high | +0.60 ± 0.17 | +0.03 ± 0.15 | +0.19 ± 0.11 | 3.6 | 20.6 | no |
| menu: sol61-low | +0.89 ± 0.25 | +0.06 ± 0.22 | +0.62 ± 0.31 | 3.6 | 6.2 | no |
| BookFinder first, then sol61-low | +0.88 ± 0.24 | +0.05 ± 0.17 | +0.58 ± 0.30 | 3.7 | 13.4 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.18 ± 0.05 | +0.22 ± 0.15 | +0.06 ± 0.06 | 3.8 | 17.1 | no |
| menu: bookfinder + terra61-medium | +0.69 ± 0.17 | +0.37 ± 0.22 | +0.42 ± 0.16 | 4.1 | 7.3 | no |
| BookFinder first, then terra61-medium | +0.71 ± 0.17 | +0.38 ± 0.21 | +0.44 ± 0.16 | 4.2 | 12.0 | no |
| menu: terra61-medium | +0.67 ± 0.16 | +0.36 ± 0.23 | +0.40 ± 0.16 | 4.3 | 4.8 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.07 ± 0.01 | +0.07 ± 0.01 | +0.02 ± 0.02 | 4.8 | 20.0 | no |
| BookFinder first, then sol62-high | +1.37 ± 0.27 | +0.67 ± 0.27 | +1.06 ± 0.34 | 5.1 | 32.8 | no |
| menu: sol62-high | +1.66 ± 0.32 | +0.59 ± 0.29 | +1.56 ± 0.41 | 5.1 | 25.6 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.06 | terra61-medium → sol61-low | $2.00 | 0.18 | 0.103 |
| b02 | ISBN | $6.07 | $5.56 | terra61-medium → sol61-low | $3.00 | 0.65 | 0.100 |
| b03 | modern | $8.49 | $6.15 | terra61-medium | $2.00 | 0.68 | 0.039 |
| b04 | ISBN | $17 | $22 | terra61-medium → sol61-low → sol62-high | $11 | 0.63 | 0.293 |
| b05 | modern | $11 | $6.15 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.090 |
| b06 | ISBN | $23 | $23 | terra61-medium → sol61-low | $11 | 0.63 | 0.106 |
| b07 | modern | $25 | $18 | terra61-medium → sol61-low | $9.00 | 0.55 | 0.100 |
| b08 | pre-1950 | $60 | $48 | terra61-medium → sol62-high → sol61-low | $49 | 3.59 | 0.569 |
| b09 | pre-1950 | $190 | $115 | terra61-medium → sol61-low → sol62-high | $110 | 10.54 | 0.435 |
| b10 | pre-1950 | $600 | $165 | terra61-medium → bookfinder → sol62-high → sol61-low | $174 | 21.65 | 0.502 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.89 | 0.131 |
| b12 | ISBN | $25 | $22 | terra61-medium → sol61-low → sol62-high | $12 | 1.96 | 0.489 |
| b13 | modern | $25 | $14 | sol61-low → terra61-medium | $7.00 | 0.67 | 0.137 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low | $6.00 | 0.70 | 0.099 |
| b15 | ISBN | $50 | $10 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.100 |
| b16 | modern | $70 | $47 | terra61-medium → sol62-high → sol61-low | $41 | 2.58 | 0.413 |
| b17 | modern | $82 | $35 | terra61-medium → sol61-low → sol62-high | $14 | 18.99 | 0.323 |
| b18 | ISBN | $100 | $110 | terra61-medium → sol61-low → sol62-high | $112 | 6.68 | 0.288 |
| b19 | modern | $119 | $34 | terra61-medium → sol61-low → sol62-high | $32 | 3.61 | 0.378 |
| b20 | modern | $447 | $102 | terra61-medium → sol61-low → sol62-high | $84 | 14.24 | 0.333 |
| b21 | pre-1950 | $9.38 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.28 | 0.119 |
| b22 | pre-1950 | $20 | $15 | terra61-medium → sol61-low | $7.00 | 0.49 | 0.137 |
| b23 | pre-1950 | $23 | $15 | terra61-medium → sol61-low | $7.00 | 0.47 | 0.091 |
| b24 | pre-1950 | $25 | $11 | terra61-medium → sol61-low | $5.00 | 0.32 | 0.137 |
| b25 | pre-1950 | $35 | $22 | terra61-medium → sol61-low | $12 | 0.85 | 0.218 |
| b26 | pre-1950 | $80 | $49 | terra61-medium → sol62-high → sol61-low | $53 | 3.22 | 0.403 |
| b27 | pre-1950 | $100 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 5.76 | 0.454 |
| b28 | pre-1950 | $112 | $48 | terra61-medium → sol61-low → sol62-high | $48 | 3.57 | 0.452 |
| b29 | pre-1950 | $300 | $33 | terra61-medium → sol61-low → sol62-high | $31 | 4.48 | 0.537 |
| b30 | pre-1950 | $530 | $783 | terra61-medium → sol61-low → sol62-high | $773 | 55.82 | 0.718 |
| b31 | ISBN | $4.89 | $3.86 | terra61-medium → sol61-low | $1.00 | 0.51 | 0.091 |
| b32 | ISBN | $2.51 | $4.61 | terra61-medium → sol61-low | $2.00 | 0.13 | 0.090 |
| b33 | modern | $8.78 | $11 | terra61-medium → sol61-low | $5.00 | 0.33 | 0.099 |
| b34 | ISBN | $8.42 | $5.99 | terra61-medium → sol61-low | $2.00 | 0.21 | 0.100 |
| b35 | modern | $7.00 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.13 | 0.099 |
| b36 | ISBN | $7.97 | $4.97 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.118 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol61-low | $8.00 | 0.58 | 0.099 |
| b38 | modern | $10 | $5.16 | terra61-medium → sol61-low | $3.00 | 0.98 | 0.119 |
| b39 | modern | $11 | $19 | terra61-medium → sol61-low | $9.00 | 0.67 | 0.101 |
| b40 | modern | $12 | $14 | sol61-low → terra61-medium | $7.00 | 0.52 | 0.134 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.128 |
| b42 | modern | $15 | $5.99 | terra61-medium → sol61-low | $3.00 | 0.47 | 0.101 |
| b43 | modern | $40 | $22 | terra61-medium → sol61-low | $10 | 0.99 | 0.100 |
| b44 | modern | $36 | $33 | terra61-medium → sol61-low → sol62-high | $13 | 15.88 | 0.315 |
| b45 | ISBN | $25 | $14 | terra61-medium → sol61-low | $6.00 | 0.42 | 0.114 |
| b46 | modern | $24 | $19 | terra61-medium → sol61-low | $10 | 1.00 | 0.100 |
| b47 | ISBN | $45 | $28 | terra61-medium → sol61-low → sol62-high | $12 | 1.92 | 0.316 |
| b48 | modern | $52 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.20 | 0.087 |
| b49 | modern | $52 | $24 | sol61-low → terra61-medium | $11 | 0.91 | 0.101 |
| b50 | modern | $95 | $53 | terra61-medium → sol61-low → sol62-high | $57 | 4.80 | 0.456 |
| b51 | modern | $89 | $31 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 6.09 | 0.432 |
| b52 | modern | $85 | $43 | terra61-medium → sol61-low → sol62-high | $38 | 4.23 | 0.367 |
| b53 | ISBN | $51 | $36 | terra61-medium → sol61-low → sol62-high | $36 | 2.67 | 0.291 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low | $10 | 0.74 | 0.117 |
| b55 | modern | $89 | $99 | terra61-medium → sol61-low → sol62-high | $90 | 11.17 | 0.362 |
| b56 | modern | $96 | $33 | terra61-medium → sol61-low → sol62-high | $14 | 15.35 | 0.492 |
| b57 | modern | $50 | $24 | terra61-medium → sol62-high → sol61-low | $34 | 4.40 | 0.472 |
| b58 | modern | $59 | $60 | terra61-medium → sol61-low → sol62-high → bookfinder | $40 | 24.99 | 0.640 |
| b59 | modern | $150 | $64 | terra61-medium → sol62-high → sol61-low | $67 | 5.52 | 0.412 |
| b60 | ISBN | $150 | $95 | terra61-medium → sol61-low → sol62-high | $91 | 7.01 | 0.388 |
| b61 | modern | $110 | $20 | terra61-medium → sol61-low | $8.00 | 1.59 | 0.130 |
| b62 | ISBN | $168 | $124 | terra61-medium → sol61-low → sol62-high | $118 | 8.88 | 0.440 |
| b63 | modern | $110 | $40 | sol61-low → terra61-medium → sol62-high | $33 | 7.26 | 0.350 |
| b64 | modern | $168 | $106 | terra61-medium → sol61-low → sol62-high | $84 | 26.17 | 0.367 |
| b65 | modern | $250 | $47 | terra61-medium → sol61-low → sol62-high | $41 | 6.00 | 0.586 |
| b66 | pre-1950 | $18 | $11 | terra61-medium → sol61-low | $5.00 | 0.43 | 0.156 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.67 | 0.093 |
| b68 | pre-1950 | $40 | $20 | terra61-medium → sol61-low | $10 | 0.85 | 0.147 |
| b69 | pre-1950 | $20 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.20 | 0.119 |
| b70 | pre-1950 | $50 | $30 | terra61-medium → sol61-low → sol62-high | $34 | 7.62 | 0.581 |
| b71 | pre-1950 | $90 | $45 | terra61-medium → sol61-low → sol62-high | $41 | 3.99 | 0.355 |
| b72 | pre-1950 | $50 | $38 | terra61-medium → sol61-low → sol62-high | $40 | 3.40 | 0.379 |
| b73 | pre-1950 | $55 | $49 | terra61-medium → sol61-low → sol62-high | $48 | 3.91 | 0.544 |
| b74 | pre-1950 | $50 | $36 | terra61-medium → sol61-low → sol62-high | $38 | 3.53 | 0.416 |
| b75 | pre-1950 | $82 | $15 | terra61-medium → sol61-low | $7.00 | 0.66 | 0.114 |
| b76 | pre-1950 | $50 | $33 | terra61-medium → sol61-low → sol62-high | $37 | 5.36 | 0.329 |
| b77 | pre-1950 | $70 | $116 | terra61-medium → sol62-high → sol61-low | $128 | 12.15 | 0.425 |
| b78 | pre-1950 | $100 | $52 | terra61-medium → sol61-low → sol62-high | $57 | 5.25 | 0.553 |
| b79 | pre-1950 | $126 | $64 | terra61-medium → sol62-high → sol61-low | $63 | 5.42 | 0.410 |
| b80 | pre-1950 | $180 | $106 | terra61-medium → sol61-low → bookfinder → sol62-high | $106 | 16.80 | 0.403 |
| b81 | pre-1950 | $200 | $159 | terra61-medium → sol61-low → sol62-high | $165 | 13.58 | 0.396 |
| b82 | pre-1950 | $160 | $102 | terra61-medium → sol61-low → sol62-high | $104 | 8.14 | 0.330 |
| b83 | pre-1950 | $190 | $133 | terra61-medium → sol61-low → sol62-high | $128 | 10.76 | 0.575 |
| b84 | pre-1950 | $200 | $87 | terra61-medium → sol61-low → sol62-high | $88 | 7.57 | 0.396 |
| b85 | pre-1950 | $125 | $60 | terra61-medium → sol62-high → sol61-low | $60 | 4.69 | 0.338 |
| b86 | pre-1950 | $100 | $43 | terra61-medium → sol61-low → sol62-high | $43 | 3.97 | 0.474 |
| b87 | pre-1950 | $200 | $41 | terra61-medium → sol61-low → sol62-high | $41 | 3.61 | 0.418 |
| b88 | pre-1950 | $250 | $137 | terra61-medium → sol61-low → sol62-high | $140 | 11.65 | 0.588 |
| b89 | pre-1950 | $325 | $207 | terra61-medium → sol62-high → sol61-low | $207 | 16.80 | 0.348 |
| b90 | pre-1950 | $1,000 | $388 | terra61-medium → sol61-low → sol62-high | $413 | 36.52 | 0.511 |
| b91 | ISBN | $3.88 | $3.63 | terra61-medium | $1.00 | 0.19 | 0.039 |
| b92 | ISBN | $6.12 | $5.85 | terra61-medium | $2.00 | 0.18 | 0.044 |
| b93 | ISBN | $7.65 | $4.32 | terra61-medium → sol61-low | $2.00 | 0.26 | 0.101 |
| b94 | ISBN | $7.67 | $5.03 | terra61-medium | $2.00 | 0.09 | 0.040 |
| b95 | ISBN | $5.55 | $5.29 | terra61-medium | $2.00 | 0.09 | 0.040 |
| b96 | ISBN | $6.69 | $7.52 | terra61-medium → sol61-low | $4.00 | 0.75 | 0.119 |
| b97 | ISBN | $5.48 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.21 | 0.100 |
| b98 | ISBN | $8.96 | $10 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.090 |
| b99 | ISBN | $7.39 | $3.12 | terra61-medium | $1.00 | 0.02 | 0.039 |
| b100 | ISBN | $7.45 | $5.85 | terra61-medium → sol61-low | $3.00 | 0.57 | 0.124 |
| b101 | ISBN | $7.50 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.24 | 0.092 |
| b102 | ISBN | $5.87 | $10 | terra61-medium → sol61-low | $5.00 | 0.49 | 0.098 |
| b103 | ISBN | $5.96 | $9.78 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.091 |
| b104 | ISBN | $6.13 | $6.38 | terra61-medium → sol61-low | $3.00 | 0.35 | 0.118 |
| b105 | ISBN | $5.12 | $6.15 | terra61-medium → sol61-low | $3.00 | 0.40 | 0.099 |
| b106 | ISBN | $7.63 | $7.90 | terra61-medium → sol61-low | $3.00 | 0.39 | 0.099 |
| b107 | ISBN | $11 | $13 | terra61-medium → sol61-low | $7.00 | 0.99 | 0.099 |
| b108 | ISBN | $10 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.091 |
| b109 | ISBN | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.46 | 0.090 |
| b110 | ISBN | $18 | $14 | terra61-medium → sol61-low | $7.00 | 0.59 | 0.092 |
| b111 | ISBN | $13 | $17 | terra61-medium → sol61-low | $8.00 | 0.58 | 0.118 |
| b112 | ISBN | $11 | $6.38 | terra61-medium → sol61-low | $2.00 | 0.60 | 0.090 |
| b113 | ISBN | $10 | $14 | terra61-medium → sol61-low | $7.00 | 0.57 | 0.100 |
| b114 | ISBN | $13 | $17 | terra61-medium → sol61-low | $9.00 | 0.81 | 0.091 |
| b115 | ISBN | $11 | $10 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.146 |
| b116 | ISBN | $10 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.19 | 0.090 |
| b117 | ISBN | $13 | $7.33 | terra61-medium → sol61-low | $3.00 | 0.25 | 0.099 |
| b118 | ISBN | $11 | $12 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.099 |
| b119 | ISBN | $15 | $13 | terra61-medium → sol61-low | $6.00 | 0.54 | 0.145 |
| b120 | ISBN | $12 | $8.85 | terra61-medium → sol61-low | $4.00 | 0.30 | 0.099 |
| b121 | ISBN | $11 | $9.66 | terra61-medium → sol61-low | $4.00 | 0.49 | 0.110 |
| b122 | ISBN | $42 | $49 | terra61-medium → sol61-low → sol62-high | $52 | 3.62 | 0.440 |
| b123 | ISBN | $28 | $24 | terra61-medium → sol61-low | $11 | 1.11 | 0.119 |
| b124 | ISBN | $28 | $33 | terra61-medium → sol62-high → sol61-low | $33 | 4.78 | 0.280 |
| b125 | ISBN | $23 | $19 | terra61-medium → sol61-low → sol62-high | $9.00 | 0.60 | 0.273 |
| b126 | ISBN | $30 | $16 | terra61-medium → sol61-low | $7.00 | 0.44 | 0.099 |
| b127 | ISBN | $31 | $30 | terra61-medium → sol61-low → sol62-high | $14 | 6.97 | 0.415 |
| b128 | ISBN | $33 | $24 | terra61-medium → sol61-low → sol62-high | $12 | 1.15 | 0.375 |
| b129 | ISBN | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.65 | 0.098 |
| b130 | ISBN | $20 | $4.84 | terra61-medium | $2.00 | 0.05 | 0.039 |
| b131 | ISBN | $27 | $24 | terra61-medium → sol61-low | $10 | 0.95 | 0.099 |
| b132 | ISBN | $46 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.25 | 0.154 |
| b133 | ISBN | $23 | $16 | terra61-medium → sol61-low | $7.00 | 0.87 | 0.108 |
| b134 | ISBN | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.39 | 0.104 |
| b135 | ISBN | $30 | $6.88 | terra61-medium → sol61-low | $3.00 | 0.13 | 0.111 |
| b136 | ISBN | $25 | $21 | terra61-medium → sol61-low | $11 | 0.84 | 0.099 |
| b137 | ISBN | $30 | $21 | terra61-medium → sol61-low | $9.00 | 0.83 | 0.118 |
| b138 | ISBN | $85 | $125 | terra61-medium → sol62-high → sol61-low | $124 | 8.98 | 0.487 |
| b139 | ISBN | $85 | $61 | terra61-medium → sol62-high → sol61-low → bookfinder | $62 | 4.59 | 0.440 |
| b140 | ISBN | $71 | $38 | terra61-medium → sol61-low → sol62-high | $36 | 3.17 | 0.290 |
| b141 | ISBN | $50 | $35 | terra61-medium → sol61-low → sol62-high → bookfinder | $36 | 3.00 | 0.536 |
| b142 | ISBN | $56 | $18 | terra61-medium → sol61-low | $9.00 | 0.81 | 0.100 |
| b143 | modern | $3.78 | $5.56 | terra61-medium | $2.00 | 0.18 | 0.041 |
| b144 | modern | $3.98 | $4.61 | terra61-medium → sol61-low | $2.00 | 0.16 | 0.111 |
| b145 | modern | $4.08 | $4.66 | sol61-low | $2.00 | 0.11 | 0.060 |
| b146 | modern | $9.62 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.47 | 0.099 |
| b147 | modern | $7.36 | $5.85 | terra61-medium → sol61-low | $3.00 | 0.53 | 0.091 |
| b148 | modern | $7.24 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.39 | 0.099 |
| b149 | modern | $9.12 | $13 | sol61-low → terra61-medium | $7.00 | 0.86 | 0.119 |
| b150 | modern | $9.98 | $14 | terra61-medium → sol61-low | $6.00 | 0.76 | 0.098 |
| b151 | modern | $6.55 | $7.61 | terra61-medium → sol61-low | $3.00 | 0.42 | 0.091 |
| b152 | modern | $8.00 | $2.93 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b153 | modern | $8.25 | $11 | terra61-medium → sol61-low | $6.00 | 1.06 | 0.099 |
| b154 | modern | $6.74 | $5.09 | terra61-medium → sol61-low | $2.00 | 0.16 | 0.100 |
| b155 | modern | $14 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.32 | 0.145 |
| b156 | modern | $14 | $17 | terra61-medium → sol61-low | $9.00 | 1.29 | 0.092 |
| b157 | modern | $14 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.34 | 0.144 |
| b158 | modern | $18 | $29 | terra61-medium → sol61-low → sol62-high | $35 | 15.99 | 0.331 |
| b159 | modern | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.81 | 0.111 |
| b160 | modern | $14 | $9.42 | terra61-medium → sol61-low | $4.00 | 0.49 | 0.118 |
| b161 | modern | $14 | $11 | sol61-low → terra61-medium | $5.00 | 0.41 | 0.101 |
| b162 | modern | $12 | $6.07 | terra61-medium → sol61-low → bookfinder | $3.00 | 0.46 | 0.143 |
| b163 | modern | $13 | $20 | terra61-medium → sol61-low | $10 | 1.05 | 0.091 |
| b164 | modern | $15 | $7.52 | terra61-medium → sol61-low | $3.00 | 0.43 | 0.101 |
| b165 | modern | $15 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.46 | 0.119 |
| b166 | modern | $20 | $20 | terra61-medium → sol61-low | $6.00 | 8.55 | 0.115 |
| b167 | modern | $13 | $11 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.099 |
| b168 | modern | $11 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.46 | 0.153 |
| b169 | modern | $20 | $21 | terra61-medium → sol61-low → bookfinder | $11 | 1.23 | 0.209 |
| b170 | modern | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.82 | 0.089 |
| b171 | modern | $17 | $18 | terra61-medium → sol61-low | $8.00 | 0.80 | 0.100 |
| b172 | modern | $16 | $17 | terra61-medium → sol61-low | $9.00 | 1.02 | 0.105 |
| b173 | modern | $14 | $8.96 | terra61-medium | $3.00 | 0.62 | 0.058 |
| b174 | modern | $12 | $8.52 | terra61-medium → sol61-low | $4.00 | 0.49 | 0.087 |
| b175 | modern | $12 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.40 | 0.118 |
| b176 | modern | $12 | $26 | terra61-medium → sol61-low | $12 | 2.86 | 0.130 |
| b177 | modern | $26 | $21 | terra61-medium → sol61-low | $9.00 | 1.11 | 0.099 |
| b178 | modern | $20 | $30 | sol61-low → terra61-medium → sol62-high | $30 | 10.59 | 0.300 |
| b179 | modern | $25 | $18 | terra61-medium → sol61-low | $9.00 | 1.02 | 0.100 |
| b180 | modern | $22 | $17 | terra61-medium → sol61-low | $9.00 | 1.29 | 0.117 |
| b181 | modern | $29 | $16 | terra61-medium → sol61-low | $7.00 | 0.90 | 0.137 |
| b182 | modern | $47 | $38 | terra61-medium → sol61-low → sol62-high | $37 | 4.55 | 0.380 |
| b183 | modern | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.85 | 0.091 |
| b184 | modern | $22 | $11 | terra61-medium → sol61-low | $5.00 | 0.52 | 0.138 |
| b185 | modern | $23 | $8.10 | terra61-medium → sol61-low | $4.00 | 0.42 | 0.091 |
| b186 | modern | $32 | $8.00 | terra61-medium | $3.00 | 0.28 | 0.077 |
| b187 | modern | $45 | $29 | terra61-medium → sol61-low → sol62-high | $13 | 5.38 | 0.399 |
| b188 | modern | $24 | $22 | terra61-medium → sol62-high → sol61-low | $11 | 0.83 | 0.399 |
| b189 | modern | $38 | $33 | terra61-medium → sol61-low → sol62-high | $33 | 7.68 | 0.320 |
| b190 | modern | $35 | $43 | sol61-low → sol62-high → terra61-medium | $57 | 5.23 | 0.384 |
| b191 | modern | $35 | $22 | terra61-medium → sol61-low | $10 | 1.06 | 0.111 |
| b192 | modern | $30 | $14 | terra61-medium → sol61-low | $6.00 | 0.63 | 0.100 |
| b193 | modern | $30 | $25 | terra61-medium → sol61-low → sol62-high | $12 | 2.57 | 0.321 |
| b194 | modern | $22 | $12 | terra61-medium → sol61-low | $6.00 | 0.79 | 0.101 |
| b195 | modern | $28 | $15 | terra61-medium → sol61-low | $7.00 | 0.79 | 0.128 |
| b196 | modern | $39 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.162 |
| b197 | modern | $24 | $18 | terra61-medium → sol61-low | $7.00 | 1.09 | 0.145 |
| b198 | modern | $35 | $18 | terra61-medium → sol61-low | $8.00 | 1.02 | 0.100 |
| b199 | modern | $27 | $11 | terra61-medium → sol61-low | $5.00 | 0.51 | 0.102 |
| b200 | modern | $58 | $47 | terra61-medium → sol61-low → sol62-high | $46 | 5.00 | 0.397 |
| b201 | modern | $72 | $41 | terra61-medium → sol61-low → sol62-high → bookfinder | $42 | 4.54 | 0.405 |
| b202 | modern | $66 | $57 | terra61-medium → sol62-high → sol61-low | $65 | 10.00 | 0.367 |
| b203 | modern | $74 | $13 | sol61-low → terra61-medium | $6.00 | 0.53 | 0.088 |
| b204 | modern | $95 | $37 | terra61-medium → sol61-low → sol62-high | $35 | 6.10 | 0.311 |
| b205 | modern | $56 | $27 | terra61-medium → sol61-low → sol62-high | $12 | 3.95 | 0.288 |
| b206 | modern | $60 | $34 | terra61-medium → sol61-low → sol62-high | $33 | 7.06 | 0.344 |
| b207 | modern | $50 | $16 | terra61-medium → sol61-low | $7.00 | 0.94 | 0.099 |
| b208 | modern | $106 | $50 | terra61-medium → sol62-high → sol61-low | $53 | 4.09 | 0.360 |
| b209 | modern | $240 | $190 | terra61-medium → sol62-high → bookfinder → sol61-low | $192 | 18.03 | 0.557 |
| b210 | pre-1950 | $15 | $18 | terra61-medium → sol61-low | $9.00 | 0.82 | 0.120 |
| b211 | pre-1950 | $18 | $17 | terra61-medium → sol61-low | $9.00 | 0.81 | 0.100 |
| b212 | pre-1950 | $13 | $15 | terra61-medium → sol61-low | $8.00 | 0.82 | 0.136 |
| b213 | pre-1950 | $11 | $9.30 | terra61-medium → sol61-low | $5.00 | 0.67 | 0.118 |
| b214 | pre-1950 | $20 | $12 | terra61-medium → sol61-low | $6.00 | 0.54 | 0.090 |
| b215 | pre-1950 | $32 | $31 | terra61-medium → sol62-high → sol61-low | $34 | 4.62 | 0.429 |
| b216 | pre-1950 | $28 | $9.91 | terra61-medium → sol61-low | $5.00 | 0.46 | 0.101 |
| b217 | pre-1950 | $30 | $12 | terra61-medium → sol61-low | $6.00 | 0.50 | 0.100 |
| b218 | pre-1950 | $40 | $20 | terra61-medium → sol61-low | $9.00 | 1.01 | 0.102 |
| b219 | pre-1950 | $25 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.26 | 0.145 |
| b220 | pre-1950 | $25 | $15 | terra61-medium → sol61-low | $9.00 | 1.58 | 0.146 |
| b221 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 1.04 | 0.138 |
| b222 | pre-1950 | $42 | $22 | terra61-medium → sol61-low | $10 | 1.09 | 0.167 |
| b223 | pre-1950 | $35 | $14 | terra61-medium → sol61-low | $7.00 | 0.62 | 0.118 |
| b224 | pre-1950 | $28 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.29 | 0.100 |
| b225 | pre-1950 | $20 | $12 | terra61-medium → sol61-low | $6.00 | 0.63 | 0.147 |
| b226 | pre-1950 | $30 | $24 | terra61-medium → sol61-low | $13 | 1.77 | 0.163 |
| b227 | pre-1950 | $45 | $30 | terra61-medium → sol61-low → sol62-high | $32 | 7.02 | 0.359 |
| b228 | pre-1950 | $35 | $14 | terra61-medium → sol61-low | $5.00 | 1.11 | 0.176 |
| b229 | pre-1950 | $35 | $9.42 | terra61-medium → sol61-low | $4.00 | 0.47 | 0.136 |
| b230 | pre-1950 | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.94 | 0.111 |
| b231 | pre-1950 | $40 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 6.36 | 0.415 |
| b232 | pre-1950 | $45 | $24 | terra61-medium → sol61-low | $12 | 1.80 | 0.165 |
| b233 | pre-1950 | $45 | $33 | terra61-medium → sol61-low → sol62-high | $31 | 7.96 | 0.353 |
| b234 | pre-1950 | $40 | $20 | terra61-medium → sol61-low | $12 | 2.17 | 0.101 |
| b235 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $9.00 | 1.44 | 0.138 |
| b236 | pre-1950 | $25 | $23 | terra61-medium → sol61-low | $12 | 1.34 | 0.165 |
| b237 | pre-1950 | $25 | $18 | terra61-medium → sol61-low | $9.00 | 0.79 | 0.108 |
| b238 | pre-1950 | $30 | $25 | terra61-medium → sol61-low | $12 | 1.79 | 0.138 |
| b239 | pre-1950 | $25 | $22 | terra61-medium → sol61-low | $9.00 | 0.99 | 0.120 |
| b240 | pre-1950 | $25 | $17 | terra61-medium → sol61-low | $8.00 | 0.83 | 0.156 |
| b241 | pre-1950 | $62 | $37 | terra61-medium → sol61-low → sol62-high | $38 | 3.43 | 0.398 |
| b242 | pre-1950 | $50 | $20 | terra61-medium → sol61-low | $10 | 0.80 | 0.183 |
| b243 | pre-1950 | $50 | $26 | terra61-medium → sol61-low | $12 | 2.43 | 0.102 |
| b244 | pre-1950 | $50 | $78 | terra61-medium → sol61-low → sol62-high | $93 | 10.91 | 0.578 |
| b245 | pre-1950 | $60 | $20 | terra61-medium → sol61-low | $9.00 | 1.25 | 0.120 |
| b246 | pre-1950 | $75 | $24 | terra61-medium → sol61-low | $12 | 1.38 | 0.248 |
| b247 | pre-1950 | $65 | $45 | terra61-medium → sol61-low → sol62-high | $46 | 3.70 | 0.328 |
| b248 | pre-1950 | $50 | $29 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 8.94 | 0.481 |
| b249 | pre-1950 | $55 | $33 | terra61-medium → sol61-low → sol62-high | $33 | 5.25 | 0.316 |
| b250 | pre-1950 | $50 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 7.27 | 0.353 |
