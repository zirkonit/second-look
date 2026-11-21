# Cascade policy from 250 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.63, listings below value spread 0.37, mismatch share 0.06). Within-family error correlation ρ = 0.44. Mean LLM bias ×1.17. One set of source parameters for every book (--pooled). Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.43 | $4.01–$4.97 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $6.46 | $5.85–$7.15 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.63 | $5.99–$7.42 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $23 | $21–$26 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.55 | $5.92–$7.33 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $24 | $22–$27 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $19 | $17–$22 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $60 | $53–$67 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $133 | $121–$149 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $190 | $171–$212 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $11–$14 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $21 | $19–$23 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $14 | $13–$16 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $14 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $11 | $9.66–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $43 | $39–$48 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $35 | $32–$39 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $109 | $97–$121 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $34 | $31–$38 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $104 | $94–$116 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $11 | $9.78–$12 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $18 | $16–$20 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $16 | $15–$18 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $14 | $12–$15 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $25 | $23–$28 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $57 | $51–$64 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $33 | $30–$37 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $51 | $46–$57 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $38 | $35–$43 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $958 | $855–$1,059 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $4.06 | $3.54–$4.61 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.72 | $4.17–$5.42 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $9.78 | $8.63–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $6.30 | $5.49–$7.15 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.80 | $5.92–$7.71 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $5.22 | $4.55–$5.92 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $17 | $15–$19 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.77 | $5.09–$6.63 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $19 | $17–$22 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $12–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $11–$14 |
| b42 | Egon Schiele | modern | $15 | $24 | $7.15 | $6.23–$8.21 |
| b43 | Modern Painting | modern | $40 | $22 | $22 | $19–$25 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $29 | $26–$33 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $14 | $12–$16 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $20 | $18–$23 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $30 | $26–$33 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.66 | $8.52–$11 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $24 | $21–$27 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $59 | $51–$67 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $31 | $27–$35 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $41 | $36–$47 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $38 | $33–$43 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $19–$24 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $95 | $84–$108 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $31 | $27–$35 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $32 | $28–$36 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $46 | $40–$52 |
| b59 | Night Walk | modern | $150 | — | $69 | $61–$80 |
| b60 | Moonlight | ISBN | $150 | $49 | $99 | $87–$112 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $19 | $17–$22 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $127 | $112–$146 |
| b63 | the Double Helix | modern | $110 | $9.91 | $33 | $28–$38 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $96 | $84–$109 |
| b65 | a President's Odyssey | modern | $250 | $11 | $45 | $39–$52 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $13 | $12–$15 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $13 | $12–$15 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $23 | $20–$26 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $8.74 | $7.61–$9.91 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $36 | $31–$41 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $55 | $48–$62 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $44 | $39–$51 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $59 | $52–$67 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $43 | $38–$49 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $18 | $16–$20 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $39 | $34–$44 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $133 | $118–$151 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $57 | $49–$64 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $78 | $68–$88 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $122 | $108–$140 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $185 | $163–$212 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $121 | $106–$138 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $157 | $137–$180 |
| b84 | Katooticut | pre-1950 | $200 | — | $102 | $90–$118 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $71 | $63–$81 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $49 | $43–$56 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $49 | $43–$56 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $157 | $137–$178 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $244 | $215–$276 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $445 | $388–$505 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $3.77 | $3.20–$4.43 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $5.92 | $4.97–$6.97 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $4.49 | $3.77–$5.29 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $5.22 | $4.43–$6.15 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $5.49 | $4.61–$6.46 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $7.80 | $6.63–$9.19 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $6.80 | $5.77–$8.10 |
| b98 | Over China | ISBN | $8.96 | $11 | $11 | $8.96–$12 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $3.20 | $2.72–$3.77 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $6.07 | $5.16–$7.15 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $5.99 | $5.09–$7.06 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $11 | $9.07–$13 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $10 | $8.52–$12 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $6.63 | $5.63–$7.71 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $6.38 | $5.42–$7.42 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $8.10 | $6.88–$9.54 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $14 | $12–$16 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $8.52 | $7.24–$10 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $16 | $14–$19 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $14 | $12–$17 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $18 | $15–$20 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $6.55 | $5.56–$7.71 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $15 | $13–$17 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $18 | $16–$21 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $11 | $8.96–$12 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $6.97 | $5.92–$8.31 |
| b117 | The Louvre | ISBN | $13 | $40 | $8.00 | $6.88–$9.19 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $12 | $10–$14 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $13 | $11–$15 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $9.30 | $7.90–$11 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $9.91 | $8.41–$12 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $51 | $45–$59 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $25 | $22–$29 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $35 | $31–$41 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $19 | $17–$22 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $17 | $14–$19 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $31 | $27–$36 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $25 | $22–$29 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $20 | $17–$23 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $5.16 | $4.38–$6.07 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $24 | $21–$28 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $9.54 | $8.31–$11 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $17 | $15–$19 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $14 | $12–$16 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $7.42 | $6.46–$8.63 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $22 | $19–$25 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $22 | $19–$25 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $125 | $109–$146 |
| b139 | Giving | ISBN | $85 | $3.85 | $63 | $55–$72 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $39 | $34–$45 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $37 | $32–$43 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $19 | $17–$22 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $5.63 | $4.72–$6.63 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $4.61 | $3.91–$5.42 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $4.66 | $3.96–$5.49 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $8.63 | $7.33–$10 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $5.92 | $5.03–$6.97 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $6.97 | $5.85–$8.21 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $13 | $12–$15 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $14 | $12–$16 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $7.71 | $6.55–$9.07 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $2.89 | $2.43–$3.41 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $12 | $9.91–$14 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $5.09 | $4.27–$5.99 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $6.63 | $5.70–$7.61 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $17 | $15–$20 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $7.06 | $5.99–$8.31 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $32 | $28–$37 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $12 | $10–$14 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $9.42 | $8.00–$11 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $11 | $9.30–$12 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $6.07 | $5.16–$7.15 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $20 | $17–$23 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $7.52 | $6.38–$8.85 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $5.85 | $4.97–$6.88 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $22 | $19–$25 |
| b167 | Great Maps | modern | $13 | $10 | $11 | $9.07–$13 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $7.24 | $6.15–$8.63 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $22 | $19–$25 |
| b170 | the English Language | modern | $12 | $12 | $12 | $10–$14 |
| b171 | the Castle | modern | $17 | $17 | $18 | $16–$21 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $17 | $15–$20 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $8.96 | $7.61–$11 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $8.52 | $7.24–$10 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $9.30 | $7.90–$11 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $26 | $23–$30 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $21 | $18–$24 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $30 | $26–$34 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $18 | $16–$21 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $17 | $15–$20 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $16 | $14–$18 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $38 | $33–$44 |
| b183 | Degas | modern | $23 | $14 | $14 | $12–$16 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $11 | $9.66–$13 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $8.31 | $7.24–$9.54 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $7.90 | $6.88–$9.19 |
| b187 | Joe Zucker | modern | $45 | $57 | $29 | $25–$34 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $23 | $20–$26 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $33 | $29–$39 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $43 | $37–$49 |
| b191 | History of Cartography | modern | $35 | $24 | $22 | $19–$25 |
| b192 | Persian Painting | modern | $30 | $17 | $13 | $12–$15 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $25 | $22–$29 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $13 | $11–$15 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $15 | $13–$17 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $8.96 | $7.71–$10 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $18 | $16–$21 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $18 | $16–$21 |
| b199 | The French Café | modern | $27 | $27 | $11 | $9.19–$12 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $48 | $41–$55 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $41 | $36–$48 |
| b202 | Lost Girls | modern | $66 | $37 | $62 | $54–$71 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $13 | $11–$15 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $35 | $31–$41 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $27 | $24–$31 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $35 | $31–$40 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $16 | $14–$18 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $50 | $44–$58 |
| b209 | Francis Bacon | modern | $240 | $160 | $202 | $176–$232 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $21 | $18–$24 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $20 | $18–$23 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $18 | $16–$21 |
| b213 | Digte | pre-1950 | $11 | — | $11 | $9.19–$13 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $14 | $12–$16 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $39 | $34–$45 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $12 | $10–$14 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $15 | $13–$17 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $23 | $20–$27 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $10 | $8.96–$12 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $17 | $15–$20 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $25 | $22–$29 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $26 | $22–$30 |
| b223 | Historic Houses of Early America | pre-1950 | $35 | $12 | $16 | $14–$19 |
| b224 | Many Inventions | pre-1950 | $28 | $50 | $10 | $8.74–$12 |
| b225 | Shakespeare's Comedy of the Merchant of  | pre-1950 | $20 | — | $15 | $12–$17 |
| b226 | Charles Auchester: a memorial | pre-1950 | $30 | — | $28 | $24–$32 |
| b227 | Michelangelo Architetto | pre-1950 | $45 | $45 | $36 | $31–$41 |
| b228 | Old Goriot | pre-1950 | $35 | $41 | $16 | $14–$19 |
| b229 | the Ocean of Theosophy | pre-1950 | $35 | $58 | $11 | $9.91–$13 |
| b230 | Charles H. Taylor: builder of the Boston | pre-1950 | $25 | $29 | $22 | $19–$25 |
| b231 | Practical Paper-making: a manual for pap | pre-1950 | $40 | — | $33 | $28–$38 |
| b232 | Printing of To-day: An Illustrated Surve | pre-1950 | $45 | $35 | $28 | $25–$33 |
| b233 | Stanley Gibbons Monthly Journal, vol. XV | pre-1950 | $45 | — | $39 | $34–$45 |
| b234 | Journalism in California: by John P. You | pre-1950 | $40 | $18 | $23 | $20–$26 |
| b235 | the Works of Virgil | pre-1950 | $20 | — | $18 | $16–$21 |
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $26 | $23–$30 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $21 | $19–$25 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $30 | $25–$34 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $25 | $22–$30 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $21 | $18–$24 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $45 | $38–$51 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $23 | $20–$27 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $30 | $26–$35 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $93 | $80–$108 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $24 | $21–$28 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $28 | $24–$32 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $54 | $47–$63 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $34 | $30–$39 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $39 | $34–$45 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $33 | $29–$38 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×1.16 | 79/216 |
| Good+ without shipping (v2) | 216 | ×0.73 | 146/216 |
| Good+ without shipping (round 1) | 7 | ×0.76 | 4/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×1.10 | 97/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.17; tightest b244 ×0.38, b204 ×0.39, b239 ×0.44, b87 ×0.45.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 46 of 216.
- b30 My Travels in Europe and America, 1893: consensus $958 vs ceiling $28 (×34.26); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $63 vs ceiling $3.85 (×16.30); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $37 vs ceiling $4.17 (×8.77); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.35); P(the listing is a mismatch) = 0.99
- b193 the Life and Adventures of Nicholas Nickleby: consensus $25 vs ceiling $5.17 (×4.91); P(the listing is a mismatch) = 0.98
- b65 a President's Odyssey: consensus $46 vs ceiling $11 (×4.00); P(the listing is a mismatch) = 0.87
- b63 the Double Helix: consensus $34 vs ceiling $9.91 (×3.42); P(the listing is a mismatch) = 0.63
- b244 History of Western Philosophy: and its connection : consensus $99 vs ceiling $35 (×2.83); P(the listing is a mismatch) = 0.27
- b204 Leonardo da Vinci: consensus $38 vs ceiling $14 (×2.74); P(the listing is a mismatch) = 0.22
- b239 the Outline of History: being a plain history of l: consensus $27 vs ceiling $11 (×2.45); P(the listing is a mismatch) = 0.12
- b87 the Gospel of the Red Man: an indian bible: consensus $52 vs ceiling $22 (×2.37); P(the listing is a mismatch) = 0.10
- b60 Moonlight: consensus $104 vs ceiling $49 (×2.12); P(the listing is a mismatch) = 0.06
- b142 Time Rhythm and Repose: consensus $20 vs ceiling $10 (×1.97); P(the listing is a mismatch) = 0.04
- b73 Helena's Household: tale of Rome in the first cent: consensus $61 vs ceiling $33 (×1.86); P(the listing is a mismatch) = 0.03
- b120 The Scots: A Photohistory: consensus $10 vs ceiling $5.44 (×1.84); P(the listing is a mismatch) = 0.03
- b158 The Annals of San Francisco: Together with the Con: consensus $33 vs ceiling $18 (×1.81); P(the listing is a mismatch) = 0.03
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $74 vs ceiling $41 (×1.81); P(the listing is a mismatch) = 0.03
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.78); P(the listing is a mismatch) = 0.03
- b78 the Celtic Temperament: and other essays: consensus $59 vs ceiling $33 (×1.77); P(the listing is a mismatch) = 0.03
- b202 Lost Girls: consensus $65 vs ceiling $37 (×1.75); P(the listing is a mismatch) = 0.03
- b194 Cézanne: The Late Work: consensus $13 vs ceiling $7.75 (×1.73); P(the listing is a mismatch) = 0.02
- b188 The Tarim Mummies: Ancient China and the Mystery o: consensus $24 vs ceiling $15 (×1.60); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $192 vs ceiling $125 (×1.54); P(the listing is a mismatch) = 0.02
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $44 vs ceiling $29 (×1.53); P(the listing is a mismatch) = 0.02
- b250 Golden Thoughts on Mother, Home and Heaven: From p: consensus $34 vs ceiling $23 (×1.49); P(the listing is a mismatch) = 0.02
- b96 Medicine: An Illustrated History: consensus $8.10 vs ceiling $5.48 (×1.48); P(the listing is a mismatch) = 0.02
- b103 Above Mexico City: a new collection of original an: consensus $10 vs ceiling $7.24 (×1.44); P(the listing is a mismatch) = 0.01
- b107 the Vanguard Landscapes and Gardens of Martha Schw: consensus $14 vs ceiling $9.98 (×1.43); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $38 vs ceiling $27 (×1.41); P(the listing is a mismatch) = 0.01
- b80 the United States with Excursions to Mexico, Cuba,: consensus $125 vs ceiling $89 (×1.40); P(the listing is a mismatch) = 0.01
- b100 Monotype: mediums and methods for painterly printm: consensus $6.30 vs ceiling $4.50 (×1.40); P(the listing is a mismatch) = 0.01
- b136 The Life and Work of Winslow Homer: consensus $23 vs ceiling $16 (×1.40); P(the listing is a mismatch) = 0.01
- b114 "the World of Art" Movement in Early 20th-Century : consensus $19 vs ceiling $14 (×1.39); P(the listing is a mismatch) = 0.01
- b223 Historic Houses of Early America: consensus $17 vs ceiling $12 (×1.38); P(the listing is a mismatch) = 0.01
- b126 Hometowns: An American Pilgrimage: consensus $17 vs ceiling $12 (×1.38); P(the listing is a mismatch) = 0.01
- b24 The Works of William Shakespeare: Complete: consensus $14 vs ceiling $9.99 (×1.37); P(the listing is a mismatch) = 0.01
- b110 Shamanic Regalia: In the Far North: consensus $15 vs ceiling $11 (×1.32); P(the listing is a mismatch) = 0.01
- b234 Journalism in California: by John P. Young [and] P: consensus $24 vs ceiling $18 (×1.31); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $17 vs ceiling $13 (×1.31); P(the listing is a mismatch) = 0.01
- b119 The French Archive: of Design and Decoration: consensus $14 vs ceiling $10 (×1.30); P(the listing is a mismatch) = 0.01
- b70 the Odyssey of Homer: translated into English blan: consensus $37 vs ceiling $28 (×1.30); P(the listing is a mismatch) = 0.01
- b105 Collecting Textiles: consensus $6.55 vs ceiling $5.11 (×1.28); P(the listing is a mismatch) = 0.01
- b185 Enduring Creation: Art, Pain and Fortitude: consensus $8.52 vs ceiling $6.66 (×1.28); P(the listing is a mismatch) = 0.01
- b153 Tracks, Tires & Wires: Public Transportation in Ca: consensus $12 vs ceiling $9.36 (×1.28); P(the listing is a mismatch) = 0.01
- b209 Francis Bacon: consensus $204 vs ceiling $160 (×1.28); P(the listing is a mismatch) = 0.01
- b211 Outline of Great Books: comprising two hundred and: consensus $21 vs ceiling $16 (×1.26); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.06. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.32 | 0.31 | -0.04 | -0.3 | -0.06 | -1.2 | 2.2 |
| haiku55-low | ×1.32 | 0.49 | -0.03 | -0.1 | -0.14 | -1.9 | 1.9 |
| terra61-low | ×1.21 | 0.32 | -0.12 | -1.0 | -0.02 | -0.5 | 1.3 |
| sonnet55-low | ×0.99 | 0.77 | -0.25 | -0.9 | -0.45 | **-3.8** | 0.1 |
| haiku55-medium | ×1.30 | 0.41 | -0.19 | -1.2 | -0.15 | **-2.3** | 2.1 |
| sol61-low | ×1.18 | 0.20 | +0.03 | +1.0 | +0.01 | +0.9 | 2.4 |
| terra61-medium | ×1.20 | 0.19 | +0.01 | +0.2 | +0.03 | **+2.5** | 2.8 |
| haiku55-high | ×1.27 | 0.38 | -0.08 | -0.6 | -0.05 | -0.9 | 2.9 |
| terra61-high | ×1.17 | 0.24 | +0.16 | +1.8 | +0.06 | +1.6 | 5.1 |
| haiku55-xhigh | ×1.28 | 0.35 | -0.15 | -1.2 | -0.06 | -1.1 | 5.6 |
| sol62-medium | ×1.03 | 0.19 | -0.03 | -0.8 | +0.03 | +1.8 | 5.8 |
| sol62-high | ×1.04 | 0.21 | +0.03 | +1.0 | +0.04 | **+2.2** | 10.0 |
| astra62-high | ×0.97 | 0.23 | +0.11 | +1.3 | +0.11 | **+3.1** | 7.0 |
| bf1_good | **×0.65** | 0.64 | +nan | +nan | +0.33 | +1.3 | — |
| reference | ×1.40 | 0.51 | +0.06 | +0.9 | -0.01 | -0.3 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b213 ×1.40; b168 ×1.40; b97 ×1.40; b148 ×1.40; b92 ×1.40

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $958)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.57; annotators say $24)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 0.99; annotators say $21)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 0.63; annotators say $34)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 0.87; annotators say $46)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $63)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $37)
- b193's BookFinder ceiling ($5.17) looks like a mismatch (P = 0.98; annotators say $25)
- b198's BookFinder ceiling ($231) looks like a mismatch (P = 0.96; annotators say $18)
- sonnet55-low's error drifts with value (slope -0.45, z -3.8)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.15, z -2.3)
- terra61-medium's error drifts with value (slope +0.03, z +2.5)
- sol62-high's error drifts with value (slope +0.04, z +2.2)
- astra62-high's error drifts with value (slope +0.11, z +3.1)
- bf1_good is biased ×0.65

