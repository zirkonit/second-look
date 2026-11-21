# Cascade policy from 250 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.66, listings below value spread 0.32, mismatch share 0.07). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.24. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 20 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.17 | $3.77–$4.55 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $5.99 | $5.42–$6.55 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.30 | $5.70–$6.97 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $22 | $20–$24 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.23 | $5.56–$6.88 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $23 | $21–$25 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $18 | $17–$21 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $55 | $49–$60 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $124 | $112–$138 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $176 | $157–$194 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $11–$13 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $13 | $12–$15 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$15 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $10 | $9.30–$11 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $41 | $37–$46 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $34 | $31–$38 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $105 | $96–$116 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $33 | $30–$37 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $100 | $90–$110 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $10 | $8.96–$11 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $16 | $14–$18 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $15 | $14–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $13 | $11–$14 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $24 | $21–$26 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $53 | $48–$58 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $30 | $27–$34 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $48 | $43–$53 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $36 | $32–$40 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $866 | $773–$958 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $3.86 | $3.49–$4.32 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.61 | $4.17–$5.16 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.66 | $8.52–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $5.92 | $5.29–$6.63 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.63 | $5.77–$7.52 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $4.97 | $4.43–$5.56 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $16 | $14–$18 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.42 | $4.78–$6.23 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $18 | $16–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $11–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $10–$13 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.63 | $5.85–$7.61 |
| b43 | Modern Painting | modern | $40 | $22 | $21 | $19–$24 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $29 | $25–$33 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $14 | $12–$15 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $28 | $25–$31 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.19 | $8.10–$10 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $23 | $20–$26 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $57 | $49–$64 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $30 | $26–$34 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $40 | $35–$46 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $36 | $32–$40 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $18–$23 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $93 | $81–$105 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $30 | $26–$34 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $29 | $25–$33 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $46 | $40–$53 |
| b59 | Night Walk | modern | $150 | — | $66 | $57–$76 |
| b60 | Moonlight | ISBN | $150 | $49 | $95 | $86–$106 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $19 | $16–$21 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $124 | $110–$137 |
| b63 | the Double Helix | modern | $110 | $9.91 | $33 | $29–$38 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $95 | $84–$109 |
| b65 | a President's Odyssey | modern | $250 | $11 | $44 | $38–$50 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $11–$14 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $11–$14 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $21 | $18–$24 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $7.90 | $6.97–$8.96 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $33 | $30–$38 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $49 | $43–$56 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $41 | $36–$46 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $54 | $48–$61 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $39 | $35–$44 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $16 | $14–$19 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $36 | $31–$40 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $125 | $110–$142 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $54 | $48–$61 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $69 | $61–$79 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $113 | $100–$128 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $171 | $151–$194 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $110 | $97–$125 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $144 | $127–$165 |
| b84 | Katooticut | pre-1950 | $200 | — | $94 | $83–$106 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $65 | $58–$74 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $45 | $39–$51 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $45 | $40–$51 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $144 | $127–$165 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $223 | $197–$253 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $413 | $364–$474 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $3.63 | $3.16–$4.17 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $5.77 | $4.97–$6.63 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $4.27 | $3.72–$4.90 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $4.97 | $4.32–$5.77 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $5.29 | $4.55–$6.07 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $7.52 | $6.55–$8.63 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $6.63 | $5.77–$7.71 |
| b98 | Over China | ISBN | $8.96 | $11 | $10 | $8.85–$12 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $3.08 | $2.68–$3.54 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $5.85 | $5.09–$6.63 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $5.77 | $5.03–$6.63 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $10 | $8.96–$12 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $9.78 | $8.52–$11 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $6.30 | $5.49–$7.33 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $6.15 | $5.35–$6.97 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $7.80 | $6.80–$8.96 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $13 | $12–$15 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $8.21 | $7.15–$9.42 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $16 | $14–$18 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $14 | $12–$16 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $17 | $15–$19 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $6.30 | $5.49–$7.33 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $14 | $12–$16 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $17 | $16–$20 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $10 | $8.85–$12 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $6.71 | $5.85–$7.80 |
| b117 | The Louvre | ISBN | $13 | $40 | $7.42 | $6.55–$8.41 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $12 | $10–$13 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $13 | $11–$14 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $8.85 | $7.71–$10 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $9.54 | $8.31–$11 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $49 | $44–$55 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $24 | $22–$27 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $33 | $30–$38 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $19 | $17–$21 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $16 | $14–$18 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $30 | $27–$33 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $24 | $21–$27 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $19 | $17–$21 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $4.84 | $4.22–$5.56 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $24 | $21–$27 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $9.07 | $8.10–$10 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $16 | $14–$18 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $14 | $12–$15 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $6.97 | $6.15–$7.90 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $21 | $19–$24 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $21 | $18–$23 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $124 | $109–$138 |
| b139 | Giving | ISBN | $85 | $3.85 | $60 | $54–$69 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $38 | $34–$43 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $35 | $31–$39 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $18 | $16–$20 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $5.42 | $4.55–$6.46 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $4.49 | $3.77–$5.35 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $4.55 | $3.81–$5.42 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $8.31 | $6.97–$9.78 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $5.77 | $4.84–$6.80 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $6.71 | $5.63–$8.00 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $13 | $11–$15 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $13 | $11–$16 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $7.42 | $6.23–$8.74 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $2.68 | $2.25–$3.24 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $11 | $9.30–$13 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $4.84 | $4.06–$5.77 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $6.38 | $5.49–$7.52 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $16 | $14–$19 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $6.88 | $5.77–$8.21 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $29 | $25–$34 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $12 | $9.66–$14 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $9.07 | $7.52–$11 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $10 | $8.96–$12 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $5.77 | $4.84–$6.97 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $19 | $17–$22 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $7.33 | $6.15–$8.74 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $5.70 | $4.78–$6.80 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $21 | $18–$24 |
| b167 | Great Maps | modern | $13 | $10 | $10 | $8.74–$12 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $7.06 | $5.92–$8.52 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $21 | $18–$24 |
| b170 | the English Language | modern | $12 | $12 | $12 | $9.78–$14 |
| b171 | the Castle | modern | $17 | $17 | $18 | $15–$20 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $17 | $14–$20 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $8.52 | $7.15–$10 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $8.31 | $6.88–$9.91 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $9.07 | $7.61–$11 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $26 | $22–$30 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $20 | $17–$23 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $29 | $25–$33 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $18 | $15–$21 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $17 | $14–$20 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $16 | $13–$18 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $37 | $31–$43 |
| b183 | Degas | modern | $23 | $14 | $14 | $12–$16 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $11 | $9.30–$13 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $7.90 | $6.88–$9.07 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $7.71 | $6.63–$8.96 |
| b187 | Joe Zucker | modern | $45 | $57 | $28 | $24–$33 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $21 | $19–$24 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $33 | $28–$38 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $39 | $33–$46 |
| b191 | History of Cartography | modern | $35 | $24 | $21 | $18–$24 |
| b192 | Persian Painting | modern | $30 | $17 | $13 | $11–$15 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $24 | $21–$28 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $12 | $10–$14 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $15 | $13–$17 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $8.63 | $7.42–$10 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $17 | $15–$20 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $18 | $15–$21 |
| b199 | The French Café | modern | $27 | $27 | $10 | $8.85–$12 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $45 | $39–$53 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $40 | $35–$47 |
| b202 | Lost Girls | modern | $66 | $37 | $57 | $49–$65 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $12 | $11–$14 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $36 | $30–$43 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $26 | $22–$30 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $33 | $29–$38 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $15 | $13–$18 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $49 | $43–$58 |
| b209 | Francis Bacon | modern | $240 | $160 | $187 | $163–$218 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $19 | $17–$22 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $19 | $16–$21 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $16 | $14–$19 |
| b213 | Digte | pre-1950 | $11 | — | $10 | $8.52–$12 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $13 | $11–$15 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $34 | $30–$39 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $11 | $9.30–$12 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $13 | $12–$15 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $21 | $18–$24 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $9.30 | $8.21–$11 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $16 | $14–$18 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $23 | $20–$26 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $23 | $20–$27 |
| b223 | Historic Houses of Early America | pre-1950 | $35 | $12 | $15 | $13–$17 |
| b224 | Many Inventions | pre-1950 | $28 | $50 | $9.07 | $7.90–$10 |
| b225 | Shakespeare's Comedy of the Merchant of  | pre-1950 | $20 | — | $13 | $11–$15 |
| b226 | Charles Auchester: a memorial | pre-1950 | $30 | — | $25 | $22–$29 |
| b227 | Michelangelo Architetto | pre-1950 | $45 | $45 | $32 | $28–$37 |
| b228 | Old Goriot | pre-1950 | $35 | $41 | $15 | $13–$17 |
| b229 | the Ocean of Theosophy | pre-1950 | $35 | $58 | $10 | $8.85–$12 |
| b230 | Charles H. Taylor: builder of the Boston | pre-1950 | $25 | $29 | $20 | $17–$23 |
| b231 | Practical Paper-making: a manual for pap | pre-1950 | $40 | — | $30 | $26–$34 |
| b232 | Printing of To-day: An Illustrated Surve | pre-1950 | $45 | $35 | $26 | $23–$30 |
| b233 | Stanley Gibbons Monthly Journal, vol. XV | pre-1950 | $45 | — | $35 | $31–$40 |
| b234 | Journalism in California: by John P. You | pre-1950 | $40 | $18 | $21 | $19–$24 |
| b235 | the Works of Virgil | pre-1950 | $20 | — | $17 | $15–$19 |
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $24 | $21–$27 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $20 | $17–$22 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $27 | $23–$31 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $23 | $21–$27 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $19 | $16–$22 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $40 | $35–$46 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $22 | $19–$25 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $27 | $24–$31 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $84 | $74–$96 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $22 | $19–$25 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $25 | $22–$29 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $49 | $43–$56 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $31 | $27–$36 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $35 | $31–$40 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $30 | $27–$35 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×1.21 | 70/216 |
| Good+ without shipping (v2) | 216 | ×0.77 | 138/216 |
| Good+ without shipping (round 1) | 7 | ×0.81 | 4/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×1.14 | 88/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.21; tightest b244 ×0.42, b239 ×0.48, b87 ×0.48, b60 ×0.52.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 38 of 216.
- b30 My Travels in Europe and America, 1893: consensus $866 vs ceiling $28 (×30.99); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $60 vs ceiling $3.85 (×15.70); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $35 vs ceiling $4.17 (×8.34); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.16); P(the listing is a mismatch) = 1.00
- b193 the Life and Adventures of Nicholas Nickleby: consensus $24 vs ceiling $5.17 (×4.67); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $44 vs ceiling $11 (×3.80); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $33 vs ceiling $9.91 (×3.38); P(the listing is a mismatch) = 1.00
- b204 Leonardo da Vinci: consensus $37 vs ceiling $14 (×2.64); P(the listing is a mismatch) = 0.85
- b244 History of Western Philosophy: and its connection : consensus $89 vs ceiling $35 (×2.56); P(the listing is a mismatch) = 0.08
- b239 the Outline of History: being a plain history of l: consensus $24 vs ceiling $11 (×2.18); P(the listing is a mismatch) = 0.04
- b87 the Gospel of the Red Man: an indian bible: consensus $47 vs ceiling $22 (×2.14); P(the listing is a mismatch) = 0.04
- b60 Moonlight: consensus $101 vs ceiling $49 (×2.06); P(the listing is a mismatch) = 0.08
- b142 Time Rhythm and Repose: consensus $19 vs ceiling $10 (×1.85); P(the listing is a mismatch) = 0.04
- b158 The Annals of San Francisco: Together with the Con: consensus $32 vs ceiling $18 (×1.74); P(the listing is a mismatch) = 0.09
- b120 The Scots: A Photohistory: consensus $9.42 vs ceiling $5.44 (×1.73); P(the listing is a mismatch) = 0.03
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.70); P(the listing is a mismatch) = 0.03
- b73 Helena's Household: tale of Rome in the first cent: consensus $55 vs ceiling $33 (×1.69); P(the listing is a mismatch) = 0.01
- b78 the Celtic Temperament: and other essays: consensus $56 vs ceiling $33 (×1.68); P(the listing is a mismatch) = 0.01
- b202 Lost Girls: consensus $62 vs ceiling $37 (×1.66); P(the listing is a mismatch) = 0.06
- b194 Cézanne: The Late Work: consensus $13 vs ceiling $7.75 (×1.66); P(the listing is a mismatch) = 0.07
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $68 vs ceiling $41 (×1.66); P(the listing is a mismatch) = 0.01
- b188 The Tarim Mummies: Ancient China and the Mystery o: consensus $23 vs ceiling $15 (×1.54); P(the listing is a mismatch) = 0.04
- b96 Medicine: An Illustrated History: consensus $7.80 vs ceiling $5.48 (×1.42); P(the listing is a mismatch) = 0.01
- b81 the Judicial Murder of Mary E. Surratt: consensus $176 vs ceiling $125 (×1.41); P(the listing is a mismatch) = 0.01
- b103 Above Mexico City: a new collection of original an: consensus $10 vs ceiling $7.24 (×1.40); P(the listing is a mismatch) = 0.01
- b107 the Vanguard Landscapes and Gardens of Martha Schw: consensus $14 vs ceiling $9.98 (×1.39); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $40 vs ceiling $29 (×1.38); P(the listing is a mismatch) = 0.01
- b250 Golden Thoughts on Mother, Home and Heaven: From p: consensus $31 vs ceiling $23 (×1.37); P(the listing is a mismatch) = 0.01
- b136 The Life and Work of Winslow Homer: consensus $22 vs ceiling $16 (×1.35); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $37 vs ceiling $27 (×1.34); P(the listing is a mismatch) = 0.01
- b100 Monotype: mediums and methods for painterly printm: consensus $5.99 vs ceiling $4.50 (×1.33); P(the listing is a mismatch) = 0.01
- b114 "the World of Art" Movement in Early 20th-Century : consensus $18 vs ceiling $14 (×1.32); P(the listing is a mismatch) = 0.01
- b126 Hometowns: An American Pilgrimage: consensus $16 vs ceiling $12 (×1.31); P(the listing is a mismatch) = 0.01
- b80 the United States with Excursions to Mexico, Cuba,: consensus $115 vs ceiling $89 (×1.28); P(the listing is a mismatch) = 0.01
- b24 The Works of William Shakespeare: Complete: consensus $13 vs ceiling $9.99 (×1.27); P(the listing is a mismatch) = 0.01
- b110 Shamanic Regalia: In the Far North: consensus $14 vs ceiling $11 (×1.27); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $16 vs ceiling $13 (×1.26); P(the listing is a mismatch) = 0.01
- b223 Historic Houses of Early America: consensus $15 vs ceiling $12 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.07. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.41 | 0.32 | -0.00 | -0.0 | -0.06 | -1.2 | 2.2 |
| haiku55-low | ×1.41 | 0.49 | +0.01 | +0.0 | -0.14 | -1.8 | 1.9 |
| terra61-low | ×1.29 | 0.32 | -0.08 | -0.7 | -0.02 | -0.4 | 1.3 |
| sonnet55-low | ×1.05 | 0.77 | -0.21 | -0.7 | -0.45 | **-3.8** | 0.1 |
| haiku55-medium | ×1.39 | 0.41 | -0.16 | -1.0 | -0.15 | **-2.3** | 2.1 |
| sol61-low | ×1.25 | 0.21 | +0.08 | **+2.8** | +0.02 | +1.4 | 2.4 |
| terra61-medium | ×1.27 | 0.19 | +0.06 | **+2.2** | +0.04 | **+3.2** | 2.8 |
| haiku55-high | ×1.35 | 0.38 | -0.04 | -0.3 | -0.05 | -0.9 | 2.9 |
| terra61-high | ×1.25 | 0.25 | +0.20 | **+2.2** | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.36 | 0.35 | -0.11 | -0.9 | -0.05 | -1.0 | 5.6 |
| sol62-medium | ×1.10 | 0.18 | +0.01 | +0.2 | +0.03 | **+2.1** | 5.8 |
| sol62-high | ×1.11 | 0.22 | +0.08 | **+2.6** | +0.04 | **+2.4** | 10.0 |
| astra62-high | ×1.03 | 0.24 | +0.14 | +1.6 | +0.12 | **+3.2** | 7.0 |
| bf1_good | ×0.69 | 0.63 | +nan | +nan | +0.33 | +1.3 | — |
| reference | ×1.49 | 0.51 | +0.11 | +1.6 | -0.00 | -0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b152 ×1.44; b162 ×1.44; b168 ×1.44; b174 ×1.44; b160 ×1.44

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $866)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.63; annotators say $23)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $21)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $33)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $44)
- b117's BookFinder ceiling ($40) looks like a mismatch (P = 0.74; annotators say $7.33)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $60)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $35)
- b193's BookFinder ceiling ($5.17) looks like a mismatch (P = 1.00; annotators say $24)
- b198's BookFinder ceiling ($231) looks like a mismatch (P = 0.96; annotators say $17)
- b204's BookFinder ceiling ($14) looks like a mismatch (P = 0.85; annotators say $37)
- sonnet55-low's error drifts with value (slope -0.45, z -3.8)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.15, z -2.3)
- sol61-low errs differently on pre-1950 books (+0.08 log, z +2.8)
- terra61-medium errs differently on pre-1950 books (+0.06 log, z +2.2)
- terra61-medium's error drifts with value (slope +0.04, z +3.2)
- terra61-high errs differently on pre-1950 books (+0.20 log, z +2.2)
- sol62-medium's error drifts with value (slope +0.03, z +2.1)
- sol62-high errs differently on pre-1950 books (+0.08 log, z +2.6)
- sol62-high's error drifts with value (slope +0.04, z +2.4)
- astra62-high's error drifts with value (slope +0.12, z +3.2)

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 20 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950, no ISBN (79) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.24, σ 0.17 | ×1.21, σ 0.23 | ×1.31, σ 0.18 | ×1.25, σ 0.21 |
| terra61-medium | ×1.26, σ 0.17 | ×1.24, σ 0.20 | ×1.31, σ 0.18 | ×1.27, σ 0.19 |
| sol62-high | ×1.11, σ 0.16 | ×1.07, σ 0.24 | ×1.15, σ 0.21 | ×1.11, σ 0.22 |
| bookfinder | ×1.14, σ 0.39 (up 0.47 / down 0.30), mismatch 0.06, hit 93% | ×1.36, σ 0.47 (up 0.64 / down 0.25), mismatch 0.09, hit 81% | ×1.42, σ 0.64 (up 0.84 / down 0.40), mismatch 0.04, hit 68% | up 0.66 / down 0.32, mismatch 0.07 |
| value prior (median, spread) | $8, ×1.9 | $11, ×2.0 | $21, ×2.1 | |

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 93% of ISBN books, 81% of no ISBN, 1950+ or undated books, 68% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.65 |
| 1 | terra61-medium | 0.048 | 1.73 |
| 2 | sol61-low | 0.062 | 1.35 |
| 3 | sol62-high | 0.256 | 1.27 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.306
- sol61-low: +0.229
- sol62-high: +0.085

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 64% | 100% | 67% | 0% | 0.090 | 0.28 | terra61-medium → sol61-low |
| $10–$30 | 34% | 100% | 100% | 5% | 0.124 | 0.82 | terra61-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 96% | 0.357 | 4.69 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 79% | 4% | 0.107 | 0.55 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 48% | 100% | 71% | 0% | 0.092 | 0.37 | terra61-medium → sol61-low |
| $10–$30 | 46% | 100% | 100% | 9% | 0.132 | 1.23 | terra61-medium → sol61-low |
| $30–$100 | 6% | 100% | 100% | 95% | 0.353 | 6.60 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 86% | 10% | 0.127 | 1.16 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 16% | 100% | 90% | 0% | 0.104 | 0.39 | terra61-medium → sol61-low |
| $10–$30 | 53% | 100% | 100% | 15% | 0.148 | 1.61 | terra61-medium → sol61-low |
| $30–$100 | 30% | 100% | 100% | 98% | 0.362 | 5.22 | terra61-medium → sol61-low → sol62-high |
| $100– | 2% | 100% | 100% | 100% | 0.366 | 10.41 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 98% | 39% | 0.209 | 2.66 | |