## Sources by segment

One set of source parameters for every book (`--pooled`).

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 94% of ISBN books, 83% of no ISBN, 1950+ or undated books, 66% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 6.29 |
| 1 | terra61-medium | 0.048 | 1.94 |
| 2 | sol61-low | 0.062 | 1.52 |
| 3 | sol62-high | 0.256 | 1.41 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.339
- sol61-low: +0.252
- sol62-high: +0.110

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 61% | 100% | 72% | 0% | 0.093 | 0.32 | terra61-medium → sol61-low |
| $10–$30 | 36% | 100% | 100% | 5% | 0.122 | 0.99 | terra61-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 93% | 0.348 | 6.42 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 83% | 4% | 0.110 | 0.71 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 46% | 100% | 79% | 0% | 0.097 | 0.36 | terra61-medium → sol61-low |
| $10–$30 | 47% | 100% | 100% | 7% | 0.128 | 1.17 | terra61-medium → sol61-low |
| $30–$100 | 7% | 100% | 100% | 95% | 0.354 | 6.30 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 90% | 10% | 0.130 | 1.17 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 12% | 100% | 92% | 0% | 0.105 | 0.46 | terra61-medium → sol61-low |
| $10–$30 | 51% | 100% | 100% | 18% | 0.156 | 1.82 | terra61-medium → sol61-low |
| $30–$100 | 34% | 100% | 100% | 99% | 0.363 | 5.42 | terra61-medium → sol61-low → sol62-high |
| $100– | 2% | 100% | 100% | 100% | 0.366 | 12.22 | terra61-medium → sol62-high → sol61-low |
| all | 100% | 100% | 99% | 45% | 0.225 | 3.11 | |

Candidates the menu passed over: bookfinder ($0.072)

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.52 | — | 1.37 | 0.148 | 8% |  | 250 |
| greedy, ≤3 tiers | 1.53 | +0.01 ± 0.01 | 1.39 | 0.144 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 1.53 | +0.01 ± 0.01 | 1.39 | 0.144 | 0% |  | 250 |
| cascade | 1.53 | +0.01 ± 0.01 | 1.39 | 0.144 | 1% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.58 | +0.05 ± 0.01 | 1.37 | 0.211 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 1.58 | +0.06 ± 0.01 | 1.37 | 0.215 | 100% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 1.65 | +0.13 ± 0.06 | 1.54 | 0.114 | 13% |  | 250 |
| menu: sol61-low + terra61-medium | 1.66 | +0.13 ± 0.06 | 1.55 | 0.105 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 1.70 | +0.18 ± 0.06 | 1.53 | 0.174 | 100% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 1.85 | +0.33 ± 0.12 | 1.70 | 0.148 | 22% | 4 | 250 |
| menu: terra61-medium + sol62-high | 1.87 | +0.35 ± 0.12 | 1.73 | 0.137 | 0% | 6 | 250 |
| BookFinder first, then terra61-medium + sol62-high | 1.91 | +0.38 ± 0.12 | 1.71 | 0.194 | 100% | 1 | 250 |
| menu: sol61-low + sol62-high | 1.96 | +0.43 ± 0.13 | 1.79 | 0.165 | 0% | 9 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 1.96 | +0.44 ± 0.13 | 1.79 | 0.176 | 16% | 9 | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.02 | +0.50 ± 0.13 | 1.80 | 0.221 | 100% | 6 | 250 |
| menu: terra61-medium | 2.27 | +0.75 ± 0.19 | 2.22 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.27 | +0.75 ± 0.19 | 2.22 | 0.048 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 2.29 | +0.76 ± 0.19 | 2.21 | 0.073 | 37% |  | 250 |
| BookFinder first, then terra61-medium | 2.33 | +0.80 ± 0.19 | 2.21 | 0.120 | 100% |  | 250 |
| menu: sol61-low | 2.44 | +0.92 ± 0.27 | 2.38 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.44 | +0.92 ± 0.27 | 2.38 | 0.062 | 0% |  | 250 |
| menu: bookfinder + sol61-low | 2.48 | +0.96 ± 0.27 | 2.40 | 0.081 | 28% |  | 250 |
| BookFinder first, then sol61-low | 2.53 | +1.01 ± 0.27 | 2.40 | 0.134 | 100% |  | 250 |
| BookFinder first, then sol62-high | 2.93 | +1.41 ± 0.30 | 2.60 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 3.10 | +1.57 ± 0.30 | 2.81 | 0.287 | 41% | 53 | 250 |
| menu: sol62-high | 3.17 | +1.65 ± 0.33 | 2.92 | 0.256 | 0% | 53 | 250 |
| sol61-low (raw) | 4.45 | +2.93 ± 0.48 | 4.39 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 4.52 | +3.00 ± 0.36 | 4.47 | 0.048 | 0% |  | 250 |
| fixed routing | 5.50 | +4.13 ± 0.80 | 5.41 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 6.59 | +5.07 ± 0.86 | 6.52 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.59 | +5.07 ± 0.86 | 6.52 | 0.072 | 100% |  | 250 |
| prior only | 7.78 | +6.26 ± 0.90 | 7.78 | 0.000 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: sol61-low + sol62-high | 1.82 | — | 1.67 | 0.152 | 0% |  | 30 |
| menu: bookfinder + sol61-low | 1.84 | +0.01 ± 0.08 | 1.76 | 0.077 | 23% |  | 30 |
| menu: bookfinder + sol61-low + sol62-high | 1.85 | +0.03 ± 0.03 | 1.69 | 0.157 | 6% |  | 30 |
| BookFinder first, then sol61-low | 1.90 | +0.08 ± 0.08 | 1.76 | 0.142 | 100% |  | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.91 | +0.09 ± 0.03 | 1.69 | 0.226 | 100% |  | 30 |
| cascade | 1.97 | +0.15 ± 0.13 | 1.83 | 0.140 | 0% |  | 30 |
| greedy, ≤3 tiers | 1.97 | +0.15 ± 0.13 | 1.83 | 0.140 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.97 | +0.15 ± 0.13 | 1.83 | 0.140 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.97 | +0.15 ± 0.13 | 1.84 | 0.137 | 9% |  | 30 |
| menu: sol61-low | 2.01 | +0.19 ± 0.22 | 1.95 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 2.01 | +0.19 ± 0.22 | 1.95 | 0.060 | 0% |  | 30 |
| menu: terra61-medium + sol62-high | 2.04 | +0.22 ± 0.14 | 1.92 | 0.126 | 0% |  | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 2.05 | +0.23 ± 0.14 | 1.92 | 0.131 | 7% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 2.06 | +0.24 ± 0.13 | 1.85 | 0.211 | 100% |  | 30 |
| cascade, then BookFinder ceiling | 2.07 | +0.25 ± 0.13 | 1.85 | 0.222 | 100% |  | 30 |
| menu: sol61-low + terra61-medium | 2.10 | +0.28 ± 0.22 | 2.00 | 0.097 | 0% |  | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.13 | +0.30 ± 0.14 | 1.93 | 0.197 | 100% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 2.14 | +0.31 ± 0.22 | 2.03 | 0.108 | 14% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium | 2.22 | +0.39 ± 0.22 | 2.04 | 0.179 | 100% |  | 30 |
| menu: terra61-medium | 2.29 | +0.47 ± 0.28 | 2.24 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 2.29 | +0.47 ± 0.28 | 2.24 | 0.048 | 0% |  | 30 |
| menu: bookfinder + terra61-medium | 2.31 | +0.49 ± 0.28 | 2.25 | 0.067 | 26% |  | 30 |
| BookFinder first, then terra61-medium | 2.38 | +0.55 ± 0.27 | 2.25 | 0.130 | 100% |  | 30 |
| terra61-high (bias-corrected) | 2.41 | +0.58 ± 0.35 | 2.33 | 0.083 | 0% |  | 30 |
| menu: sol62-high | 2.43 | +0.60 ± 0.27 | 2.18 | 0.244 | 0% |  | 30 |
| sol62-high (bias-corrected) | 2.43 | +0.60 ± 0.27 | 2.18 | 0.244 | 0% |  | 30 |
| menu: bookfinder + sol62-high | 2.43 | +0.61 ± 0.27 | 2.15 | 0.280 | 46% |  | 30 |
| sol62-medium (bias-corrected) | 2.52 | +0.70 ± 0.39 | 2.39 | 0.125 | 0% |  | 30 |
| sol62-high (raw) | 2.58 | +0.75 ± 0.51 | 2.33 | 0.244 | 0% |  | 30 |
| BookFinder first, then sol62-high | 2.64 | +0.82 ± 0.25 | 2.32 | 0.325 | 100% |  | 30 |
| astra62-high (bias-corrected) | 2.90 | +1.07 ± 0.39 | 2.47 | 0.423 | 0% |  | 30 |
| sol62-medium (raw) | 3.03 | +1.21 ± 0.95 | 2.91 | 0.125 | 0% |  | 30 |
| terra61-low (bias-corrected) | 3.14 | +1.32 ± 0.43 | 3.12 | 0.022 | 0% |  | 30 |
| luna6-low (bias-corrected) | 3.19 | +1.36 ± 0.51 | 3.17 | 0.023 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 3.29 | +1.46 ± 0.66 | 3.22 | 0.066 | 0% |  | 30 |
| astra62-high (raw) | 3.41 | +1.59 ± 0.98 | 2.99 | 0.423 | 0% |  | 30 |
| fixed routing | 3.78 | +1.96 ± 0.59 | 3.68 | 0.104 | 83% |  | 30 |
| terra61-high (raw) | 4.06 | +2.23 ± 1.18 | 3.97 | 0.083 | 0% |  | 30 |
| haiku55-medium (bias-corrected) | 4.06 | +2.24 ± 0.92 | 4.04 | 0.023 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 4.26 | +2.44 ± 1.16 | 4.23 | 0.030 | 0% |  | 30 |
| sol61-low (raw) | 4.64 | +2.82 ± 1.20 | 4.58 | 0.060 | 0% |  | 30 |
| haiku55-low (bias-corrected) | 4.71 | +2.89 ± 1.17 | 4.69 | 0.020 | 0% |  | 30 |
| terra61-medium (raw) | 4.87 | +3.04 ± 1.32 | 4.82 | 0.048 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 5.22 | +3.39 ± 1.31 | 5.13 | 0.081 | 100% |  | 30 |
| menu: bookfinder | 5.22 | +3.39 ± 1.31 | 5.13 | 0.081 | 100% |  | 30 |
| luna6-low (raw) | 6.07 | +4.24 ± 1.50 | 6.04 | 0.023 | 0% |  | 30 |
| terra61-low (raw) | 6.51 | +4.68 ± 1.67 | 6.49 | 0.022 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 6.67 | +4.84 ± 1.28 | 6.65 | 0.017 | 0% |  | 30 |
| prior only | 6.74 | +4.91 ± 1.68 | 6.74 | 0.000 | 0% |  | 30 |
| haiku55-xhigh (raw) | 6.94 | +5.12 ± 1.94 | 6.88 | 0.066 | 0% |  | 30 |
| haiku55-high (raw) | 7.26 | +5.43 ± 2.54 | 7.23 | 0.030 | 0% |  | 30 |
| haiku55-medium (raw) | 7.62 | +5.80 ± 2.22 | 7.60 | 0.023 | 0% |  | 30 |
| haiku55-low (raw) | 9.30 | +7.47 ± 2.91 | 9.28 | 0.020 | 0% |  | 30 |
| sonnet55-low (raw) | 9.68 | +7.85 ± 2.40 | 9.66 | 0.017 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: sol61-low + sol62-high | 2.98 | — | 2.81 | 0.165 | 0% | 9 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 3.00 | +0.02 ± 0.05 | 2.83 | 0.176 | 16% | 9 | 250 |
| BookFinder first, then sol61-low + sol62-high | 3.06 | +0.09 ± 0.06 | 2.84 | 0.221 | 100% | 6 | 250 |
| menu: terra61-medium | 3.07 | +0.09 ± 0.17 | 3.02 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 3.07 | +0.09 ± 0.17 | 3.02 | 0.048 | 0% |  | 250 |
| menu: sol61-low | 3.12 | +0.14 ± 0.25 | 3.06 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 3.12 | +0.14 ± 0.25 | 3.06 | 0.062 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 3.13 | +0.15 ± 0.16 | 3.06 | 0.073 | 37% |  | 250 |
| menu: bookfinder + sol61-low | 3.16 | +0.18 ± 0.25 | 3.08 | 0.081 | 28% |  | 250 |
| BookFinder first, then terra61-medium | 3.16 | +0.18 ± 0.16 | 3.04 | 0.120 | 100% |  | 250 |
| BookFinder first, then sol61-low | 3.22 | +0.24 ± 0.25 | 3.08 | 0.134 | 100% |  | 250 |
| menu: terra61-medium + sol62-high | 3.25 | +0.27 ± 0.20 | 3.12 | 0.137 | 0% | 6 | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 3.27 | +0.29 ± 0.20 | 3.12 | 0.148 | 22% | 4 | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 3.29 | +0.31 ± 0.20 | 3.18 | 0.114 | 13% |  | 250 |
| BookFinder first, then terra61-medium + sol62-high | 3.32 | +0.34 ± 0.20 | 3.12 | 0.194 | 100% | 1 | 250 |
| menu: sol61-low + terra61-medium | 3.33 | +0.35 ± 0.19 | 3.22 | 0.105 | 0% |  | 250 |
| BookFinder first, then sol62-high | 3.39 | +0.41 ± 0.24 | 3.06 | 0.328 | 100% | 53 | 250 |
| BookFinder first, then sol61-low + terra61-medium | 3.42 | +0.45 ± 0.21 | 3.25 | 0.174 | 100% |  | 250 |
| menu: bookfinder + sol62-high | 3.53 | +0.55 ± 0.24 | 3.24 | 0.287 | 41% | 53 | 250 |
| menu: sol62-high | 3.56 | +0.58 ± 0.26 | 3.30 | 0.256 | 0% | 53 | 250 |
| greedy, ≤3 tiers | 4.08 | +1.10 ± 0.24 | 3.94 | 0.144 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 4.08 | +1.10 ± 0.24 | 3.94 | 0.144 | 0% |  | 250 |
| cascade | 4.09 | +1.11 ± 0.24 | 3.95 | 0.144 | 1% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 4.13 | +1.16 ± 0.25 | 3.99 | 0.148 | 8% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 4.38 | +1.40 ± 0.26 | 4.17 | 0.211 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 4.43 | +1.45 ± 0.26 | 4.21 | 0.215 | 100% |  | 250 |
| sol61-low (raw) | 5.07 | +2.09 ± 0.43 | 5.00 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 5.15 | +2.17 ± 0.34 | 5.10 | 0.048 | 0% |  | 250 |
| fixed routing | 5.84 | +3.38 ± 0.77 | 5.75 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 6.71 | +3.73 ± 0.81 | 6.64 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.71 | +3.73 ± 0.81 | 6.64 | 0.072 | 100% |  | 250 |
| prior only | 7.78 | +4.80 ± 0.83 | 7.78 | 0.000 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250, sol62-high 250/250, bookfinder 25/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.33 | — | 1.20 | 0.132 | 3% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 1.34 | +0.01 ± 0.01 | 1.21 | 0.129 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.37 | +0.04 ± 0.01 | 1.18 | 0.195 | 100% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium | 1.38 | +0.05 ± 0.04 | 1.27 | 0.103 | 6% |  | 160 |
| menu: sol61-low + terra61-medium | 1.39 | +0.06 ± 0.04 | 1.29 | 0.099 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium | 1.42 | +0.09 ± 0.04 | 1.25 | 0.166 | 100% |  | 160 |
| menu: terra61-medium + sol62-high | 1.65 | +0.32 ± 0.12 | 1.50 | 0.142 | 0% | 7 | 160 |
| menu: bookfinder + terra61-medium + sol62-high | 1.72 | +0.40 ± 0.15 | 1.58 | 0.148 | 9% | 7 | 160 |
| BookFinder first, then terra61-medium + sol62-high | 1.75 | +0.42 ± 0.15 | 1.55 | 0.196 | 100% | 2 | 160 |
| menu: sol61-low + sol62-high | 1.78 | +0.45 ± 0.13 | 1.59 | 0.185 | 0% | 13 | 160 |
| BookFinder first, then sol61-low + sol62-high | 1.78 | +0.45 ± 0.13 | 1.57 | 0.215 | 100% | 2 | 160 |
| menu: bookfinder + sol61-low + sol62-high | 1.78 | +0.45 ± 0.13 | 1.59 | 0.191 | 9% | 13 | 160 |
| menu: bookfinder + terra61-medium | 1.88 | +0.55 ± 0.18 | 1.82 | 0.057 | 15% |  | 160 |
| menu: terra61-medium | 1.89 | +0.56 ± 0.19 | 1.84 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 1.89 | +0.56 ± 0.19 | 1.84 | 0.047 | 0% |  | 160 |
| BookFinder first, then terra61-medium | 1.90 | +0.57 ± 0.18 | 1.78 | 0.117 | 100% |  | 160 |
| menu: bookfinder + sol61-low | 2.19 | +0.86 ± 0.31 | 2.11 | 0.075 | 22% |  | 160 |
| menu: sol61-low | 2.21 | +0.88 ± 0.32 | 2.15 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 2.21 | +0.88 ± 0.32 | 2.15 | 0.061 | 0% |  | 160 |
| BookFinder first, then sol61-low | 2.24 | +0.91 ± 0.31 | 2.11 | 0.132 | 100% |  | 160 |
| BookFinder first, then sol62-high | 2.82 | +1.49 ± 0.40 | 2.49 | 0.327 | 100% | 53 | 160 |
| menu: sol62-high | 3.21 | +1.88 ± 0.43 | 2.95 | 0.257 | 0% | 53 | 160 |
| menu: bookfinder + sol62-high | 3.25 | +1.92 ± 0.40 | 2.98 | 0.272 | 20% | 53 | 160 |
| menu: bookfinder | 5.18 | +3.85 ± 0.71 | 5.11 | 0.070 | 100% |  | 160 |