Candidates the menu passed over: bookfinder ($0.072)

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.42 | — | 1.28 | 0.140 | 10% |  | 250 |
| cascade | 1.44 | +0.02 ± 0.01 | 1.31 | 0.134 | 1% |  | 250 |
| greedy, ≤3 tiers | 1.44 | +0.02 ± 0.01 | 1.31 | 0.133 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 1.44 | +0.02 ± 0.01 | 1.31 | 0.133 | 0% |  | 250 |
| cascade, then BookFinder ceiling | 1.45 | +0.03 ± 0.02 | 1.24 | 0.205 | 100% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.45 | +0.03 ± 0.02 | 1.25 | 0.203 | 100% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 1.51 | +0.09 ± 0.06 | 1.40 | 0.110 | 12% |  | 250 |
| menu: sol61-low + terra61-medium | 1.55 | +0.13 ± 0.05 | 1.45 | 0.102 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 1.55 | +0.13 ± 0.06 | 1.38 | 0.173 | 100% |  | 250 |
| menu: terra61-medium + sol62-high | 1.77 | +0.35 ± 0.12 | 1.64 | 0.131 | 0% | 5 | 250 |
| BookFinder first, then terra61-medium + sol62-high | 1.78 | +0.35 ± 0.13 | 1.60 | 0.180 | 100% | 1 | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 1.84 | +0.42 ± 0.14 | 1.70 | 0.142 | 22% | 4 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 1.94 | +0.51 ± 0.16 | 1.76 | 0.177 | 26% | 12 | 250 |
| menu: sol61-low + sol62-high | 1.99 | +0.56 ± 0.16 | 1.81 | 0.177 | 0% | 17 | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.00 | +0.57 ± 0.16 | 1.78 | 0.216 | 100% | 8 | 250 |
| menu: terra61-medium | 2.05 | +0.62 ± 0.17 | 2.00 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.05 | +0.62 ± 0.17 | 2.00 | 0.048 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 2.08 | +0.66 ± 0.17 | 2.01 | 0.068 | 30% |  | 250 |
| BookFinder first, then terra61-medium | 2.10 | +0.68 ± 0.17 | 1.98 | 0.120 | 100% |  | 250 |
| menu: bookfinder + sol61-low | 2.35 | +0.93 ± 0.26 | 2.26 | 0.090 | 42% |  | 250 |
| BookFinder first, then sol61-low | 2.39 | +0.97 ± 0.25 | 2.26 | 0.134 | 100% |  | 250 |
| menu: sol61-low | 2.44 | +1.02 ± 0.27 | 2.38 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.44 | +1.02 ± 0.27 | 2.38 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol62-high | 2.74 | +1.32 ± 0.27 | 2.41 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 2.87 | +1.45 ± 0.27 | 2.59 | 0.288 | 47% | 53 | 250 |
| menu: sol62-high | 3.06 | +1.64 ± 0.32 | 2.80 | 0.256 | 0% | 53 | 250 |
| sol61-low (raw) | 5.10 | +3.68 ± 0.52 | 5.04 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 5.22 | +3.80 ± 0.43 | 5.18 | 0.048 | 0% |  | 250 |
| fixed routing | 5.47 | +4.15 ± 0.82 | 5.39 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 6.18 | +4.76 ± 0.81 | 6.11 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.18 | +4.76 ± 0.81 | 6.11 | 0.072 | 100% |  | 250 |
| prior only | 7.27 | +5.85 ± 0.84 | 7.27 | 0.000 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: sol61-low + sol62-high | 1.78 | — | 1.63 | 0.144 | 0% |  | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.81 | +0.03 ± 0.02 | 1.64 | 0.167 | 30% |  | 30 |
| menu: bookfinder + sol61-low | 1.86 | +0.08 ± 0.14 | 1.77 | 0.093 | 44% |  | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.87 | +0.09 ± 0.05 | 1.66 | 0.206 | 100% |  | 30 |
| BookFinder first, then sol61-low | 1.88 | +0.10 ± 0.14 | 1.73 | 0.142 | 100% |  | 30 |
| menu: sol61-low | 1.88 | +0.10 ± 0.18 | 1.82 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 1.88 | +0.10 ± 0.18 | 1.82 | 0.060 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.88 | +0.10 ± 0.14 | 1.74 | 0.137 | 12% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.91 | +0.14 ± 0.14 | 1.71 | 0.202 | 100% |  | 30 |
| cascade, then BookFinder ceiling | 1.92 | +0.14 ± 0.14 | 1.71 | 0.209 | 100% |  | 30 |
| BookFinder first, then terra61-medium + sol62-high | 1.97 | +0.19 ± 0.15 | 1.78 | 0.187 | 100% |  | 30 |
| greedy, ≤3 tiers | 1.98 | +0.20 ± 0.17 | 1.85 | 0.128 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.98 | +0.20 ± 0.17 | 1.85 | 0.128 | 0% |  | 30 |
| cascade | 1.98 | +0.20 ± 0.17 | 1.85 | 0.130 | 4% |  | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 2.00 | +0.22 ± 0.14 | 1.86 | 0.133 | 27% |  | 30 |
| menu: sol61-low + terra61-medium | 2.01 | +0.23 ± 0.21 | 1.91 | 0.102 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 2.03 | +0.25 ± 0.20 | 1.92 | 0.113 | 14% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium | 2.06 | +0.28 ± 0.21 | 1.88 | 0.183 | 100% |  | 30 |
| menu: terra61-medium + sol62-high | 2.08 | +0.30 ± 0.18 | 1.97 | 0.113 | 0% |  | 30 |
| BookFinder first, then terra61-medium | 2.13 | +0.36 ± 0.25 | 2.00 | 0.130 | 100% |  | 30 |
| menu: terra61-medium | 2.16 | +0.38 ± 0.26 | 2.11 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 2.16 | +0.38 ± 0.26 | 2.11 | 0.048 | 0% |  | 30 |
| menu: bookfinder + terra61-medium | 2.16 | +0.39 ± 0.25 | 2.09 | 0.076 | 37% |  | 30 |
| terra61-high (bias-corrected) | 2.21 | +0.43 ± 0.31 | 2.13 | 0.083 | 0% |  | 30 |
| menu: sol62-high | 2.41 | +0.63 ± 0.24 | 2.17 | 0.244 | 0% |  | 30 |
| sol62-high (bias-corrected) | 2.41 | +0.63 ± 0.24 | 2.17 | 0.244 | 0% |  | 30 |
| menu: bookfinder + sol62-high | 2.44 | +0.66 ± 0.23 | 2.17 | 0.273 | 40% |  | 30 |
| BookFinder first, then sol62-high | 2.49 | +0.71 ± 0.23 | 2.16 | 0.325 | 100% |  | 30 |
| sol62-medium (bias-corrected) | 2.49 | +0.71 ± 0.38 | 2.36 | 0.125 | 0% |  | 30 |
| sol62-high (raw) | 2.64 | +0.86 ± 0.60 | 2.39 | 0.244 | 0% |  | 30 |
| astra62-high (bias-corrected) | 2.69 | +0.91 ± 0.37 | 2.26 | 0.423 | 0% |  | 30 |
| luna6-low (bias-corrected) | 2.82 | +1.04 ± 0.47 | 2.80 | 0.023 | 0% |  | 30 |
| terra61-low (bias-corrected) | 2.89 | +1.12 ± 0.43 | 2.87 | 0.022 | 0% |  | 30 |
| sol62-medium (raw) | 2.98 | +1.21 ± 1.03 | 2.86 | 0.125 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 3.22 | +1.44 ± 0.68 | 3.15 | 0.066 | 0% |  | 30 |
| astra62-high (raw) | 3.30 | +1.52 ± 1.07 | 2.87 | 0.423 | 0% |  | 30 |
| fixed routing | 3.56 | +1.78 ± 0.62 | 3.46 | 0.104 | 83% |  | 30 |
| haiku55-medium (bias-corrected) | 3.66 | +1.88 ± 0.76 | 3.64 | 0.023 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 4.22 | +2.44 ± 1.20 | 4.19 | 0.030 | 0% |  | 30 |
| haiku55-low (bias-corrected) | 4.29 | +2.51 ± 1.08 | 4.27 | 0.020 | 0% |  | 30 |
| terra61-high (raw) | 4.46 | +2.69 ± 1.30 | 4.38 | 0.083 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 4.88 | +3.10 ± 1.22 | 4.79 | 0.081 | 100% |  | 30 |
| menu: bookfinder | 4.88 | +3.10 ± 1.22 | 4.79 | 0.081 | 100% |  | 30 |
| sol61-low (raw) | 5.12 | +3.35 ± 1.33 | 5.06 | 0.060 | 0% |  | 30 |
| terra61-medium (raw) | 5.25 | +3.48 ± 1.45 | 5.21 | 0.048 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 5.82 | +4.05 ± 1.16 | 5.81 | 0.017 | 0% |  | 30 |
| prior only | 6.35 | +4.57 ± 1.51 | 6.35 | 0.000 | 0% |  | 30 |
| luna6-low (raw) | 6.67 | +4.89 ± 1.60 | 6.65 | 0.023 | 0% |  | 30 |
| terra61-low (raw) | 6.89 | +5.11 ± 1.78 | 6.87 | 0.022 | 0% |  | 30 |
| haiku55-xhigh (raw) | 7.53 | +5.75 ± 2.09 | 7.47 | 0.066 | 0% |  | 30 |
| haiku55-high (raw) | 7.83 | +6.06 ± 2.67 | 7.80 | 0.030 | 0% |  | 30 |
| haiku55-medium (raw) | 8.04 | +6.27 ± 2.32 | 8.02 | 0.023 | 0% |  | 30 |
| sonnet55-low (raw) | 9.72 | +7.94 ± 2.38 | 9.70 | 0.017 | 0% |  | 30 |
| haiku55-low (raw) | 9.74 | +7.96 ± 3.02 | 9.72 | 0.020 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: terra61-medium | 2.84 | — | 2.80 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.84 | +0.00 ± 0.00 | 2.80 | 0.048 | 0% |  | 250 |
| menu: bookfinder + sol61-low + sol62-high | 2.87 | +0.03 ± 0.12 | 2.70 | 0.177 | 26% | 12 | 250 |
| menu: sol61-low + sol62-high | 2.93 | +0.08 ± 0.16 | 2.75 | 0.177 | 0% | 17 | 250 |
| menu: terra61-medium + sol62-high | 2.94 | +0.09 ± 0.20 | 2.80 | 0.131 | 0% | 5 | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.96 | +0.11 ± 0.11 | 2.74 | 0.216 | 100% | 8 | 250 |
| menu: bookfinder + terra61-medium | 2.99 | +0.14 ± 0.14 | 2.92 | 0.068 | 30% |  | 250 |
| BookFinder first, then terra61-medium | 3.01 | +0.16 ± 0.14 | 2.89 | 0.120 | 100% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 3.01 | +0.16 ± 0.18 | 2.90 | 0.110 | 12% |  | 250 |
| menu: bookfinder + sol61-low | 3.01 | +0.17 ± 0.24 | 2.92 | 0.090 | 42% |  | 250 |
| BookFinder first, then sol61-low | 3.07 | +0.23 ± 0.24 | 2.94 | 0.134 | 100% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 3.08 | +0.23 ± 0.23 | 2.93 | 0.142 | 22% | 4 | 250 |
| menu: sol61-low | 3.08 | +0.23 ± 0.25 | 3.01 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 3.08 | +0.23 ± 0.25 | 3.01 | 0.062 | 0% |  | 250 |
| menu: sol61-low + terra61-medium | 3.08 | +0.24 ± 0.20 | 2.98 | 0.102 | 0% |  | 250 |
| BookFinder first, then terra61-medium + sol62-high | 3.10 | +0.26 ± 0.20 | 2.92 | 0.180 | 100% | 1 | 250 |
| BookFinder first, then sol61-low + terra61-medium | 3.20 | +0.35 ± 0.20 | 3.02 | 0.173 | 100% |  | 250 |
| BookFinder first, then sol62-high | 3.20 | +0.35 ± 0.21 | 2.87 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 3.31 | +0.47 ± 0.22 | 3.03 | 0.288 | 47% | 53 | 250 |
| menu: sol62-high | 3.43 | +0.59 ± 0.26 | 3.18 | 0.256 | 0% | 53 | 250 |
| cascade | 3.65 | +0.80 ± 0.25 | 3.51 | 0.134 | 1% |  | 250 |
| greedy, ≤3 tiers | 3.65 | +0.80 ± 0.25 | 3.51 | 0.133 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 3.65 | +0.80 ± 0.25 | 3.51 | 0.133 | 0% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 3.72 | +0.88 ± 0.25 | 3.58 | 0.140 | 10% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 3.92 | +1.08 ± 0.26 | 3.72 | 0.203 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 3.94 | +1.09 ± 0.26 | 3.73 | 0.205 | 100% |  | 250 |
| sol61-low (raw) | 5.58 | +2.73 ± 0.48 | 5.52 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 5.80 | +2.96 ± 0.38 | 5.75 | 0.048 | 0% |  | 250 |
| fixed routing | 5.82 | +3.41 ± 0.81 | 5.73 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 6.31 | +3.47 ± 0.72 | 6.24 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.31 | +3.47 ± 0.72 | 6.24 | 0.072 | 100% |  | 250 |
| prior only | 7.27 | +4.43 ± 0.73 | 7.27 | 0.000 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250, sol62-high 250/250, bookfinder 25/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.29 | — | 1.16 | 0.130 | 5% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 1.31 | +0.02 ± 0.01 | 1.18 | 0.126 | 0% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium | 1.31 | +0.02 ± 0.05 | 1.21 | 0.104 | 8% |  | 160 |
| menu: sol61-low + terra61-medium | 1.33 | +0.04 ± 0.05 | 1.23 | 0.099 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.34 | +0.05 ± 0.02 | 1.14 | 0.193 | 100% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium | 1.35 | +0.06 ± 0.05 | 1.18 | 0.166 | 100% |  | 160 |
| menu: bookfinder + sol61-low + sol62-high | 1.53 | +0.24 ± 0.08 | 1.36 | 0.172 | 18% | 7 | 160 |
| BookFinder first, then sol61-low + sol62-high | 1.56 | +0.27 ± 0.08 | 1.36 | 0.200 | 100% | 1 | 160 |
| BookFinder first, then terra61-medium + sol62-high | 1.64 | +0.35 ± 0.13 | 1.45 | 0.190 | 100% |  | 160 |
| menu: sol61-low + sol62-high | 1.64 | +0.35 ± 0.09 | 1.48 | 0.159 | 0% | 7 | 160 |
| menu: bookfinder + terra61-medium + sol62-high | 1.74 | +0.45 ± 0.18 | 1.58 | 0.152 | 14% | 6 | 160 |
| menu: terra61-medium + sol62-high | 1.74 | +0.45 ± 0.17 | 1.59 | 0.145 | 0% | 7 | 160 |
| menu: bookfinder + terra61-medium | 1.76 | +0.47 ± 0.18 | 1.70 | 0.061 | 23% |  | 160 |
| BookFinder first, then terra61-medium | 1.79 | +0.50 ± 0.18 | 1.68 | 0.117 | 100% |  | 160 |
| menu: terra61-medium | 1.84 | +0.55 ± 0.19 | 1.79 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 1.84 | +0.55 ± 0.19 | 1.79 | 0.047 | 0% |  | 160 |
| menu: bookfinder + sol61-low | 2.02 | +0.73 ± 0.32 | 1.94 | 0.080 | 26% |  | 160 |
| BookFinder first, then sol61-low | 2.06 | +0.77 ± 0.32 | 1.93 | 0.132 | 100% |  | 160 |
| menu: sol61-low | 2.17 | +0.88 ± 0.33 | 2.11 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 2.17 | +0.88 ± 0.33 | 2.11 | 0.061 | 0% |  | 160 |
| BookFinder first, then sol62-high | 2.62 | +1.33 ± 0.37 | 2.29 | 0.327 | 100% | 53 | 160 |
| menu: bookfinder + sol62-high | 2.92 | +1.63 ± 0.37 | 2.65 | 0.271 | 17% | 53 | 160 |
| menu: sol62-high | 3.03 | +1.74 ± 0.43 | 2.78 | 0.257 | 0% | 53 | 160 |
| menu: bookfinder | 4.73 | +3.44 ± 0.66 | 4.66 | 0.070 | 100% |  | 160 |