## Selection

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium** (API 11.4¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium** | +0.13 ± 0.06 | +0.31 ± 0.22 | +0.31 ± 0.20 | +0.05 ± 0.04 | 2.2 | 11.4 | no |
| menu: sol61-low + terra61-medium | +0.13 ± 0.06 | +0.28 ± 0.22 | +0.35 ± 0.19 | +0.06 ± 0.04 | 2.2 | 10.5 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.33 ± 0.12 | +0.23 ± 0.14 | +0.29 ± 0.20 | +0.40 ± 0.15 | 2.8 | 14.8 | no |
| menu: terra61-medium + sol62-high | +0.35 ± 0.12 | +0.22 ± 0.14 | +0.27 ± 0.20 | +0.32 ± 0.12 | 2.8 | 13.7 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.18 ± 0.06 | +0.39 ± 0.22 | +0.45 ± 0.21 | +0.09 ± 0.04 | 2.9 | 17.4 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.38 ± 0.12 | +0.30 ± 0.14 | +0.34 ± 0.20 | +0.42 ± 0.15 | 3.3 | 19.4 | no |
| menu: sol61-low | +0.92 ± 0.27 | +0.19 ± 0.22 | +0.14 ± 0.25 | +0.88 ± 0.32 | 3.4 | 6.2 | no |
| menu: sol61-low + sol62-high | +0.43 ± 0.13 | best | best | +0.45 ± 0.13 | 3.5 | 16.5 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.44 ± 0.13 | +0.03 ± 0.03 | +0.02 ± 0.05 | +0.45 ± 0.13 | 3.5 | 17.6 | no |
| menu: bookfinder + sol61-low | +0.96 ± 0.27 | +0.01 ± 0.08 | +0.18 ± 0.25 | +0.86 ± 0.31 | 3.5 | 8.1 | no |
| BookFinder first, then sol61-low | +1.01 ± 0.27 | +0.08 ± 0.08 | +0.24 ± 0.25 | +0.91 ± 0.31 | 3.7 | 13.4 | no |
| menu: terra61-medium | +0.75 ± 0.19 | +0.47 ± 0.28 | +0.09 ± 0.17 | +0.56 ± 0.19 | 4.0 | 4.8 | no |
| BookFinder first, then sol61-low + sol62-high | +0.50 ± 0.13 | +0.09 ± 0.03 | +0.09 ± 0.06 | +0.45 ± 0.13 | 4.0 | 22.1 | no |
| menu: bookfinder + terra61-medium | +0.76 ± 0.19 | +0.49 ± 0.28 | +0.15 ± 0.16 | +0.55 ± 0.18 | 4.1 | 7.3 | no |
| BookFinder first, then terra61-medium | +0.80 ± 0.19 | +0.55 ± 0.27 | +0.18 ± 0.16 | +0.57 ± 0.18 | 4.3 | 12.0 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.01 ± 0.01 | +0.15 ± 0.13 | +1.10 ± 0.24 | +0.01 ± 0.01 | 4.6 | 14.4 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | best | +0.15 ± 0.13 | +1.16 ± 0.25 | best | 4.7 | 14.8 | no |
| BookFinder first, then sol62-high | +1.41 ± 0.30 | +0.82 ± 0.25 | +0.41 ± 0.24 | +1.49 ± 0.40 | 4.7 | 32.8 | no |
| menu: sol62-high | +1.65 ± 0.33 | +0.60 ± 0.27 | +0.58 ± 0.26 | +1.88 ± 0.43 | 5.0 | 25.6 | no |
| menu: bookfinder + sol62-high | +1.57 ± 0.30 | +0.61 ± 0.27 | +0.55 ± 0.24 | +1.92 ± 0.40 | 5.2 | 28.7 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 14.8¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | best | +0.15 ± 0.13 | best | 1.2 | 14.8 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.01 ± 0.01 | +0.15 ± 0.13 | +0.01 ± 0.01 | 1.7 | 14.4 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.13 ± 0.06 | +0.31 ± 0.22 | +0.05 ± 0.04 | 2.2 | 11.4 | no |
| menu: sol61-low + terra61-medium | +0.13 ± 0.06 | +0.28 ± 0.22 | +0.06 ± 0.04 | 2.2 | 10.5 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.33 ± 0.12 | +0.23 ± 0.14 | +0.40 ± 0.15 | 2.8 | 14.8 | no |
| menu: terra61-medium + sol62-high | +0.35 ± 0.12 | +0.22 ± 0.14 | +0.32 ± 0.12 | 2.8 | 13.7 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.18 ± 0.06 | +0.39 ± 0.22 | +0.09 ± 0.04 | 2.9 | 17.4 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.38 ± 0.12 | +0.30 ± 0.14 | +0.42 ± 0.15 | 3.3 | 19.4 | no |
| menu: sol61-low | +0.92 ± 0.27 | +0.19 ± 0.22 | +0.88 ± 0.32 | 3.4 | 6.2 | no |
| menu: sol61-low + sol62-high | +0.43 ± 0.13 | best | +0.45 ± 0.13 | 3.5 | 16.5 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.44 ± 0.13 | +0.03 ± 0.03 | +0.45 ± 0.13 | 3.5 | 17.6 | no |
| menu: bookfinder + sol61-low | +0.96 ± 0.27 | +0.01 ± 0.08 | +0.86 ± 0.31 | 3.5 | 8.1 | no |
| BookFinder first, then sol61-low | +1.01 ± 0.27 | +0.08 ± 0.08 | +0.91 ± 0.31 | 3.7 | 13.4 | no |
| menu: terra61-medium | +0.75 ± 0.19 | +0.47 ± 0.28 | +0.56 ± 0.19 | 4.0 | 4.8 | no |
| BookFinder first, then sol61-low + sol62-high | +0.50 ± 0.13 | +0.09 ± 0.03 | +0.45 ± 0.13 | 4.0 | 22.1 | no |
| menu: bookfinder + terra61-medium | +0.76 ± 0.19 | +0.49 ± 0.28 | +0.55 ± 0.18 | 4.1 | 7.3 | no |
| BookFinder first, then terra61-medium | +0.80 ± 0.19 | +0.55 ± 0.27 | +0.57 ± 0.18 | 4.3 | 12.0 | no |
| BookFinder first, then sol62-high | +1.41 ± 0.30 | +0.82 ± 0.25 | +1.49 ± 0.40 | 4.7 | 32.8 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.05 ± 0.01 | +0.24 ± 0.13 | +0.04 ± 0.01 | 4.9 | 21.1 | no |
| menu: sol62-high | +1.65 ± 0.33 | +0.60 ± 0.27 | +1.88 ± 0.43 | 5.0 | 25.6 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.43 | terra61-medium | $2.00 | 0.04 | 0.043 |
| b02 | ISBN | $6.07 | $6.46 | terra61-medium → sol61-low | $3.00 | 0.14 | 0.100 |
| b03 | modern | $8.49 | $6.63 | terra61-medium | $2.00 | 0.88 | 0.039 |
| b04 | ISBN | $17 | $23 | terra61-medium → sol61-low → sol62-high | $11 | 0.78 | 0.293 |
| b05 | modern | $11 | $6.55 | terra61-medium → sol61-low | $3.00 | 0.14 | 0.090 |
| b06 | ISBN | $23 | $24 | terra61-medium → sol61-low | $11 | 0.84 | 0.106 |
| b07 | modern | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.84 | 0.100 |
| b08 | pre-1950 | $60 | $60 | terra61-medium → sol61-low → sol62-high | $57 | 4.72 | 0.569 |
| b09 | pre-1950 | $190 | $133 | terra61-medium → sol62-high → sol61-low | $127 | 13.04 | 0.435 |
| b10 | pre-1950 | $600 | $190 | terra61-medium → sol61-low → sol62-high | $197 | 12.41 | 0.436 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.45 | 0.131 |
| b12 | ISBN | $25 | $21 | terra61-medium → sol61-low → sol62-high | $12 | 2.36 | 0.489 |
| b13 | modern | $25 | $14 | terra61-medium → sol61-low | $7.00 | 0.57 | 0.137 |
| b14 | ISBN | $30 | $14 | terra61-medium → sol61-low | $7.00 | 0.44 | 0.099 |
| b15 | ISBN | $50 | $11 | terra61-medium → sol61-low | $5.00 | 0.27 | 0.100 |
| b16 | modern | $70 | $43 | terra61-medium → sol62-high → sol61-low | $43 | 2.84 | 0.413 |
| b17 | modern | $82 | $35 | terra61-medium → sol61-low → sol62-high | $31 | 5.11 | 0.323 |
| b18 | ISBN | $100 | $109 | terra61-medium → sol61-low → sol62-high | $113 | 8.25 | 0.288 |
| b19 | modern | $119 | $34 | terra61-medium → sol61-low → sol62-high | $33 | 3.54 | 0.378 |
| b20 | modern | $447 | $104 | terra61-medium → sol61-low → sol62-high | $85 | 12.53 | 0.333 |
| b21 | pre-1950 | $9.38 | $11 | terra61-medium → sol61-low | $5.00 | 0.32 | 0.119 |
| b22 | pre-1950 | $20 | $18 | terra61-medium → sol61-low | $8.00 | 0.75 | 0.137 |
| b23 | pre-1950 | $23 | $16 | terra61-medium → sol61-low | $8.00 | 0.57 | 0.091 |
| b24 | pre-1950 | $25 | $14 | terra61-medium → sol61-low | $7.00 | 0.61 | 0.137 |
| b25 | pre-1950 | $35 | $25 | terra61-medium → sol61-low → sol62-high | $13 | 1.38 | 0.542 |
| b26 | pre-1950 | $80 | $57 | terra61-medium → sol61-low → sol62-high | $60 | 4.48 | 0.403 |
| b27 | pre-1950 | $100 | $33 | terra61-medium → sol61-low → sol62-high | $35 | 3.68 | 0.454 |
| b28 | pre-1950 | $112 | $51 | terra61-medium → sol62-high → sol61-low | $55 | 4.33 | 0.452 |
| b29 | pre-1950 | $300 | $38 | terra61-medium → sol61-low → sol62-high | $38 | 3.31 | 0.537 |
| b30 | pre-1950 | $530 | $958 | terra61-medium → sol62-high → sol61-low | $877 | 86.14 | 0.718 |
| b31 | ISBN | $4.89 | $4.06 | terra61-medium → sol61-low | $2.00 | 0.44 | 0.091 |
| b32 | ISBN | $2.51 | $4.72 | terra61-medium → sol61-low | $2.00 | 0.14 | 0.090 |
| b33 | modern | $8.78 | $9.78 | terra61-medium → sol61-low | $5.00 | 0.48 | 0.099 |
| b34 | ISBN | $8.42 | $6.30 | terra61-medium → sol61-low | $2.00 | 0.41 | 0.100 |
| b35 | modern | $7.00 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.19 | 0.099 |
| b36 | ISBN | $7.97 | $5.22 | terra61-medium → sol61-low | $2.00 | 0.09 | 0.118 |
| b37 | ISBN | $11 | $17 | terra61-medium → sol61-low | $8.00 | 0.66 | 0.099 |
| b38 | modern | $10 | $5.77 | terra61-medium → sol61-low | $3.00 | 0.69 | 0.119 |
| b39 | modern | $11 | $19 | terra61-medium → sol61-low | $9.00 | 0.88 | 0.101 |
| b40 | modern | $12 | $13 | terra61-medium → sol61-low | $7.00 | 0.82 | 0.134 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.74 | 0.128 |
| b42 | modern | $15 | $7.15 | terra61-medium → sol61-low | $3.00 | 0.21 | 0.101 |
| b43 | modern | $40 | $22 | terra61-medium → sol61-low | $10 | 1.00 | 0.100 |
| b44 | modern | $36 | $29 | terra61-medium → sol61-low → sol62-high | $13 | 8.77 | 0.315 |
| b45 | ISBN | $25 | $14 | terra61-medium → sol61-low | $6.00 | 0.77 | 0.114 |
| b46 | modern | $24 | $20 | terra61-medium → sol61-low | $10 | 0.83 | 0.100 |
| b47 | ISBN | $45 | $30 | terra61-medium → sol61-low → sol62-high | $13 | 4.05 | 0.316 |
| b48 | modern | $52 | $9.66 | terra61-medium → sol61-low | $4.00 | 0.48 | 0.087 |
| b49 | modern | $52 | $24 | terra61-medium → sol61-low | $11 | 1.14 | 0.101 |
| b50 | modern | $95 | $59 | terra61-medium → sol62-high → sol61-low | $57 | 5.14 | 0.456 |
| b51 | modern | $89 | $31 | terra61-medium → sol61-low → sol62-high | $14 | 12.53 | 0.358 |
| b52 | modern | $85 | $41 | terra61-medium → sol61-low → sol62-high | $40 | 3.77 | 0.367 |
| b53 | ISBN | $51 | $38 | terra61-medium → sol61-low → sol62-high | $38 | 3.16 | 0.291 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low | $10 | 0.92 | 0.117 |
| b55 | modern | $89 | $95 | terra61-medium → sol62-high → sol61-low | $91 | 7.57 | 0.362 |
| b56 | modern | $96 | $31 | terra61-medium → sol61-low → sol62-high | $14 | 12.83 | 0.492 |
| b57 | modern | $50 | $32 | terra61-medium → sol61-low → sol62-high | $34 | 7.17 | 0.472 |
| b58 | modern | $59 | $46 | terra61-medium → sol61-low → sol62-high | $40 | 7.06 | 0.522 |
| b59 | modern | $150 | $69 | terra61-medium → sol62-high → sol61-low | $69 | 5.95 | 0.412 |
| b60 | ISBN | $150 | $99 | terra61-medium → sol61-low → sol62-high | $91 | 7.52 | 0.388 |
| b61 | modern | $110 | $19 | terra61-medium → sol61-low | $8.00 | 1.80 | 0.130 |
| b62 | ISBN | $168 | $127 | terra61-medium → sol61-low → sol62-high | $122 | 11.11 | 0.440 |
| b63 | modern | $110 | $33 | terra61-medium → sol61-low → sol62-high | $31 | 6.09 | 0.350 |
| b64 | modern | $168 | $96 | terra61-medium → sol62-high → sol61-low | $86 | 10.45 | 0.367 |
| b65 | modern | $250 | $45 | terra61-medium → sol61-low → sol62-high | $42 | 4.75 | 0.586 |
| b66 | pre-1950 | $18 | $13 | terra61-medium → sol61-low | $7.00 | 0.82 | 0.156 |
| b67 | pre-1950 | $12 | $13 | terra61-medium → sol61-low | $7.00 | 0.68 | 0.093 |
| b68 | pre-1950 | $40 | $23 | terra61-medium → sol61-low → sol62-high | $11 | 0.93 | 0.472 |
| b69 | pre-1950 | $20 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.38 | 0.119 |
| b70 | pre-1950 | $50 | $36 | terra61-medium → sol61-low → sol62-high | $42 | 5.27 | 0.581 |
| b71 | pre-1950 | $90 | $55 | terra61-medium → sol62-high → sol61-low | $48 | 5.17 | 0.355 |
| b72 | pre-1950 | $50 | $44 | terra61-medium → sol61-low → sol62-high | $46 | 3.63 | 0.379 |
| b73 | pre-1950 | $55 | $59 | terra61-medium → sol61-low → sol62-high | $57 | 4.87 | 0.544 |
| b74 | pre-1950 | $50 | $43 | terra61-medium → sol61-low → sol62-high → bookfinder | $45 | 3.72 | 0.499 |
| b75 | pre-1950 | $82 | $18 | terra61-medium → sol61-low | $8.00 | 0.93 | 0.114 |
| b76 | pre-1950 | $50 | $39 | terra61-medium → sol61-low → sol62-high | $42 | 3.86 | 0.329 |
| b77 | pre-1950 | $70 | $133 | terra61-medium → sol62-high → sol61-low | $147 | 14.40 | 0.425 |
| b78 | pre-1950 | $100 | $57 | terra61-medium → sol62-high → sol61-low | $63 | 6.71 | 0.553 |
| b79 | pre-1950 | $126 | $78 | terra61-medium → sol62-high → sol61-low | $74 | 8.13 | 0.410 |
| b80 | pre-1950 | $180 | $122 | terra61-medium → sol61-low → sol62-high | $122 | 10.93 | 0.341 |
| b81 | pre-1950 | $200 | $185 | terra61-medium → sol62-high → sol61-low | $197 | 16.26 | 0.396 |
| b82 | pre-1950 | $160 | $121 | terra61-medium → sol62-high → sol61-low | $119 | 9.84 | 0.330 |
| b83 | pre-1950 | $190 | $157 | terra61-medium → sol61-low → sol62-high | $147 | 12.51 | 0.575 |
| b84 | pre-1950 | $200 | $102 | terra61-medium → sol61-low → sol62-high | $101 | 8.49 | 0.396 |
| b85 | pre-1950 | $125 | $71 | terra61-medium → sol62-high → sol61-low | $73 | 5.90 | 0.338 |
| b86 | pre-1950 | $100 | $49 | terra61-medium → sol61-low → sol62-high → bookfinder | $53 | 4.43 | 0.586 |
| b87 | pre-1950 | $200 | $49 | terra61-medium → sol61-low → sol62-high → bookfinder | $47 | 5.92 | 0.530 |
| b88 | pre-1950 | $250 | $157 | terra61-medium → sol62-high → sol61-low | $161 | 12.98 | 0.588 |
| b89 | pre-1950 | $325 | $244 | terra61-medium → sol62-high → sol61-low | $244 | 20.97 | 0.348 |
| b90 | pre-1950 | $1,000 | $445 | terra61-medium → sol62-high → sol61-low | $486 | 46.91 | 0.511 |
| b91 | ISBN | $3.88 | $3.77 | terra61-medium → sol61-low | $1.00 | 0.39 | 0.091 |
| b92 | ISBN | $6.12 | $5.92 | terra61-medium | $2.00 | 0.24 | 0.044 |
| b93 | ISBN | $7.65 | $4.49 | terra61-medium → sol61-low | $2.00 | 0.23 | 0.101 |
| b94 | ISBN | $7.67 | $5.22 | terra61-medium → sol61-low | $2.00 | 0.18 | 0.116 |
| b95 | ISBN | $5.55 | $5.49 | terra61-medium | $2.00 | 0.25 | 0.040 |
| b96 | ISBN | $6.69 | $7.80 | terra61-medium → sol61-low | $4.00 | 0.63 | 0.119 |
| b97 | ISBN | $5.48 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.28 | 0.100 |
| b98 | ISBN | $8.96 | $11 | terra61-medium → sol61-low | $5.00 | 0.51 | 0.090 |
| b99 | ISBN | $7.39 | $3.20 | terra61-medium | $1.00 | 0.11 | 0.039 |
| b100 | ISBN | $7.45 | $6.07 | terra61-medium → sol61-low | $3.00 | 0.47 | 0.124 |
| b101 | ISBN | $7.50 | $5.99 | terra61-medium → sol61-low | $3.00 | 0.50 | 0.092 |
| b102 | ISBN | $5.87 | $11 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.098 |
| b103 | ISBN | $5.96 | $10 | terra61-medium → sol61-low | $5.00 | 0.59 | 0.091 |
| b104 | ISBN | $6.13 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.30 | 0.118 |
| b105 | ISBN | $5.12 | $6.38 | terra61-medium → sol61-low | $3.00 | 0.35 | 0.099 |
| b106 | ISBN | $7.63 | $8.10 | terra61-medium → sol61-low | $4.00 | 0.48 | 0.099 |
| b107 | ISBN | $11 | $14 | terra61-medium → sol61-low | $7.00 | 0.93 | 0.099 |
| b108 | ISBN | $10 | $8.52 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.091 |
| b109 | ISBN | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.62 | 0.090 |
| b110 | ISBN | $18 | $14 | terra61-medium → sol61-low | $7.00 | 0.71 | 0.092 |
| b111 | ISBN | $13 | $18 | terra61-medium → sol61-low | $8.00 | 0.75 | 0.118 |
| b112 | ISBN | $11 | $6.55 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.090 |
| b113 | ISBN | $10 | $15 | terra61-medium → sol61-low | $8.00 | 1.11 | 0.100 |
| b114 | ISBN | $13 | $18 | terra61-medium → sol61-low | $10 | 1.38 | 0.091 |
| b115 | ISBN | $11 | $11 | terra61-medium → sol61-low | $4.00 | 0.55 | 0.146 |
| b116 | ISBN | $10 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.26 | 0.090 |
| b117 | ISBN | $13 | $8.00 | terra61-medium → sol61-low | $3.00 | 0.70 | 0.099 |
| b118 | ISBN | $11 | $12 | terra61-medium → sol61-low | $6.00 | 0.71 | 0.099 |
| b119 | ISBN | $15 | $13 | terra61-medium → sol61-low | $6.00 | 0.61 | 0.145 |
| b120 | ISBN | $12 | $9.30 | terra61-medium → sol61-low | $5.00 | 0.81 | 0.099 |
| b121 | ISBN | $11 | $9.91 | terra61-medium → sol61-low | $5.00 | 0.60 | 0.110 |
| b122 | ISBN | $42 | $51 | terra61-medium → sol61-low → sol62-high | $53 | 4.67 | 0.440 |
| b123 | ISBN | $28 | $25 | terra61-medium → sol61-low → sol62-high | $12 | 2.15 | 0.350 |
| b124 | ISBN | $28 | $35 | terra61-medium → sol61-low → sol62-high | $35 | 4.40 | 0.280 |
| b125 | ISBN | $23 | $19 | terra61-medium → sol61-low | $9.00 | 0.77 | 0.093 |
| b126 | ISBN | $30 | $17 | terra61-medium → sol61-low | $8.00 | 0.71 | 0.099 |
| b127 | ISBN | $31 | $31 | terra61-medium → sol61-low → sol62-high | $31 | 9.74 | 0.415 |
| b128 | ISBN | $33 | $25 | terra61-medium → sol61-low → sol62-high | $12 | 1.93 | 0.375 |
| b129 | ISBN | $25 | $20 | terra61-medium → sol61-low | $9.00 | 0.84 | 0.098 |
| b130 | ISBN | $20 | $5.16 | terra61-medium → sol61-low | $2.00 | 0.17 | 0.099 |
| b131 | ISBN | $27 | $24 | terra61-medium → sol61-low | $10 | 1.29 | 0.099 |
| b132 | ISBN | $46 | $9.54 | terra61-medium → sol61-low | $4.00 | 0.51 | 0.154 |
| b133 | ISBN | $23 | $17 | terra61-medium → sol61-low → bookfinder | $7.00 | 1.21 | 0.157 |
| b134 | ISBN | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.77 | 0.104 |
| b135 | ISBN | $30 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.24 | 0.111 |
| b136 | ISBN | $25 | $22 | terra61-medium → sol61-low | $11 | 1.02 | 0.099 |
| b137 | ISBN | $30 | $22 | terra61-medium → sol61-low | $10 | 0.95 | 0.118 |
| b138 | ISBN | $85 | $125 | terra61-medium → sol61-low → sol62-high | $124 | 11.28 | 0.487 |
| b139 | ISBN | $85 | $63 | terra61-medium → sol62-high → sol61-low | $62 | 5.72 | 0.356 |
| b140 | ISBN | $71 | $39 | terra61-medium → sol61-low → sol62-high | $38 | 3.77 | 0.290 |
| b141 | ISBN | $50 | $37 | terra61-medium → sol61-low → sol62-high → bookfinder | $38 | 3.86 | 0.536 |
| b142 | ISBN | $56 | $19 | terra61-medium → sol61-low | $10 | 1.04 | 0.100 |
| b143 | modern | $3.78 | $5.63 | terra61-medium → sol61-low | $2.00 | 0.28 | 0.092 |
| b144 | modern | $3.98 | $4.61 | terra61-medium → sol61-low | $2.00 | 0.11 | 0.111 |
| b145 | modern | $4.08 | $4.66 | terra61-medium → sol61-low | $2.00 | 0.12 | 0.134 |
| b146 | modern | $9.62 | $8.63 | terra61-medium → sol61-low | $4.00 | 0.37 | 0.099 |
| b147 | modern | $7.36 | $5.92 | terra61-medium → sol61-low | $3.00 | 0.52 | 0.091 |
| b148 | modern | $7.24 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.099 |
| b149 | modern | $9.12 | $13 | terra61-medium → sol61-low | $7.00 | 0.93 | 0.119 |
| b150 | modern | $9.98 | $14 | terra61-medium → sol61-low | $7.00 | 0.82 | 0.098 |
| b151 | modern | $6.55 | $7.71 | terra61-medium → sol61-low | $4.00 | 0.58 | 0.091 |
| b152 | modern | $8.00 | $2.89 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b153 | modern | $8.25 | $12 | terra61-medium → sol61-low | $6.00 | 0.77 | 0.099 |
| b154 | modern | $6.74 | $5.09 | terra61-medium | $2.00 | 0.14 | 0.040 |
| b155 | modern | $14 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.24 | 0.145 |
| b156 | modern | $14 | $17 | terra61-medium → sol61-low | $9.00 | 1.11 | 0.092 |
| b157 | modern | $14 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.144 |
| b158 | modern | $18 | $32 | terra61-medium → sol61-low → sol62-high | $36 | 7.85 | 0.331 |
| b159 | modern | $13 | $12 | terra61-medium → sol61-low | $5.00 | 0.64 | 0.111 |
| b160 | modern | $14 | $9.42 | terra61-medium → sol61-low | $4.00 | 0.48 | 0.118 |
| b161 | modern | $14 | $11 | terra61-medium → sol61-low | $5.00 | 0.39 | 0.101 |
| b162 | modern | $12 | $6.07 | terra61-medium → sol61-low | $3.00 | 0.38 | 0.114 |
| b163 | modern | $13 | $20 | terra61-medium → sol61-low | $10 | 0.92 | 0.091 |
| b164 | modern | $15 | $7.52 | terra61-medium → sol61-low | $3.00 | 0.44 | 0.101 |
| b165 | modern | $15 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.40 | 0.119 |
| b166 | modern | $20 | $22 | terra61-medium → sol61-low | $6.00 | 6.00 | 0.115 |
| b167 | modern | $13 | $11 | terra61-medium → sol61-low | $5.00 | 0.51 | 0.099 |
| b168 | modern | $11 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.39 | 0.153 |
| b169 | modern | $20 | $22 | terra61-medium → sol61-low | $11 | 1.04 | 0.106 |
| b170 | modern | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.63 | 0.089 |
| b171 | modern | $17 | $18 | terra61-medium → sol61-low | $8.00 | 0.73 | 0.100 |
| b172 | modern | $16 | $17 | terra61-medium → sol61-low | $9.00 | 0.97 | 0.105 |
| b173 | modern | $14 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.38 | 0.116 |
| b174 | modern | $12 | $8.52 | terra61-medium → sol61-low | $4.00 | 0.40 | 0.087 |
| b175 | modern | $12 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.118 |
| b176 | modern | $12 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 3.49 | 0.434 |
| b177 | modern | $26 | $21 | terra61-medium → sol61-low | $10 | 0.89 | 0.099 |
| b178 | modern | $20 | $30 | terra61-medium → sol61-low → sol62-high | $30 | 10.41 | 0.300 |
| b179 | modern | $25 | $18 | terra61-medium → sol61-low | $9.00 | 0.82 | 0.100 |
| b180 | modern | $22 | $17 | terra61-medium → sol61-low | $9.00 | 1.00 | 0.117 |
| b181 | modern | $29 | $16 | terra61-medium → sol61-low | $7.00 | 0.82 | 0.137 |
| b182 | modern | $47 | $38 | terra61-medium → sol61-low → sol62-high | $38 | 3.66 | 0.380 |
| b183 | modern | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.83 | 0.091 |
| b184 | modern | $22 | $11 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.138 |
| b185 | modern | $23 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.35 | 0.091 |
| b186 | modern | $32 | $7.90 | terra61-medium | $3.00 | 0.46 | 0.077 |
| b187 | modern | $45 | $29 | terra61-medium → sol61-low | $13 | 4.23 | 0.115 |
| b188 | modern | $24 | $23 | terra61-medium → sol61-low → sol62-high | $12 | 1.29 | 0.399 |
| b189 | modern | $38 | $33 | terra61-medium → sol61-low → sol62-high | $33 | 6.13 | 0.320 |
| b190 | modern | $35 | $43 | terra61-medium → sol61-low → sol62-high | $49 | 4.31 | 0.384 |
| b191 | modern | $35 | $22 | terra61-medium → sol61-low | $11 | 1.05 | 0.111 |
| b192 | modern | $30 | $13 | terra61-medium → sol61-low | $6.00 | 0.55 | 0.100 |
| b193 | modern | $30 | $25 | terra61-medium → sol61-low → sol62-high | $13 | 2.59 | 0.321 |
| b194 | modern | $22 | $13 | terra61-medium → sol61-low | $6.00 | 0.53 | 0.101 |
| b195 | modern | $28 | $15 | terra61-medium → sol61-low | $7.00 | 0.66 | 0.128 |
| b196 | modern | $39 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.35 | 0.162 |
| b197 | modern | $24 | $18 | terra61-medium → sol61-low | $7.00 | 1.02 | 0.145 |
| b198 | modern | $35 | $18 | terra61-medium → sol61-low | $8.00 | 1.10 | 0.100 |
| b199 | modern | $27 | $11 | terra61-medium → sol61-low | $5.00 | 0.45 | 0.102 |
| b200 | modern | $58 | $48 | terra61-medium → sol61-low → sol62-high | $45 | 4.19 | 0.397 |
| b201 | modern | $72 | $41 | terra61-medium → sol61-low → sol62-high → bookfinder | $43 | 4.03 | 0.405 |
| b202 | modern | $66 | $62 | terra61-medium → sol61-low → sol62-high | $67 | 6.63 | 0.367 |
| b203 | modern | $74 | $13 | terra61-medium → sol61-low | $6.00 | 0.51 | 0.088 |
| b204 | modern | $95 | $35 | terra61-medium → sol61-low → sol62-high | $34 | 6.98 | 0.311 |
| b205 | modern | $56 | $27 | terra61-medium → sol61-low → sol62-high | $13 | 4.40 | 0.288 |
| b206 | modern | $60 | $35 | terra61-medium → sol61-low → sol62-high | $33 | 6.11 | 0.344 |
| b207 | modern | $50 | $16 | terra61-medium → sol61-low | $7.00 | 1.00 | 0.099 |
| b208 | modern | $106 | $50 | terra61-medium → sol62-high → sol61-low | $49 | 4.48 | 0.360 |
| b209 | modern | $240 | $202 | terra61-medium → sol62-high → sol61-low | $207 | 18.61 | 0.512 |
| b210 | pre-1950 | $15 | $21 | terra61-medium → sol61-low | $11 | 1.15 | 0.120 |
| b211 | pre-1950 | $18 | $20 | terra61-medium → sol61-low | $10 | 0.88 | 0.100 |
| b212 | pre-1950 | $13 | $18 | terra61-medium → sol61-low | $9.00 | 0.84 | 0.136 |
| b213 | pre-1950 | $11 | $11 | terra61-medium → sol61-low | $5.00 | 0.51 | 0.118 |
| b214 | pre-1950 | $20 | $14 | terra61-medium → sol61-low | $7.00 | 0.64 | 0.090 |
| b215 | pre-1950 | $32 | $39 | terra61-medium → sol62-high → sol61-low | $38 | 3.72 | 0.429 |
| b216 | pre-1950 | $28 | $12 | terra61-medium → sol61-low | $5.00 | 0.61 | 0.101 |
| b217 | pre-1950 | $30 | $15 | terra61-medium → sol61-low | $7.00 | 0.58 | 0.100 |
| b218 | pre-1950 | $40 | $23 | terra61-medium → sol61-low → sol62-high | $12 | 1.78 | 0.439 |
| b219 | pre-1950 | $25 | $10 | terra61-medium → sol61-low | $5.00 | 0.43 | 0.145 |
| b220 | pre-1950 | $25 | $17 | terra61-medium → sol61-low | $10 | 1.80 | 0.146 |
| b221 | pre-1950 | $40 | $25 | terra61-medium → sol61-low | $12 | 2.26 | 0.138 |
| b222 | pre-1950 | $42 | $26 | terra61-medium → sol61-low | $12 | 2.68 | 0.167 |
| b223 | pre-1950 | $35 | $16 | terra61-medium → sol61-low | $8.00 | 0.72 | 0.118 |
| b224 | pre-1950 | $28 | $10 | terra61-medium → sol61-low | $4.00 | 0.92 | 0.100 |
| b225 | pre-1950 | $20 | $15 | terra61-medium → sol61-low | $7.00 | 0.79 | 0.147 |
| b226 | pre-1950 | $30 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 7.52 | 0.522 |
| b227 | pre-1950 | $45 | $36 | terra61-medium → sol61-low → sol62-high | $37 | 3.99 | 0.359 |
| b228 | pre-1950 | $35 | $16 | terra61-medium → sol61-low | $6.00 | 1.33 | 0.176 |
| b229 | pre-1950 | $35 | $11 | terra61-medium → sol61-low | $5.00 | 0.65 | 0.136 |
| b230 | pre-1950 | $25 | $22 | terra61-medium → sol61-low | $11 | 1.13 | 0.111 |
| b231 | pre-1950 | $40 | $33 | terra61-medium → sol62-high → sol61-low | $35 | 4.80 | 0.415 |
| b232 | pre-1950 | $45 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 8.22 | 0.373 |
| b233 | pre-1950 | $45 | $39 | terra61-medium → sol61-low → sol62-high | $38 | 3.84 | 0.353 |
| b234 | pre-1950 | $40 | $23 | terra61-medium → sol61-low → sol62-high | $11 | 1.27 | 0.294 |
| b235 | pre-1950 | $20 | $18 | terra61-medium → sol61-low | $10 | 1.47 | 0.138 |
| b236 | pre-1950 | $25 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 4.13 | 0.463 |
| b237 | pre-1950 | $25 | $21 | terra61-medium → sol61-low | $10 | 0.93 | 0.108 |
| b238 | pre-1950 | $30 | $30 | terra61-medium → sol61-low → sol62-high | $31 | 9.67 | 0.397 |
| b239 | pre-1950 | $25 | $25 | terra61-medium → sol61-low | $11 | 1.76 | 0.120 |
| b240 | pre-1950 | $25 | $21 | terra61-medium → sol61-low | $10 | 1.04 | 0.156 |
| b241 | pre-1950 | $62 | $45 | terra61-medium → sol61-low → sol62-high | $44 | 3.85 | 0.398 |
| b242 | pre-1950 | $50 | $23 | terra61-medium → sol61-low | $12 | 1.45 | 0.183 |
| b243 | pre-1950 | $50 | $30 | terra61-medium → sol61-low → sol62-high | $31 | 8.24 | 0.321 |
| b244 | pre-1950 | $50 | $93 | terra61-medium → sol62-high → sol61-low | $104 | 13.21 | 0.578 |
| b245 | pre-1950 | $60 | $24 | terra61-medium → sol61-low | $10 | 4.48 | 0.120 |
| b246 | pre-1950 | $75 | $28 | terra61-medium → sol61-low → sol62-high | $13 | 5.53 | 0.580 |
| b247 | pre-1950 | $65 | $54 | terra61-medium → sol62-high → sol61-low | $56 | 4.98 | 0.328 |
| b248 | pre-1950 | $50 | $34 | terra61-medium → sol61-low → sol62-high | $35 | 4.46 | 0.428 |
| b249 | pre-1950 | $55 | $39 | terra61-medium → sol61-low → sol62-high | $40 | 3.74 | 0.316 |
| b250 | pre-1950 | $50 | $33 | terra61-medium → sol61-low → sol62-high | $35 | 5.06 | 0.353 |