## Selection

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium** (API 11.0¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium** | +0.09 ± 0.06 | +0.25 ± 0.20 | +0.16 ± 0.18 | +0.02 ± 0.05 | 1.4 | 11.0 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.13 ± 0.06 | +0.28 ± 0.21 | +0.35 ± 0.20 | +0.06 ± 0.05 | 2.0 | 17.3 | no |
| menu: sol61-low + terra61-medium | +0.13 ± 0.05 | +0.23 ± 0.21 | +0.24 ± 0.20 | +0.04 ± 0.05 | 2.5 | 10.2 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.35 ± 0.13 | +0.19 ± 0.15 | +0.26 ± 0.20 | +0.35 ± 0.13 | 2.6 | 18.0 | no |
| menu: terra61-medium + sol62-high | +0.35 ± 0.12 | +0.30 ± 0.18 | +0.09 ± 0.20 | +0.45 ± 0.17 | 3.0 | 13.1 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.42 ± 0.14 | +0.22 ± 0.14 | +0.23 ± 0.23 | +0.45 ± 0.18 | 3.0 | 14.2 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.51 ± 0.16 | +0.03 ± 0.02 | +0.03 ± 0.12 | +0.24 ± 0.08 | 3.2 | 17.7 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.01 | +0.20 ± 0.17 | +0.80 ± 0.25 | +0.02 ± 0.01 | 3.3 | 13.3 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | best | +0.10 ± 0.14 | +0.88 ± 0.25 | best | 3.5 | 14.0 | no |
| BookFinder first, then sol61-low + sol62-high | +0.57 ± 0.16 | +0.09 ± 0.05 | +0.11 ± 0.11 | +0.27 ± 0.08 | 3.6 | 21.6 | no |
| menu: bookfinder + sol61-low | +0.93 ± 0.26 | +0.08 ± 0.14 | +0.17 ± 0.24 | +0.73 ± 0.32 | 3.6 | 9.0 | no |
| menu: terra61-medium | +0.62 ± 0.17 | +0.38 ± 0.26 | best | +0.55 ± 0.19 | 3.7 | 4.8 | no |
| menu: bookfinder + terra61-medium | +0.66 ± 0.17 | +0.39 ± 0.25 | +0.14 ± 0.14 | +0.47 ± 0.18 | 3.8 | 6.8 | no |
| BookFinder first, then sol61-low | +0.97 ± 0.25 | +0.10 ± 0.14 | +0.23 ± 0.24 | +0.77 ± 0.32 | 3.8 | 13.4 | no |
| menu: sol61-low | +1.02 ± 0.27 | +0.10 ± 0.18 | +0.23 ± 0.25 | +0.88 ± 0.33 | 3.8 | 6.2 | no |
| menu: sol61-low + sol62-high | +0.56 ± 0.16 | best | +0.08 ± 0.16 | +0.35 ± 0.09 | 3.9 | 17.7 | no |
| BookFinder first, then terra61-medium | +0.68 ± 0.17 | +0.36 ± 0.25 | +0.16 ± 0.14 | +0.50 ± 0.18 | 3.9 | 12.0 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.03 ± 0.02 | +0.14 ± 0.14 | +1.08 ± 0.26 | +0.05 ± 0.02 | 4.2 | 20.3 | no |
| BookFinder first, then sol62-high | +1.32 ± 0.27 | +0.71 ± 0.23 | +0.35 ± 0.21 | +1.33 ± 0.37 | 4.9 | 32.8 | no |
| menu: sol62-high | +1.64 ± 0.32 | +0.63 ± 0.24 | +0.59 ± 0.26 | +1.74 ± 0.43 | 5.2 | 25.6 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 14.0¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | best | +0.10 ± 0.14 | best | 0.7 | 14.0 | yes |
| menu: bookfinder + sol61-low + terra61-medium | +0.09 ± 0.06 | +0.25 ± 0.20 | +0.02 ± 0.05 | 1.4 | 11.0 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.01 | +0.20 ± 0.17 | +0.02 ± 0.01 | 1.5 | 13.3 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.13 ± 0.06 | +0.28 ± 0.21 | +0.06 ± 0.05 | 2.0 | 17.3 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.03 ± 0.02 | +0.14 ± 0.14 | +0.05 ± 0.02 | 2.5 | 20.3 | no |
| menu: sol61-low + terra61-medium | +0.13 ± 0.05 | +0.23 ± 0.21 | +0.04 ± 0.05 | 2.5 | 10.2 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.35 ± 0.13 | +0.19 ± 0.15 | +0.35 ± 0.13 | 2.6 | 18.0 | no |
| menu: terra61-medium + sol62-high | +0.35 ± 0.12 | +0.30 ± 0.18 | +0.45 ± 0.17 | 3.0 | 13.1 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.42 ± 0.14 | +0.22 ± 0.14 | +0.45 ± 0.18 | 3.0 | 14.2 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.51 ± 0.16 | +0.03 ± 0.02 | +0.24 ± 0.08 | 3.2 | 17.7 | no |
| BookFinder first, then sol61-low + sol62-high | +0.57 ± 0.16 | +0.09 ± 0.05 | +0.27 ± 0.08 | 3.6 | 21.6 | no |
| menu: bookfinder + sol61-low | +0.93 ± 0.26 | +0.08 ± 0.14 | +0.73 ± 0.32 | 3.6 | 9.0 | no |
| menu: terra61-medium | +0.62 ± 0.17 | +0.38 ± 0.26 | +0.55 ± 0.19 | 3.7 | 4.8 | no |
| menu: bookfinder + terra61-medium | +0.66 ± 0.17 | +0.39 ± 0.25 | +0.47 ± 0.18 | 3.8 | 6.8 | no |
| BookFinder first, then sol61-low | +0.97 ± 0.25 | +0.10 ± 0.14 | +0.77 ± 0.32 | 3.8 | 13.4 | no |
| menu: sol61-low | +1.02 ± 0.27 | +0.10 ± 0.18 | +0.88 ± 0.33 | 3.8 | 6.2 | no |
| menu: sol61-low + sol62-high | +0.56 ± 0.16 | best | +0.35 ± 0.09 | 3.9 | 17.7 | no |
| BookFinder first, then terra61-medium | +0.68 ± 0.17 | +0.36 ± 0.25 | +0.50 ± 0.18 | 3.9 | 12.0 | no |
| BookFinder first, then sol62-high | +1.32 ± 0.27 | +0.71 ± 0.23 | +1.33 ± 0.37 | 4.9 | 32.8 | no |
| menu: sol62-high | +1.64 ± 0.32 | +0.63 ± 0.24 | +1.74 ± 0.43 | 5.2 | 25.6 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.17 | terra61-medium → sol61-low | $2.00 | 0.20 | 0.103 |
| b02 | ISBN | $6.07 | $5.99 | terra61-medium → sol61-low | $3.00 | 0.35 | 0.100 |
| b03 | modern | $8.49 | $6.30 | terra61-medium | $2.00 | 0.67 | 0.039 |
| b04 | ISBN | $17 | $22 | terra61-medium → sol61-low | $11 | 0.58 | 0.101 |
| b05 | modern | $11 | $6.23 | terra61-medium → sol61-low | $2.00 | 0.74 | 0.090 |
| b06 | ISBN | $23 | $23 | terra61-medium → sol61-low | $10 | 1.02 | 0.106 |
| b07 | modern | $25 | $18 | terra61-medium → sol61-low → bookfinder | $9.00 | 0.62 | 0.165 |
| b08 | pre-1950 | $60 | $55 | terra61-medium → sol61-low → sol62-high | $52 | 4.66 | 0.569 |
| b09 | pre-1950 | $190 | $124 | terra61-medium → sol62-high → sol61-low | $118 | 12.38 | 0.435 |
| b10 | pre-1950 | $600 | $176 | terra61-medium → sol62-high → sol61-low | $182 | 12.59 | 0.436 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.65 | 0.131 |
| b12 | ISBN | $25 | $21 | terra61-medium → sol61-low → sol62-high | $12 | 2.36 | 0.489 |
| b13 | modern | $25 | $13 | sol61-low → terra61-medium | $7.00 | 0.76 | 0.137 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low | $6.00 | 0.61 | 0.099 |
| b15 | ISBN | $50 | $10 | terra61-medium → sol61-low | $5.00 | 0.39 | 0.100 |
| b16 | modern | $70 | $41 | terra61-medium → sol62-high → sol61-low | $41 | 2.67 | 0.413 |
| b17 | modern | $82 | $34 | terra61-medium → sol61-low → sol62-high | $14 | 18.01 | 0.323 |
| b18 | ISBN | $100 | $105 | terra61-medium → sol62-high → sol61-low | $110 | 6.90 | 0.288 |
| b19 | modern | $119 | $33 | terra61-medium → sol61-low → sol62-high | $31 | 4.80 | 0.378 |
| b20 | modern | $447 | $100 | terra61-medium → sol61-low → sol62-high | $82 | 12.30 | 0.333 |
| b21 | pre-1950 | $9.38 | $10 | terra61-medium → sol61-low | $4.00 | 0.70 | 0.119 |
| b22 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.85 | 0.137 |
| b23 | pre-1950 | $23 | $15 | terra61-medium → sol61-low | $7.00 | 0.48 | 0.091 |
| b24 | pre-1950 | $25 | $13 | terra61-medium → sol61-low | $6.00 | 0.37 | 0.137 |
| b25 | pre-1950 | $35 | $24 | terra61-medium → sol61-low | $12 | 0.82 | 0.218 |
| b26 | pre-1950 | $80 | $53 | terra61-medium → sol62-high → sol61-low | $56 | 3.63 | 0.403 |
| b27 | pre-1950 | $100 | $30 | terra61-medium → sol61-low → sol62-high | $32 | 6.85 | 0.454 |
| b28 | pre-1950 | $112 | $48 | terra61-medium → sol61-low → sol62-high | $51 | 3.54 | 0.452 |
| b29 | pre-1950 | $300 | $36 | terra61-medium → sol61-low → sol62-high | $34 | 3.38 | 0.537 |
| b30 | pre-1950 | $530 | $866 | terra61-medium → sol62-high → sol61-low | $824 | 67.29 | 0.718 |
| b31 | ISBN | $4.89 | $3.86 | terra61-medium → sol61-low | $1.00 | 0.37 | 0.091 |
| b32 | ISBN | $2.51 | $4.61 | terra61-medium → sol61-low | $2.00 | 0.15 | 0.090 |
| b33 | modern | $8.78 | $9.66 | terra61-medium → sol61-low | $5.00 | 0.57 | 0.099 |
| b34 | ISBN | $8.42 | $5.92 | terra61-medium → sol61-low | $2.00 | 0.19 | 0.100 |
| b35 | modern | $7.00 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.21 | 0.099 |
| b36 | ISBN | $7.97 | $4.97 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.118 |
| b37 | ISBN | $11 | $16 | terra61-medium → sol61-low | $8.00 | 0.57 | 0.099 |
| b38 | modern | $10 | $5.42 | terra61-medium → sol61-low | $3.00 | 0.87 | 0.119 |
| b39 | modern | $11 | $18 | terra61-medium → sol61-low | $9.00 | 1.01 | 0.101 |
| b40 | modern | $12 | $13 | sol61-low → terra61-medium | $7.00 | 0.81 | 0.134 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.128 |
| b42 | modern | $15 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.18 | 0.101 |
| b43 | modern | $40 | $21 | terra61-medium → sol61-low | $10 | 0.88 | 0.100 |
| b44 | modern | $36 | $29 | terra61-medium → sol61-low → sol62-high | $13 | 6.97 | 0.315 |
| b45 | ISBN | $25 | $14 | terra61-medium → sol61-low | $6.00 | 0.47 | 0.114 |
| b46 | modern | $24 | $19 | terra61-medium → sol61-low | $10 | 0.99 | 0.100 |
| b47 | ISBN | $45 | $28 | terra61-medium → sol61-low → sol62-high | $12 | 1.82 | 0.316 |
| b48 | modern | $52 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.29 | 0.087 |
| b49 | modern | $52 | $23 | sol61-low → terra61-medium | $10 | 1.28 | 0.101 |
| b50 | modern | $95 | $57 | terra61-medium → sol61-low → sol62-high | $57 | 4.98 | 0.456 |
| b51 | modern | $89 | $30 | terra61-medium → sol61-low → sol62-high | $14 | 10.62 | 0.358 |
| b52 | modern | $85 | $40 | terra61-medium → sol61-low → sol62-high | $38 | 3.76 | 0.367 |
| b53 | ISBN | $51 | $36 | terra61-medium → sol61-low → sol62-high | $36 | 2.69 | 0.291 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low | $10 | 0.86 | 0.117 |
| b55 | modern | $89 | $93 | terra61-medium → sol61-low → sol62-high | $88 | 7.64 | 0.362 |
| b56 | modern | $96 | $30 | terra61-medium → sol61-low → sol62-high | $14 | 11.18 | 0.492 |
| b57 | modern | $50 | $29 | terra61-medium → sol62-high → sol61-low | $33 | 9.39 | 0.472 |
| b58 | modern | $59 | $46 | terra61-medium → sol61-low → sol62-high | $39 | 10.12 | 0.522 |
| b59 | modern | $150 | $66 | terra61-medium → sol62-high → sol61-low | $68 | 5.83 | 0.412 |
| b60 | ISBN | $150 | $95 | terra61-medium → sol62-high → sol61-low | $90 | 6.60 | 0.388 |
| b61 | modern | $110 | $19 | terra61-medium → sol61-low | $8.00 | 1.32 | 0.130 |
| b62 | ISBN | $168 | $124 | terra61-medium → sol61-low → sol62-high | $119 | 9.18 | 0.440 |
| b63 | modern | $110 | $33 | sol61-low → terra61-medium → sol62-high | $31 | 5.09 | 0.350 |
| b64 | modern | $168 | $95 | terra61-medium → sol61-low → sol62-high | $83 | 13.05 | 0.367 |
| b65 | modern | $250 | $44 | terra61-medium → sol61-low → sol62-high | $40 | 5.01 | 0.586 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $6.00 | 0.53 | 0.156 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.50 | 0.093 |
| b68 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 0.79 | 0.147 |
| b69 | pre-1950 | $20 | $7.90 | terra61-medium → sol61-low | $3.00 | 0.33 | 0.119 |
| b70 | pre-1950 | $50 | $33 | terra61-medium → sol61-low → sol62-high | $38 | 4.83 | 0.581 |
| b71 | pre-1950 | $90 | $49 | terra61-medium → sol62-high → sol61-low | $44 | 4.37 | 0.355 |
| b72 | pre-1950 | $50 | $41 | terra61-medium → sol61-low → sol62-high | $42 | 3.35 | 0.379 |
| b73 | pre-1950 | $55 | $54 | terra61-medium → sol62-high → sol61-low | $52 | 4.02 | 0.544 |
| b74 | pre-1950 | $50 | $39 | terra61-medium → sol61-low → sol62-high | $42 | 3.43 | 0.416 |
| b75 | pre-1950 | $82 | $16 | terra61-medium → sol61-low | $7.00 | 1.01 | 0.114 |
| b76 | pre-1950 | $50 | $36 | terra61-medium → sol61-low → sol62-high | $39 | 4.04 | 0.329 |
| b77 | pre-1950 | $70 | $125 | terra61-medium → sol61-low → sol62-high | $137 | 12.08 | 0.425 |
| b78 | pre-1950 | $100 | $54 | terra61-medium → sol61-low → sol62-high | $60 | 6.20 | 0.553 |
| b79 | pre-1950 | $126 | $69 | terra61-medium → sol61-low → sol62-high | $68 | 6.20 | 0.410 |
| b80 | pre-1950 | $180 | $113 | terra61-medium → sol62-high → sol61-low | $115 | 10.26 | 0.341 |
| b81 | pre-1950 | $200 | $171 | terra61-medium → sol61-low → sol62-high | $180 | 14.16 | 0.396 |
| b82 | pre-1950 | $160 | $110 | terra61-medium → sol62-high → sol61-low | $110 | 8.50 | 0.330 |
| b83 | pre-1950 | $190 | $144 | terra61-medium → sol61-low → sol62-high | $137 | 11.10 | 0.575 |
| b84 | pre-1950 | $200 | $94 | terra61-medium → sol61-low → sol62-high | $93 | 7.75 | 0.396 |
| b85 | pre-1950 | $125 | $65 | terra61-medium → sol61-low → sol62-high | $66 | 5.04 | 0.338 |
| b86 | pre-1950 | $100 | $45 | terra61-medium → sol61-low → sol62-high | $45 | 4.05 | 0.474 |
| b87 | pre-1950 | $200 | $45 | terra61-medium → sol62-high → sol61-low | $45 | 3.83 | 0.418 |
| b88 | pre-1950 | $250 | $144 | terra61-medium → sol61-low → sol62-high | $149 | 11.88 | 0.588 |
| b89 | pre-1950 | $325 | $223 | terra61-medium → sol62-high → sol61-low | $223 | 18.23 | 0.348 |
| b90 | pre-1950 | $1,000 | $413 | terra61-medium → sol62-high → sol61-low | $445 | 38.17 | 0.511 |
| b91 | ISBN | $3.88 | $3.63 | terra61-medium | $1.00 | 0.23 | 0.039 |
| b92 | ISBN | $6.12 | $5.77 | terra61-medium | $2.00 | 0.15 | 0.044 |
| b93 | ISBN | $7.65 | $4.27 | terra61-medium → sol61-low | $2.00 | 0.30 | 0.101 |
| b94 | ISBN | $7.67 | $4.97 | terra61-medium | $2.00 | 0.10 | 0.040 |
| b95 | ISBN | $5.55 | $5.29 | terra61-medium | $2.00 | 0.12 | 0.040 |
| b96 | ISBN | $6.69 | $7.52 | terra61-medium → sol61-low | $4.00 | 0.77 | 0.119 |
| b97 | ISBN | $5.48 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.23 | 0.100 |
| b98 | ISBN | $8.96 | $10 | terra61-medium → sol61-low | $5.00 | 0.51 | 0.090 |
| b99 | ISBN | $7.39 | $3.08 | terra61-medium | $1.00 | 0.02 | 0.039 |
| b100 | ISBN | $7.45 | $5.85 | terra61-medium → sol61-low | $3.00 | 0.57 | 0.124 |
| b101 | ISBN | $7.50 | $5.77 | terra61-medium → sol61-low | $2.00 | 0.29 | 0.092 |
| b102 | ISBN | $5.87 | $10 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.098 |
| b103 | ISBN | $5.96 | $9.78 | terra61-medium → sol61-low | $5.00 | 0.56 | 0.091 |
| b104 | ISBN | $6.13 | $6.30 | terra61-medium → sol61-low | $3.00 | 0.32 | 0.118 |
| b105 | ISBN | $5.12 | $6.15 | terra61-medium → sol61-low | $3.00 | 0.41 | 0.099 |
| b106 | ISBN | $7.63 | $7.80 | terra61-medium → sol61-low | $4.00 | 0.60 | 0.099 |
| b107 | ISBN | $11 | $13 | terra61-medium → sol61-low | $6.00 | 0.52 | 0.099 |
| b108 | ISBN | $10 | $8.21 | terra61-medium → sol61-low | $4.00 | 0.46 | 0.091 |
| b109 | ISBN | $20 | $16 | terra61-medium → sol61-low | $6.00 | 0.88 | 0.090 |
| b110 | ISBN | $18 | $14 | terra61-medium → sol61-low | $7.00 | 0.65 | 0.092 |
| b111 | ISBN | $13 | $17 | terra61-medium → sol61-low | $8.00 | 0.58 | 0.118 |
| b112 | ISBN | $11 | $6.30 | terra61-medium → sol61-low | $2.00 | 0.63 | 0.090 |
| b113 | ISBN | $10 | $14 | terra61-medium → sol61-low | $7.00 | 0.61 | 0.100 |
| b114 | ISBN | $13 | $17 | terra61-medium → sol61-low | $9.00 | 0.82 | 0.091 |
| b115 | ISBN | $11 | $10 | terra61-medium → sol61-low | $4.00 | 0.41 | 0.146 |
| b116 | ISBN | $10 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.20 | 0.090 |
| b117 | ISBN | $13 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.32 | 0.099 |
| b118 | ISBN | $11 | $12 | terra61-medium → sol61-low | $5.00 | 0.46 | 0.099 |
| b119 | ISBN | $15 | $13 | terra61-medium → sol61-low | $6.00 | 0.56 | 0.145 |
| b120 | ISBN | $12 | $8.85 | terra61-medium → sol61-low | $4.00 | 0.30 | 0.099 |
| b121 | ISBN | $11 | $9.54 | terra61-medium → sol61-low | $4.00 | 0.46 | 0.110 |
| b122 | ISBN | $42 | $49 | terra61-medium → sol62-high → sol61-low | $51 | 3.67 | 0.440 |
| b123 | ISBN | $28 | $24 | terra61-medium → sol61-low | $11 | 1.28 | 0.119 |
| b124 | ISBN | $28 | $33 | terra61-medium → sol62-high → sol61-low | $33 | 4.91 | 0.280 |
| b125 | ISBN | $23 | $19 | terra61-medium → sol61-low | $8.00 | 0.90 | 0.093 |
| b126 | ISBN | $30 | $16 | terra61-medium → sol61-low | $7.00 | 0.52 | 0.099 |
| b127 | ISBN | $31 | $30 | terra61-medium → sol61-low → sol62-high | $14 | 6.96 | 0.415 |
| b128 | ISBN | $33 | $24 | terra61-medium → sol61-low | $11 | 1.41 | 0.092 |
| b129 | ISBN | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.69 | 0.098 |
| b130 | ISBN | $20 | $4.84 | terra61-medium | $2.00 | 0.06 | 0.039 |
| b131 | ISBN | $27 | $24 | terra61-medium → sol61-low | $10 | 0.91 | 0.099 |
| b132 | ISBN | $46 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.28 | 0.154 |
| b133 | ISBN | $23 | $16 | terra61-medium → sol61-low | $7.00 | 0.82 | 0.108 |
| b134 | ISBN | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.44 | 0.104 |
| b135 | ISBN | $30 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.16 | 0.111 |
| b136 | ISBN | $25 | $21 | terra61-medium → sol61-low | $10 | 0.74 | 0.099 |
| b137 | ISBN | $30 | $21 | terra61-medium → sol61-low | $10 | 0.76 | 0.118 |
| b138 | ISBN | $85 | $124 | terra61-medium → sol61-low → sol62-high | $122 | 9.27 | 0.487 |
| b139 | ISBN | $85 | $60 | terra61-medium → sol61-low → sol62-high | $61 | 4.75 | 0.356 |
| b140 | ISBN | $71 | $38 | terra61-medium → sol61-low → sol62-high | $36 | 3.24 | 0.290 |
| b141 | ISBN | $50 | $35 | terra61-medium → sol61-low → bookfinder → sol62-high | $35 | 3.36 | 0.536 |
| b142 | ISBN | $56 | $18 | terra61-medium → sol61-low | $9.00 | 0.75 | 0.100 |
| b143 | modern | $3.78 | $5.42 | terra61-medium | $2.00 | 0.17 | 0.041 |
| b144 | modern | $3.98 | $4.49 | terra61-medium | $2.00 | 0.16 | 0.051 |
| b145 | modern | $4.08 | $4.55 | sol61-low | $2.00 | 0.14 | 0.060 |
| b146 | modern | $9.62 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.46 | 0.099 |
| b147 | modern | $7.36 | $5.77 | terra61-medium | $3.00 | 0.57 | 0.040 |
| b148 | modern | $7.24 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.34 | 0.099 |
| b149 | modern | $9.12 | $13 | sol61-low → terra61-medium | $7.00 | 0.98 | 0.119 |
| b150 | modern | $9.98 | $13 | terra61-medium → sol61-low | $6.00 | 0.71 | 0.098 |
| b151 | modern | $6.55 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.37 | 0.091 |
| b152 | modern | $8.00 | $2.68 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b153 | modern | $8.25 | $11 | terra61-medium → sol61-low | $6.00 | 1.03 | 0.099 |
| b154 | modern | $6.74 | $4.84 | terra61-medium → sol61-low | $2.00 | 0.14 | 0.100 |
| b155 | modern | $14 | $6.38 | terra61-medium → sol61-low | $2.00 | 0.85 | 0.145 |
| b156 | modern | $14 | $16 | terra61-medium → sol61-low | $9.00 | 1.28 | 0.092 |
| b157 | modern | $14 | $6.88 | terra61-medium → sol61-low | $3.00 | 0.36 | 0.144 |
| b158 | modern | $18 | $29 | terra61-medium → sol61-low → sol62-high | $34 | 14.34 | 0.331 |
| b159 | modern | $13 | $12 | terra61-medium → sol61-low | $5.00 | 0.61 | 0.111 |
| b160 | modern | $14 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.44 | 0.118 |
| b161 | modern | $14 | $10 | sol61-low → terra61-medium | $5.00 | 0.42 | 0.101 |
| b162 | modern | $12 | $5.77 | terra61-medium | $2.00 | 0.50 | 0.054 |
| b163 | modern | $13 | $19 | terra61-medium → sol61-low | $10 | 1.05 | 0.091 |
| b164 | modern | $15 | $7.33 | terra61-medium → sol61-low | $3.00 | 0.40 | 0.101 |
| b165 | modern | $15 | $5.70 | terra61-medium → sol61-low | $2.00 | 0.36 | 0.119 |
| b166 | modern | $20 | $21 | terra61-medium → sol61-low | $5.00 | 8.54 | 0.115 |
| b167 | modern | $13 | $10 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.099 |
| b168 | modern | $11 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.40 | 0.153 |
| b169 | modern | $20 | $21 | terra61-medium → sol61-low → bookfinder | $10 | 0.99 | 0.209 |
| b170 | modern | $12 | $12 | terra61-medium → sol61-low | $5.00 | 0.61 | 0.089 |
| b171 | modern | $17 | $18 | terra61-medium → sol61-low | $8.00 | 0.75 | 0.100 |
| b172 | modern | $16 | $17 | terra61-medium → sol61-low | $9.00 | 1.09 | 0.105 |
| b173 | modern | $14 | $8.52 | terra61-medium | $3.00 | 0.63 | 0.058 |
| b174 | modern | $12 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.49 | 0.087 |
| b175 | modern | $12 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.118 |
| b176 | modern | $12 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 3.05 | 0.434 |
| b177 | modern | $26 | $20 | terra61-medium → sol61-low | $9.00 | 1.03 | 0.099 |
| b178 | modern | $20 | $29 | sol61-low → terra61-medium → sol62-high | $14 | 7.38 | 0.300 |
| b179 | modern | $25 | $18 | terra61-medium → sol61-low | $9.00 | 0.96 | 0.100 |
| b180 | modern | $22 | $17 | terra61-medium → sol61-low | $9.00 | 1.30 | 0.117 |
| b181 | modern | $29 | $16 | terra61-medium → sol61-low | $7.00 | 0.77 | 0.137 |
| b182 | modern | $47 | $37 | terra61-medium → sol61-low → sol62-high | $37 | 4.23 | 0.380 |
| b183 | modern | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.78 | 0.091 |
| b184 | modern | $22 | $11 | terra61-medium → sol61-low | $5.00 | 0.47 | 0.138 |
| b185 | modern | $23 | $7.90 | terra61-medium → sol61-low | $4.00 | 0.46 | 0.091 |
| b186 | modern | $32 | $7.71 | terra61-medium | $3.00 | 0.27 | 0.077 |
| b187 | modern | $45 | $28 | terra61-medium → sol61-low | $12 | 3.66 | 0.115 |
| b188 | modern | $24 | $21 | terra61-medium → sol61-low | $11 | 0.90 | 0.100 |
| b189 | modern | $38 | $33 | terra61-medium → sol61-low → sol62-high | $32 | 7.96 | 0.320 |
| b190 | modern | $35 | $39 | sol61-low → sol62-high → terra61-medium | $53 | 4.74 | 0.384 |
| b191 | modern | $35 | $21 | terra61-medium → sol61-low | $10 | 0.97 | 0.111 |
| b192 | modern | $30 | $13 | terra61-medium → sol61-low | $6.00 | 0.60 | 0.100 |
| b193 | modern | $30 | $24 | terra61-medium → sol61-low → sol62-high | $12 | 2.12 | 0.321 |
| b194 | modern | $22 | $12 | terra61-medium → sol61-low | $6.00 | 0.69 | 0.101 |
| b195 | modern | $28 | $15 | terra61-medium → sol61-low | $7.00 | 0.70 | 0.128 |
| b196 | modern | $39 | $8.63 | terra61-medium → sol61-low | $4.00 | 0.38 | 0.162 |
| b197 | modern | $24 | $17 | terra61-medium → sol61-low | $7.00 | 0.86 | 0.145 |
| b198 | modern | $35 | $18 | terra61-medium → sol61-low | $8.00 | 0.97 | 0.100 |
| b199 | modern | $27 | $10 | terra61-medium → sol61-low | $4.00 | 0.69 | 0.102 |
| b200 | modern | $58 | $45 | terra61-medium → sol61-low → sol62-high | $44 | 4.44 | 0.397 |
| b201 | modern | $72 | $40 | terra61-medium → sol61-low → sol62-high → bookfinder | $41 | 4.20 | 0.405 |
| b202 | modern | $66 | $57 | terra61-medium → sol62-high → sol61-low | $64 | 8.16 | 0.367 |
| b203 | modern | $74 | $12 | sol61-low → terra61-medium | $6.00 | 0.52 | 0.088 |
| b204 | modern | $95 | $36 | terra61-medium → sol61-low → sol62-high | $33 | 6.58 | 0.311 |
| b205 | modern | $56 | $26 | terra61-medium → sol61-low → sol62-high | $12 | 3.18 | 0.288 |
| b206 | modern | $60 | $33 | terra61-medium → sol61-low → sol62-high | $32 | 7.86 | 0.344 |
| b207 | modern | $50 | $15 | terra61-medium → sol61-low | $7.00 | 0.81 | 0.099 |
| b208 | modern | $106 | $49 | terra61-medium → sol62-high → sol61-low | $51 | 4.15 | 0.360 |
| b209 | modern | $240 | $187 | terra61-medium → sol61-low → sol62-high | $199 | 19.07 | 0.512 |
| b210 | pre-1950 | $15 | $19 | terra61-medium → sol61-low | $10 | 0.99 | 0.120 |
| b211 | pre-1950 | $18 | $19 | terra61-medium → sol61-low | $9.00 | 0.72 | 0.100 |
| b212 | pre-1950 | $13 | $16 | terra61-medium → sol61-low | $8.00 | 0.67 | 0.136 |
| b213 | pre-1950 | $11 | $10 | terra61-medium → sol61-low | $5.00 | 0.55 | 0.118 |
| b214 | pre-1950 | $20 | $13 | terra61-medium → sol61-low | $6.00 | 0.57 | 0.090 |
| b215 | pre-1950 | $32 | $34 | terra61-medium → sol62-high → sol61-low | $35 | 3.70 | 0.429 |
| b216 | pre-1950 | $28 | $11 | terra61-medium → sol61-low | $5.00 | 0.38 | 0.101 |
| b217 | pre-1950 | $30 | $13 | terra61-medium → sol61-low | $6.00 | 0.60 | 0.100 |
| b218 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 0.99 | 0.102 |
| b219 | pre-1950 | $25 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.145 |
| b220 | pre-1950 | $25 | $16 | terra61-medium → sol61-low | $9.00 | 1.37 | 0.146 |
| b221 | pre-1950 | $40 | $23 | terra61-medium → sol61-low | $11 | 1.22 | 0.138 |
| b222 | pre-1950 | $42 | $23 | terra61-medium → sol61-low | $11 | 1.12 | 0.167 |
| b223 | pre-1950 | $35 | $15 | terra61-medium → sol61-low | $7.00 | 0.59 | 0.118 |
| b224 | pre-1950 | $28 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.100 |
| b225 | pre-1950 | $20 | $13 | terra61-medium → sol61-low | $6.00 | 0.70 | 0.147 |
| b226 | pre-1950 | $30 | $25 | terra61-medium → sol61-low → sol62-high | $13 | 2.42 | 0.522 |
| b227 | pre-1950 | $45 | $32 | terra61-medium → sol61-low → sol62-high | $34 | 4.98 | 0.359 |
| b228 | pre-1950 | $35 | $15 | terra61-medium → sol61-low | $6.00 | 0.72 | 0.176 |
| b229 | pre-1950 | $35 | $10 | terra61-medium → sol61-low | $4.00 | 0.88 | 0.136 |
| b230 | pre-1950 | $25 | $20 | terra61-medium → sol61-low | $10 | 0.88 | 0.111 |
| b231 | pre-1950 | $40 | $30 | terra61-medium → sol61-low → sol62-high | $31 | 8.27 | 0.415 |
| b232 | pre-1950 | $45 | $26 | terra61-medium → sol61-low | $13 | 3.62 | 0.165 |
| b233 | pre-1950 | $45 | $35 | terra61-medium → sol61-low → sol62-high | $34 | 5.02 | 0.353 |
| b234 | pre-1950 | $40 | $21 | terra61-medium → sol61-low → sol62-high | $10 | 0.92 | 0.294 |
| b235 | pre-1950 | $20 | $17 | terra61-medium → sol61-low | $9.00 | 1.16 | 0.138 |
| b236 | pre-1950 | $25 | $24 | terra61-medium → sol61-low | $13 | 1.98 | 0.165 |
| b237 | pre-1950 | $25 | $20 | terra61-medium → sol61-low | $9.00 | 0.93 | 0.108 |
| b238 | pre-1950 | $30 | $27 | terra61-medium → sol61-low → sol62-high | $14 | 4.28 | 0.397 |
| b239 | pre-1950 | $25 | $23 | terra61-medium → sol61-low | $10 | 1.00 | 0.120 |
| b240 | pre-1950 | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.85 | 0.156 |
| b241 | pre-1950 | $62 | $40 | terra61-medium → sol61-low → sol62-high | $40 | 3.47 | 0.398 |
| b242 | pre-1950 | $50 | $22 | terra61-medium → sol61-low | $11 | 0.96 | 0.183 |
| b243 | pre-1950 | $50 | $27 | terra61-medium → sol61-low → sol62-high | $14 | 5.50 | 0.321 |
| b244 | pre-1950 | $50 | $84 | terra61-medium → sol62-high → sol61-low | $96 | 11.06 | 0.578 |
| b245 | pre-1950 | $60 | $22 | terra61-medium → sol61-low | $9.00 | 2.08 | 0.120 |
| b246 | pre-1950 | $75 | $25 | terra61-medium → sol61-low | $13 | 2.24 | 0.248 |
| b247 | pre-1950 | $65 | $49 | terra61-medium → sol62-high → sol61-low | $50 | 4.08 | 0.328 |
| b248 | pre-1950 | $50 | $31 | terra61-medium → sol61-low → sol62-high | $33 | 6.26 | 0.428 |
| b249 | pre-1950 | $55 | $35 | terra61-medium → sol61-low → sol62-high | $36 | 3.62 | 0.316 |
| b250 | pre-1950 | $50 | $30 | terra61-medium → sol61-low → sol62-high | $32 | 7.77 | 0.353 |
