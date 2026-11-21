# Cascade policy from 250 books

Scale anchor: `llm`; BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.53, listings below value spread 0.46, mismatch share 0.08). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.00. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $5.16 | $4.72–$5.63 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $7.42 | $6.80–$8.10 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $7.90 | $7.15–$8.74 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $27 | $25–$30 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $7.80 | $7.06–$8.63 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $28 | $26–$31 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $23 | $21–$25 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $66 | $60–$74 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $151 | $137–$167 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $215 | $192–$238 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $15 | $14–$16 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $26 | $24–$29 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $17 | $15–$19 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $18 | $16–$19 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $13 | $12–$14 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $52 | $47–$57 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $43 | $39–$48 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $133 | $122–$146 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $41 | $37–$45 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $125 | $113–$138 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $12 | $11–$14 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $20 | $18–$22 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $18 | $17–$21 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $15 | $14–$17 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $29 | $26–$32 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $64 | $58–$71 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $38 | $33–$41 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $58 | $52–$64 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $44 | $39–$49 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $1,046 | $946–$1,171 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $4.90 | $4.43–$5.42 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $5.92 | $5.29–$6.55 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $12 | $11–$14 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $7.42 | $6.71–$8.21 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $8.31 | $7.33–$9.42 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $6.23 | $5.63–$6.88 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $21 | $19–$23 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $6.71 | $5.92–$7.71 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $23 | $20–$26 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $16 | $14–$18 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $15 | $13–$16 |
| b42 | Egon Schiele | modern | $15 | $24 | $8.31 | $7.33–$9.54 |
| b43 | Modern Painting | modern | $40 | $22 | $27 | $23–$30 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $37 | $32–$41 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $17 | $15–$19 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $24 | $21–$27 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $35 | $31–$38 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $11 | $10–$13 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $29 | $25–$33 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $70 | $61–$81 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $38 | $33–$43 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $50 | $44–$57 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $45 | $41–$50 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $26 | $22–$29 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $116 | $101–$132 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $38 | $33–$43 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $35 | $31–$40 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $60 | $52–$68 |
| b59 | Night Walk | modern | $150 | — | $83 | $72–$94 |
| b60 | Moonlight | ISBN | $150 | $49 | $124 | $112–$138 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $24 | $21–$27 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $157 | $140–$174 |
| b63 | the Double Helix | modern | $110 | $9.91 | $43 | $37–$48 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $122 | $106–$138 |
| b65 | a President's Odyssey | modern | $250 | $11 | $55 | $48–$63 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $15 | $13–$17 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $15 | $13–$17 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $25 | $22–$29 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $9.66 | $8.52–$11 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $41 | $36–$46 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $60 | $53–$68 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $49 | $44–$56 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $66 | $58–$75 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $48 | $42–$54 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $20 | $17–$22 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $44 | $38–$49 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $153 | $135–$174 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $67 | $59–$76 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $85 | $75–$96 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $138 | $122–$157 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $210 | $185–$238 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $135 | $119–$153 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $176 | $155–$199 |
| b84 | Katooticut | pre-1950 | $200 | — | $115 | $101–$130 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $81 | $71–$91 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $55 | $48–$62 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $55 | $49–$63 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $176 | $155–$199 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $273 | $241–$309 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $511 | $451–$579 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $4.55 | $3.96–$5.22 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $7.42 | $6.55–$8.41 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $5.42 | $4.72–$6.15 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $6.23 | $5.49–$7.15 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $6.63 | $5.85–$7.61 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $9.54 | $8.31–$11 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $8.41 | $7.42–$9.66 |
| b98 | Over China | ISBN | $8.96 | $11 | $13 | $11–$15 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $4.01 | $3.54–$4.61 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $7.42 | $6.46–$8.52 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $7.24 | $6.38–$8.31 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $13 | $11–$15 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $13 | $11–$14 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $7.90 | $6.97–$9.07 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $7.71 | $6.80–$8.85 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $9.78 | $8.63–$11 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $17 | $15–$20 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $10 | $9.19–$12 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $20 | $18–$22 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $18 | $15–$20 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $22 | $20–$24 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $8.10 | $7.15–$9.19 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $18 | $16–$21 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $22 | $20–$25 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $13 | $11–$15 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $8.63 | $7.61–$9.78 |
| b117 | The Louvre | ISBN | $13 | $40 | $9.30 | $8.31–$10 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $15 | $13–$17 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $16 | $14–$18 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $11 | $9.91–$13 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $12 | $11–$14 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $62 | $55–$69 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $31 | $28–$34 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $41 | $38–$46 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $24 | $21–$26 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $20 | $18–$22 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $37 | $33–$41 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $30 | $27–$34 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $24 | $22–$27 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $5.99 | $5.29–$6.88 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $30 | $27–$33 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $12 | $11–$13 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $21 | $19–$23 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $17 | $16–$19 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $8.63 | $7.71–$9.54 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $27 | $24–$30 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $26 | $23–$29 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $159 | $142–$178 |
| b139 | Giving | ISBN | $85 | $3.85 | $78 | $69–$87 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $49 | $44–$55 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $44 | $39–$49 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $23 | $21–$26 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $6.80 | $5.70–$8.10 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $5.63 | $4.72–$6.63 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $5.70 | $4.78–$6.80 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $10 | $8.63–$12 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $7.15 | $5.99–$8.52 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $8.52 | $7.15–$10 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $16 | $14–$19 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $16 | $14–$20 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $9.19 | $7.71–$11 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $3.41 | $2.86–$4.06 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $14 | $12–$16 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $6.07 | $5.09–$7.24 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $8.21 | $6.88–$9.66 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $21 | $18–$24 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $8.63 | $7.24–$10 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $38 | $32–$44 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $14 | $12–$17 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $11 | $9.54–$14 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $13 | $12–$16 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $7.24 | $6.07–$8.63 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $24 | $21–$28 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $9.19 | $7.71–$11 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $7.06 | $5.99–$8.41 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $26 | $22–$31 |
| b167 | Great Maps | modern | $13 | $10 | $13 | $11–$15 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $8.96 | $7.42–$11 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $26 | $22–$30 |
| b170 | the English Language | modern | $12 | $12 | $14 | $12–$17 |
| b171 | the Castle | modern | $17 | $17 | $22 | $19–$25 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $21 | $18–$25 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $11 | $9.07–$13 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $10 | $8.63–$12 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $11 | $9.42–$13 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $33 | $28–$38 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $25 | $21–$29 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $37 | $31–$43 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $22 | $19–$26 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $21 | $18–$25 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $19 | $17–$22 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $46 | $39–$53 |
| b183 | Degas | modern | $23 | $14 | $17 | $15–$20 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $14 | $12–$16 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $9.91 | $8.63–$12 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $9.78 | $8.41–$11 |
| b187 | Joe Zucker | modern | $45 | $57 | $36 | $31–$42 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $27 | $24–$32 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $41 | $35–$48 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $49 | $43–$58 |
| b191 | History of Cartography | modern | $35 | $24 | $26 | $22–$30 |
| b192 | Persian Painting | modern | $30 | $17 | $16 | $14–$19 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $31 | $26–$36 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $15 | $13–$18 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $19 | $16–$22 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $11 | $9.30–$13 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $22 | $19–$25 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $22 | $19–$26 |
| b199 | The French Café | modern | $27 | $27 | $13 | $11–$15 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $57 | $49–$67 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $52 | $44–$60 |
| b202 | Lost Girls | modern | $66 | $37 | $73 | $63–$85 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $16 | $13–$18 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $44 | $37–$53 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $33 | $28–$38 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $42 | $36–$49 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $20 | $17–$23 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $63 | $54–$73 |
| b209 | Francis Bacon | modern | $240 | $160 | $235 | $202–$273 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $23 | $21–$27 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $23 | $20–$26 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $20 | $17–$23 |
| b213 | Digte | pre-1950 | $11 | — | $12 | $11–$14 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $16 | $14–$18 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $41 | $37–$48 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $13 | $11–$15 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $16 | $14–$18 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $26 | $22–$29 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $11 | $9.91–$13 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $19 | $17–$22 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $28 | $24–$32 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $28 | $25–$32 |
| b223 | Historic Houses of Early America | pre-1950 | $35 | $12 | $18 | $16–$21 |
| b224 | Many Inventions | pre-1950 | $28 | $50 | $11 | $9.66–$13 |
| b225 | Shakespeare's Comedy of the Merchant of  | pre-1950 | $20 | — | $16 | $14–$19 |
| b226 | Charles Auchester: a memorial | pre-1950 | $30 | — | $31 | $27–$36 |
| b227 | Michelangelo Architetto | pre-1950 | $45 | $45 | $39 | $34–$45 |
| b228 | Old Goriot | pre-1950 | $35 | $41 | $18 | $16–$21 |
| b229 | the Ocean of Theosophy | pre-1950 | $35 | $58 | $12 | $11–$14 |
| b230 | Charles H. Taylor: builder of the Boston | pre-1950 | $25 | $29 | $24 | $21–$28 |
| b231 | Practical Paper-making: a manual for pap | pre-1950 | $40 | — | $37 | $32–$42 |
| b232 | Printing of To-day: An Illustrated Surve | pre-1950 | $45 | $35 | $32 | $28–$36 |
| b233 | Stanley Gibbons Monthly Journal, vol. XV | pre-1950 | $45 | — | $43 | $38–$49 |
| b234 | Journalism in California: by John P. You | pre-1950 | $40 | $18 | $26 | $23–$30 |
| b235 | the Works of Virgil | pre-1950 | $20 | — | $21 | $18–$23 |
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $30 | $26–$33 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $24 | $21–$27 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $33 | $28–$37 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $29 | $25–$33 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $23 | $20–$26 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $48 | $43–$55 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $26 | $23–$30 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $33 | $29–$38 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $104 | $91–$118 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $26 | $23–$30 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $31 | $27–$36 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $60 | $52–$69 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $38 | $33–$43 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $43 | $38–$49 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $37 | $33–$43 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×0.96 | 118/216 |
| Good+ without shipping (v2) | 216 | ×0.61 | 171/216 |
| Good+ without shipping (round 1) | 7 | ×0.65 | 5/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×0.90 | 133/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×0.97; tightest b244 ×0.34, b239 ×0.39, b60 ×0.40, b87 ×0.40.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 71 of 216.
- b30 My Travels in Europe and America, 1893: consensus $1,046 vs ceiling $28 (×37.41); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $78 vs ceiling $3.85 (×20.18); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $44 vs ceiling $4.17 (×10.59); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $26 vs ceiling $3.98 (×6.46); P(the listing is a mismatch) = 1.00
- b193 the Life and Adventures of Nicholas Nickleby: consensus $31 vs ceiling $5.17 (×5.93); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $55 vs ceiling $11 (×4.83); P(the listing is a mismatch) = 0.99
- b63 the Double Helix: consensus $43 vs ceiling $9.91 (×4.29); P(the listing is a mismatch) = 0.95
- b204 Leonardo da Vinci: consensus $46 vs ceiling $14 (×3.35); P(the listing is a mismatch) = 0.64
- b244 History of Western Philosophy: and its connection : consensus $108 vs ceiling $35 (×3.09); P(the listing is a mismatch) = 0.06
- b239 the Outline of History: being a plain history of l: consensus $30 vs ceiling $11 (×2.67); P(the listing is a mismatch) = 0.03
- b60 Moonlight: consensus $128 vs ceiling $49 (×2.62); P(the listing is a mismatch) = 0.08
- b87 the Gospel of the Red Man: an indian bible: consensus $57 vs ceiling $22 (×2.59); P(the listing is a mismatch) = 0.03
- b142 Time Rhythm and Repose: consensus $24 vs ceiling $10 (×2.32); P(the listing is a mismatch) = 0.04
- b120 The Scots: A Photohistory: consensus $12 vs ceiling $5.44 (×2.20); P(the listing is a mismatch) = 0.03
- b158 The Annals of San Francisco: Together with the Con: consensus $40 vs ceiling $18 (×2.19); P(the listing is a mismatch) = 0.09
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $13 vs ceiling $6.22 (×2.15); P(the listing is a mismatch) = 0.03
- b194 Cézanne: The Late Work: consensus $16 vs ceiling $7.75 (×2.11); P(the listing is a mismatch) = 0.08
- b202 Lost Girls: consensus $78 vs ceiling $37 (×2.09); P(the listing is a mismatch) = 0.08
- b73 Helena's Household: tale of Rome in the first cent: consensus $68 vs ceiling $33 (×2.06); P(the listing is a mismatch) = 0.02
- b78 the Celtic Temperament: and other essays: consensus $69 vs ceiling $33 (×2.06); P(the listing is a mismatch) = 0.02
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $82 vs ceiling $41 (×2.00); P(the listing is a mismatch) = 0.02
- b188 The Tarim Mummies: Ancient China and the Mystery o: consensus $29 vs ceiling $15 (×1.95); P(the listing is a mismatch) = 0.06
- b96 Medicine: An Illustrated History: consensus $9.91 vs ceiling $5.48 (×1.81); P(the listing is a mismatch) = 0.02
- b103 Above Mexico City: a new collection of original an: consensus $13 vs ceiling $7.24 (×1.80); P(the listing is a mismatch) = 0.02
- b107 the Vanguard Landscapes and Gardens of Martha Schw: consensus $18 vs ceiling $9.98 (×1.77); P(the listing is a mismatch) = 0.02
- b81 the Judicial Murder of Mary E. Surratt: consensus $215 vs ceiling $125 (×1.72); P(the listing is a mismatch) = 0.01
- b100 Monotype: mediums and methods for painterly printm: consensus $7.71 vs ceiling $4.50 (×1.71); P(the listing is a mismatch) = 0.01
- b136 The Life and Work of Winslow Homer: consensus $28 vs ceiling $16 (×1.71); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $46 vs ceiling $27 (×1.70); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $49 vs ceiling $29 (×1.69); P(the listing is a mismatch) = 0.01
- b114 "the World of Art" Movement in Early 20th-Century : consensus $23 vs ceiling $14 (×1.67); P(the listing is a mismatch) = 0.01
- b250 Golden Thoughts on Mother, Home and Heaven: From p: consensus $38 vs ceiling $23 (×1.67); P(the listing is a mismatch) = 0.01
- b126 Hometowns: An American Pilgrimage: consensus $21 vs ceiling $12 (×1.66); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $21 vs ceiling $13 (×1.62); P(the listing is a mismatch) = 0.01
- b110 Shamanic Regalia: In the Far North: consensus $18 vs ceiling $11 (×1.62); P(the listing is a mismatch) = 0.01
- b119 The French Archive: of Design and Decoration: consensus $16 vs ceiling $10 (×1.57); P(the listing is a mismatch) = 0.01
- b80 the United States with Excursions to Mexico, Cuba,: consensus $140 vs ceiling $89 (×1.57); P(the listing is a mismatch) = 0.01
- b105 Collecting Textiles: consensus $8.00 vs ceiling $5.11 (×1.57); P(the listing is a mismatch) = 0.01
- b185 Enduring Creation: Art, Pain and Fortitude: consensus $10 vs ceiling $6.66 (×1.56); P(the listing is a mismatch) = 0.03
- b24 The Works of William Shakespeare: Complete: consensus $16 vs ceiling $9.99 (×1.56); P(the listing is a mismatch) = 0.01
- b153 Tracks, Tires & Wires: Public Transportation in Ca: consensus $14 vs ceiling $9.36 (×1.54); P(the listing is a mismatch) = 0.02
- b209 Francis Bacon: consensus $247 vs ceiling $160 (×1.54); P(the listing is a mismatch) = 0.02
- b223 Historic Houses of Early America: consensus $18 vs ceiling $12 (×1.53); P(the listing is a mismatch) = 0.01
- b206 The Complete Work of Raphael: consensus $44 vs ceiling $29 (×1.50); P(the listing is a mismatch) = 0.02
- b122 The World of Donald Evans: consensus $63 vs ceiling $42 (×1.49); P(the listing is a mismatch) = 0.01
- b70 the Odyssey of Homer: translated into English blan: consensus $41 vs ceiling $28 (×1.47); P(the listing is a mismatch) = 0.01
- b234 Journalism in California: by John P. Young [and] P: consensus $26 vs ceiling $18 (×1.47); P(the listing is a mismatch) = 0.01
- b14 the User Illusion: cutting consciousness down to s: consensus $18 vs ceiling $12 (×1.45); P(the listing is a mismatch) = 0.01
- b20 Le Corbusier Le Grand: consensus $128 vs ceiling $89 (×1.44); P(the listing is a mismatch) = 0.02
- b33 Better English Made Easy: the Henry Thomas method: consensus $13 vs ceiling $8.78 (×1.43); P(the listing is a mismatch) = 0.02
- b118 Art of Embroidery: great needlework collections of: consensus $15 vs ceiling $10 (×1.41); P(the listing is a mismatch) = 0.01
- b211 Outline of Great Books: comprising two hundred and: consensus $23 vs ceiling $16 (×1.39); P(the listing is a mismatch) = 0.01
- b77 Mémorial de Sainte-Hélène, par le cte de Las Ca: consensus $155 vs ceiling $112 (×1.38); P(the listing is a mismatch) = 0.01
- b125 Paper Girls: the complete story: consensus $24 vs ceiling $17 (×1.37); P(the listing is a mismatch) = 0.01
- b02 Scribes, Warriors and Kings: The City of Copan and: consensus $7.52 vs ceiling $5.50 (×1.37); P(the listing is a mismatch) = 0.01
- b113 The Latin American Spirit: Art and Artists in the : consensus $18 vs ceiling $13 (×1.37); P(the listing is a mismatch) = 0.01
- b146 A Place in the Country: With 264 illustrations, 98: consensus $11 vs ceiling $7.83 (×1.36); P(the listing is a mismatch) = 0.02
- b18 Ruins of Ancient Rome: the drawings of French arch: consensus $133 vs ceiling $99 (×1.35); P(the listing is a mismatch) = 0.01
- b58 Modern Nature: Georgia O’Keeffe and Lake George: consensus $60 vs ceiling $45 (×1.33); P(the listing is a mismatch) = 0.02
- b106 Plays of Our Time: consensus $10 vs ceiling $7.59 (×1.32); P(the listing is a mismatch) = 0.01
- b171 the Castle: consensus $22 vs ceiling $17 (×1.32); P(the listing is a mismatch) = 0.02
- b133 Popes Through the Ages: consensus $21 vs ceiling $16 (×1.32); P(the listing is a mismatch) = 0.01
- b55 Textiles: The Whole Story: Uses, Meanings, Signifi: consensus $118 vs ceiling $90 (×1.30); P(the listing is a mismatch) = 0.02
- b28 The American Conflict, vol. II: A History of the G: consensus $58 vs ceiling $45 (×1.29); P(the listing is a mismatch) = 0.01
- b167 Great Maps: consensus $13 vs ceiling $10 (×1.29); P(the listing is a mismatch) = 0.02
- b212 the Covered Wagon: consensus $20 vs ceiling $16 (×1.29); P(the listing is a mismatch) = 0.01
- b47 The Romantic Spirit in German Art: 1790–1990: consensus $35 vs ceiling $27 (×1.28); P(the listing is a mismatch) = 0.01
- b11 Thomas Heatherwick Making : consensus $15 vs ceiling $12 (×1.26); P(the listing is a mismatch) = 0.01
- b48 Dictionary of Art and Artists: consensus $12 vs ceiling $9.15 (×1.26); P(the listing is a mismatch) = 0.02
- b06 The Poetic Home: Designing the 19th-Century Domest: consensus $28 vs ceiling $23 (×1.25); P(the listing is a mismatch) = 0.01
- b04 Edgar Degas: Life and Work: consensus $27 vs ceiling $22 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.08. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.14 | 0.32 | +0.03 | +0.2 | -0.05 | -1.1 | 2.2 |
| haiku55-low | ×1.13 | 0.49 | +0.04 | +0.2 | -0.14 | -1.8 | 1.9 |
| terra61-low | ×1.03 | 0.32 | -0.05 | -0.4 | -0.02 | -0.3 | 1.3 |
| sonnet55-low | ×0.85 | 0.77 | -0.18 | -0.6 | -0.45 | **-3.8** | 0.1 |
| haiku55-medium | ×1.12 | 0.41 | -0.13 | -0.8 | -0.14 | **-2.2** | 2.1 |
| sol61-low | ×1.00 | 0.21 | +0.11 | **+4.0** | +0.02 | +1.7 | 2.4 |
| terra61-medium | ×1.02 | 0.19 | +0.09 | **+3.4** | +0.05 | **+3.5** | 2.8 |
| haiku55-high | ×1.09 | 0.38 | -0.02 | -0.1 | -0.05 | -0.8 | 2.9 |
| terra61-high | ×1.01 | 0.25 | +0.22 | **+2.4** | +0.07 | +1.7 | 5.1 |
| haiku55-xhigh | ×1.10 | 0.35 | -0.09 | -0.7 | -0.05 | -0.9 | 5.6 |
| sol62-medium | ×0.88 | 0.18 | +0.04 | +1.0 | +0.04 | **+2.4** | 5.8 |
| sol62-high | ×0.89 | 0.22 | +0.11 | **+3.6** | +0.04 | **+2.6** | 10.0 |
| astra62-high | ×0.83 | 0.24 | +0.17 | +1.9 | +0.12 | **+3.2** | 7.0 |
| bf1_good | **×0.55** | 0.63 | +nan | +nan | +0.33 | +1.3 | — |
| reference | ×1.19 | 0.51 | +0.15 | **+2.1** | -0.00 | -0.0 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b148 ×1.44; b168 ×1.44; b162 ×1.42; b150 ×1.42; b164 ×1.42

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $1,046)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.92; annotators say $28)
- b50's BookFinder ceiling ($322) looks like a mismatch (P = 0.62; annotators say $69)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $26)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 0.95; annotators say $43)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 0.99; annotators say $55)
- b117's BookFinder ceiling ($40) looks like a mismatch (P = 1.00; annotators say $9.30)
- b135's BookFinder ceiling ($30) looks like a mismatch (P = 0.99; annotators say $8.63)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $78)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $44)
- b193's BookFinder ceiling ($5.17) looks like a mismatch (P = 1.00; annotators say $31)
- b198's BookFinder ceiling ($231) looks like a mismatch (P = 1.00; annotators say $22)
- b204's BookFinder ceiling ($14) looks like a mismatch (P = 0.64; annotators say $46)
- sonnet55-low's error drifts with value (slope -0.45, z -3.8)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.14, z -2.2)
- sol61-low errs differently on pre-1950 books (+0.11 log, z +4.0)
- terra61-medium errs differently on pre-1950 books (+0.09 log, z +3.4)
- terra61-medium's error drifts with value (slope +0.05, z +3.5)
- terra61-high errs differently on pre-1950 books (+0.22 log, z +2.4)
- sol62-medium's error drifts with value (slope +0.04, z +2.4)
- sol62-high errs differently on pre-1950 books (+0.11 log, z +3.6)
- sol62-high's error drifts with value (slope +0.04, z +2.6)
- astra62-high's error drifts with value (slope +0.12, z +3.2)
- bf1_good is biased ×0.55
- reference errs differently on pre-1950 books (+0.15 log, z +2.1)

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950, no ISBN (79) | pooled |
|---|---|---|---|---|
| sol61-low | ×0.98, σ 0.16 | ×0.96, σ 0.24 | ×1.07, σ 0.18 | ×1.00, σ 0.21 |
| terra61-medium | ×1.00, σ 0.16 | ×0.99, σ 0.20 | ×1.07, σ 0.18 | ×1.02, σ 0.19 |
| sol62-high | ×0.87, σ 0.14 | ×0.84, σ 0.24 | ×0.95, σ 0.20 | ×0.89, σ 0.22 |
| bookfinder | ×0.89, σ 0.35 (up 0.27 / down 0.42), mismatch 0.07, hit 91% | ×1.09, σ 0.43 (up 0.48 / down 0.37), mismatch 0.10, hit 80% | ×1.21, σ 0.66 (up 0.77 / down 0.53), mismatch 0.04, hit 68% | up 0.53 / down 0.46, mismatch 0.08 |
| value prior (median, spread) | $10, ×1.9 | $13, ×2.0 | $26, ×2.1 | |

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 91% of ISBN books, 80% of no ISBN, 1950+ or undated books, 68% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 7.91 |
| 1 | terra61-medium | 0.048 | 2.35 |
| 2 | sol61-low | 0.062 | 1.81 |
| 3 | sol62-high | 0.256 | 1.67 |
| 4 | bookfinder | 0.072 | 1.65 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.364
- sol61-low: +0.291
- bookfinder: +0.012
- sol62-high: +0.131

### ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 91% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 50% | 100% | 78% | 4% | 0% | 0.100 | 0.28 | terra61-medium → sol61-low |
| $10–$30 | 45% | 100% | 100% | 11% | 9% | 0.140 | 0.85 | terra61-medium → sol61-low |
| $30–$100 | 5% | 100% | 100% | 76% | 97% | 0.414 | 4.32 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 100% | 89% | 11% | 8% | 0.132 | 0.73 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 80% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 35% | 100% | 84% | 3% | 0% | 0.103 | 0.42 | terra61-medium → sol61-low |
| $10–$30 | 53% | 100% | 100% | 14% | 11% | 0.150 | 1.31 | terra61-medium → sol61-low |
| $30–$100 | 12% | 100% | 100% | 83% | 97% | 0.419 | 6.00 | terra61-medium → sol61-low → sol62-high → bookfinder |
| $100– | 0% | 100% | 100% | 100% | 100% | 0.438 | 8.73 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 100% | 95% | 18% | 17% | 0.165 | 1.55 | |

### pre-1950, no ISBN

First call: **terra61-medium**. BookFinder returns a genuine ceiling for 68% of these books. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | bookfinder | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|---|
| $0.00–$10 | 9% | 100% | 89% | 0% | 0% | 0.104 | 0.42 | terra61-medium → sol61-low |
| $10–$30 | 49% | 100% | 100% | 5% | 16% | 0.156 | 1.60 | terra61-medium → sol61-low |
| $30–$100 | 38% | 100% | 100% | 11% | 99% | 0.372 | 4.76 | terra61-medium → sol61-low → sol62-high |
| $100– | 3% | 100% | 100% | 90% | 100% | 0.431 | 11.30 | terra61-medium → sol61-low → sol62-high → bookfinder |
| all | 100% | 100% | 99% | 10% | 49% | 0.243 | 3.03 | |

Candidates the menu passed over: 

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.91 | — | 1.74 | 0.163 | 18% |  | 250 |
| cascade | 1.91 | +0.00 ± 0.00 | 1.75 | 0.160 | 15% |  | 250 |
| greedy, ≤3 tiers | 1.93 | +0.02 ± 0.02 | 1.78 | 0.149 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 1.93 | +0.02 ± 0.02 | 1.78 | 0.149 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.94 | +0.03 ± 0.02 | 1.72 | 0.221 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 1.94 | +0.04 ± 0.02 | 1.72 | 0.223 | 100% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 2.08 | +0.17 ± 0.07 | 1.96 | 0.117 | 20% |  | 250 |
| menu: sol61-low + terra61-medium | 2.10 | +0.19 ± 0.07 | 2.00 | 0.104 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 2.12 | +0.21 ± 0.07 | 1.94 | 0.174 | 100% |  | 250 |
| BookFinder first, then terra61-medium + sol62-high | 2.25 | +0.34 ± 0.17 | 2.04 | 0.210 | 100% | 5 | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 2.32 | +0.42 ± 0.14 | 2.16 | 0.170 | 26% | 10 | 250 |
| menu: terra61-medium + sol62-high | 2.33 | +0.43 ± 0.14 | 2.17 | 0.165 | 0% | 16 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 2.36 | +0.46 ± 0.12 | 2.15 | 0.214 | 31% | 19 | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.37 | +0.46 ± 0.12 | 2.12 | 0.248 | 100% | 13 | 250 |
| menu: sol61-low + sol62-high | 2.40 | +0.50 ± 0.12 | 2.20 | 0.204 | 0% | 22 | 250 |
| menu: terra61-medium | 2.74 | +0.83 ± 0.20 | 2.69 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.74 | +0.83 ± 0.20 | 2.69 | 0.048 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 2.76 | +0.85 ± 0.19 | 2.68 | 0.076 | 42% |  | 250 |
| BookFinder first, then terra61-medium | 2.78 | +0.87 ± 0.19 | 2.66 | 0.120 | 100% |  | 250 |
| BookFinder first, then sol61-low | 3.02 | +1.12 ± 0.32 | 2.89 | 0.134 | 100% |  | 250 |
| menu: bookfinder + sol61-low | 3.05 | +1.14 ± 0.33 | 2.95 | 0.100 | 53% |  | 250 |
| terra61-medium (raw) | 3.07 | +1.17 ± 0.23 | 3.02 | 0.048 | 0% |  | 250 |
| menu: sol61-low | 3.08 | +1.17 ± 0.33 | 3.01 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 3.08 | +1.17 ± 0.33 | 3.01 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol62-high | 3.29 | +1.39 ± 0.23 | 2.97 | 0.328 | 100% | 53 | 250 |
| sol61-low (raw) | 3.32 | +1.41 ± 0.37 | 3.25 | 0.062 | 0% |  | 250 |
| menu: bookfinder + sol62-high | 3.37 | +1.47 ± 0.23 | 3.08 | 0.294 | 58% | 53 | 250 |
| menu: sol62-high | 3.67 | +1.77 ± 0.26 | 3.42 | 0.256 | 0% | 53 | 250 |
| fixed routing | 6.15 | +4.39 ± 0.76 | 6.06 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 8.16 | +6.25 ± 1.03 | 8.09 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 8.16 | +6.25 ± 1.03 | 8.09 | 0.072 | 100% |  | 250 |
| prior only | 9.86 | +7.95 ± 1.08 | 9.86 | 0.000 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-high | 2.67 | — | 2.49 | 0.177 | 17% |  | 30 |
| menu: sol61-low + sol62-high | 2.67 | +0.00 ± 0.01 | 2.50 | 0.165 | 0% |  | 30 |
| menu: bookfinder + sol61-low | 2.69 | +0.02 ± 0.14 | 2.61 | 0.083 | 33% |  | 30 |
| menu: sol61-low | 2.72 | +0.05 ± 0.19 | 2.66 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 2.72 | +0.05 ± 0.19 | 2.66 | 0.060 | 0% |  | 30 |
| BookFinder first, then sol61-low + sol62-high | 2.75 | +0.08 ± 0.12 | 2.50 | 0.249 | 100% |  | 30 |
| BookFinder first, then sol61-low | 2.83 | +0.16 ± 0.17 | 2.68 | 0.142 | 100% |  | 30 |
| menu: sol62-high | 2.89 | +0.22 ± 0.19 | 2.65 | 0.244 | 0% |  | 30 |
| sol62-high (bias-corrected) | 2.89 | +0.22 ± 0.19 | 2.65 | 0.244 | 0% |  | 30 |
| cascade | 2.92 | +0.25 ± 0.34 | 2.77 | 0.149 | 5% |  | 30 |
| greedy, ≤3 tiers | 2.92 | +0.25 ± 0.34 | 2.77 | 0.145 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 2.92 | +0.25 ± 0.34 | 2.77 | 0.145 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 2.92 | +0.25 ± 0.34 | 2.77 | 0.150 | 6% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 3.04 | +0.37 ± 0.38 | 2.92 | 0.111 | 17% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 3.04 | +0.37 ± 0.34 | 2.81 | 0.226 | 100% |  | 30 |
| cascade, then BookFinder ceiling | 3.04 | +0.37 ± 0.34 | 2.81 | 0.229 | 100% |  | 30 |
| menu: bookfinder + sol62-high | 3.05 | +0.38 ± 0.27 | 2.78 | 0.268 | 33% |  | 30 |
| menu: sol61-low + terra61-medium | 3.05 | +0.38 ± 0.38 | 2.95 | 0.097 | 0% |  | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 3.10 | +0.43 ± 0.35 | 2.96 | 0.136 | 8% |  | 30 |
| menu: terra61-medium + sol62-high | 3.10 | +0.44 ± 0.36 | 2.97 | 0.130 | 0% |  | 30 |
| BookFinder first, then sol62-high | 3.11 | +0.44 ± 0.26 | 2.78 | 0.325 | 100% |  | 30 |
| terra61-high (bias-corrected) | 3.13 | +0.46 ± 0.40 | 3.04 | 0.083 | 0% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium | 3.16 | +0.49 ± 0.38 | 2.98 | 0.179 | 100% |  | 30 |
| menu: bookfinder + terra61-medium | 3.22 | +0.55 ± 0.43 | 3.15 | 0.068 | 27% |  | 30 |
| menu: terra61-medium | 3.23 | +0.56 ± 0.45 | 3.18 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 3.23 | +0.56 ± 0.45 | 3.18 | 0.048 | 0% |  | 30 |
| BookFinder first, then terra61-medium + sol62-high | 3.25 | +0.58 ± 0.34 | 3.03 | 0.218 | 100% |  | 30 |
| sol62-high (raw) | 3.33 | +0.66 ± 0.34 | 3.09 | 0.244 | 0% |  | 30 |
| BookFinder first, then terra61-medium | 3.37 | +0.70 ± 0.42 | 3.24 | 0.130 | 100% |  | 30 |
| astra62-high (bias-corrected) | 3.43 | +0.76 ± 0.41 | 3.01 | 0.423 | 0% |  | 30 |
| sol62-medium (bias-corrected) | 3.52 | +0.85 ± 0.49 | 3.40 | 0.125 | 0% |  | 30 |
| sol61-low (raw) | 3.58 | +0.91 ± 0.47 | 3.52 | 0.060 | 0% |  | 30 |
| terra61-high (raw) | 3.78 | +1.11 ± 0.84 | 3.70 | 0.083 | 0% |  | 30 |
| terra61-medium (raw) | 3.84 | +1.17 ± 0.60 | 3.79 | 0.048 | 0% |  | 30 |
| luna6-low (bias-corrected) | 3.86 | +1.19 ± 0.48 | 3.84 | 0.023 | 0% |  | 30 |
| sol62-medium (raw) | 3.87 | +1.21 ± 0.77 | 3.75 | 0.125 | 0% |  | 30 |
| terra61-low (bias-corrected) | 4.13 | +1.46 ± 0.47 | 4.11 | 0.022 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 4.18 | +1.51 ± 0.54 | 4.11 | 0.066 | 0% |  | 30 |
| astra62-high (raw) | 4.28 | +1.61 ± 0.76 | 3.86 | 0.423 | 0% |  | 30 |
| luna6-low (raw) | 4.65 | +1.99 ± 0.75 | 4.63 | 0.023 | 0% |  | 30 |
| haiku55-medium (bias-corrected) | 4.79 | +2.12 ± 0.88 | 4.76 | 0.023 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 4.81 | +2.14 ± 0.95 | 4.78 | 0.030 | 0% |  | 30 |
| fixed routing | 4.90 | +2.23 ± 0.59 | 4.79 | 0.104 | 83% |  | 30 |
| haiku55-xhigh (raw) | 5.61 | +2.94 ± 1.09 | 5.54 | 0.066 | 0% |  | 30 |
| terra61-low (raw) | 5.64 | +2.97 ± 0.99 | 5.62 | 0.022 | 0% |  | 30 |
| haiku55-low (bias-corrected) | 5.85 | +3.18 ± 1.35 | 5.83 | 0.020 | 0% |  | 30 |
| haiku55-high (raw) | 5.96 | +3.29 ± 1.66 | 5.93 | 0.030 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 5.99 | +3.32 ± 1.46 | 5.90 | 0.081 | 100% |  | 30 |
| menu: bookfinder | 5.99 | +3.32 ± 1.46 | 5.90 | 0.081 | 100% |  | 30 |
| haiku55-medium (raw) | 6.68 | +4.01 ± 1.44 | 6.65 | 0.023 | 0% |  | 30 |
| haiku55-low (raw) | 8.32 | +5.65 ± 2.41 | 8.30 | 0.020 | 0% |  | 30 |
| prior only | 8.43 | +5.76 ± 1.92 | 8.43 | 0.000 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 8.66 | +5.99 ± 1.73 | 8.64 | 0.017 | 0% |  | 30 |
| sonnet55-low (raw) | 10.27 | +7.60 ± 2.39 | 10.25 | 0.017 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: terra61-medium | 3.70 | — | 3.65 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 3.70 | +0.00 ± 0.00 | 3.65 | 0.048 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 3.81 | +0.11 ± 0.07 | 3.73 | 0.076 | 42% |  | 250 |
| menu: sol61-low + sol62-high | 3.83 | +0.13 ± 0.16 | 3.63 | 0.204 | 0% | 22 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 3.83 | +0.14 ± 0.13 | 3.62 | 0.214 | 31% | 19 | 250 |
| BookFinder first, then terra61-medium | 3.85 | +0.15 ± 0.07 | 3.73 | 0.120 | 100% |  | 250 |
| BookFinder first, then sol61-low + sol62-high | 3.89 | +0.19 ± 0.14 | 3.65 | 0.248 | 100% | 13 | 250 |
| menu: sol61-low | 3.92 | +0.22 ± 0.27 | 3.86 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 3.92 | +0.22 ± 0.27 | 3.86 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol61-low | 3.93 | +0.23 ± 0.27 | 3.79 | 0.134 | 100% |  | 250 |
| menu: bookfinder + sol61-low | 3.94 | +0.24 ± 0.27 | 3.84 | 0.100 | 53% |  | 250 |
| menu: terra61-medium + sol62-high | 3.96 | +0.26 ± 0.21 | 3.79 | 0.165 | 0% | 16 | 250 |
| BookFinder first, then terra61-medium + sol62-high | 3.98 | +0.28 ± 0.23 | 3.77 | 0.210 | 100% | 5 | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 3.99 | +0.29 ± 0.21 | 3.82 | 0.170 | 26% | 10 | 250 |
| BookFinder first, then sol62-high | 4.03 | +0.33 ± 0.26 | 3.70 | 0.328 | 100% | 53 | 250 |
| terra61-medium (raw) | 4.06 | +0.36 ± 0.20 | 4.01 | 0.048 | 0% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 4.06 | +0.36 ± 0.22 | 3.95 | 0.117 | 20% |  | 250 |
| menu: sol61-low + terra61-medium | 4.07 | +0.37 ± 0.23 | 3.96 | 0.104 | 0% |  | 250 |
| menu: bookfinder + sol62-high | 4.08 | +0.38 ± 0.27 | 3.79 | 0.294 | 58% | 53 | 250 |
| sol61-low (raw) | 4.23 | +0.53 ± 0.33 | 4.17 | 0.062 | 0% |  | 250 |
| menu: sol62-high | 4.25 | +0.55 ± 0.30 | 3.99 | 0.256 | 0% | 53 | 250 |
| BookFinder first, then sol61-low + terra61-medium | 4.38 | +0.68 ± 0.24 | 4.21 | 0.174 | 100% |  | 250 |
| greedy, ≤3 tiers | 4.99 | +1.29 ± 0.31 | 4.84 | 0.149 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 4.99 | +1.29 ± 0.31 | 4.84 | 0.149 | 0% |  | 250 |
| cascade | 5.14 | +1.44 ± 0.31 | 4.98 | 0.160 | 15% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 5.18 | +1.48 ± 0.32 | 5.02 | 0.163 | 18% |  | 250 |
| cascade, then BookFinder ceiling | 5.54 | +1.84 ± 0.33 | 5.32 | 0.223 | 100% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 5.57 | +1.87 ± 0.33 | 5.34 | 0.221 | 100% |  | 250 |
| fixed routing | 6.54 | +3.45 ± 0.78 | 6.46 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 8.34 | +4.64 ± 0.91 | 8.27 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 8.34 | +4.64 ± 0.91 | 8.27 | 0.072 | 100% |  | 250 |
| prior only | 9.86 | +6.16 ± 0.93 | 9.86 | 0.000 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250, sol62-high 250/250, bookfinder 200/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.71 | — | 1.56 | 0.152 | 6% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 1.74 | +0.03 ± 0.01 | 1.59 | 0.147 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.74 | +0.03 ± 0.02 | 1.53 | 0.214 | 100% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium | 1.80 | +0.09 ± 0.09 | 1.69 | 0.111 | 13% |  | 160 |
| menu: sol61-low + terra61-medium | 1.84 | +0.13 ± 0.09 | 1.73 | 0.103 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium | 1.84 | +0.13 ± 0.09 | 1.67 | 0.173 | 100% |  | 160 |
| BookFinder first, then sol61-low + sol62-high | 1.96 | +0.25 ± 0.08 | 1.73 | 0.227 | 100% | 7 | 160 |
| menu: bookfinder + sol61-low + sol62-high | 2.04 | +0.33 ± 0.15 | 1.86 | 0.185 | 14% | 14 | 160 |
| menu: sol61-low + sol62-high | 2.15 | +0.44 ± 0.16 | 1.97 | 0.179 | 0% | 15 | 160 |
| menu: terra61-medium + sol62-high | 2.18 | +0.47 ± 0.16 | 2.02 | 0.164 | 0% | 13 | 160 |
| BookFinder first, then terra61-medium + sol62-high | 2.21 | +0.50 ± 0.15 | 1.99 | 0.217 | 100% | 9 | 160 |
| menu: bookfinder + terra61-medium + sol62-high | 2.21 | +0.50 ± 0.15 | 2.04 | 0.178 | 21% | 13 | 160 |
| menu: terra61-medium | 2.38 | +0.67 ± 0.20 | 2.33 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 2.38 | +0.67 ± 0.20 | 2.33 | 0.047 | 0% |  | 160 |
| BookFinder first, then terra61-medium | 2.43 | +0.72 ± 0.18 | 2.31 | 0.117 | 100% |  | 160 |
| menu: bookfinder + terra61-medium | 2.43 | +0.72 ± 0.18 | 2.36 | 0.070 | 35% |  | 160 |
| BookFinder first, then sol61-low | 2.69 | +0.98 ± 0.43 | 2.56 | 0.132 | 100% |  | 160 |
| menu: bookfinder + sol61-low | 2.71 | +1.00 ± 0.43 | 2.63 | 0.078 | 27% |  | 160 |
| menu: sol61-low | 2.74 | +1.03 ± 0.44 | 2.67 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 2.74 | +1.03 ± 0.44 | 2.67 | 0.061 | 0% |  | 160 |
| BookFinder first, then sol62-high | 3.31 | +1.60 ± 0.50 | 2.98 | 0.327 | 100% | 53 | 160 |
| menu: bookfinder + sol62-high | 3.96 | +2.25 ± 0.50 | 3.69 | 0.271 | 21% | 53 | 160 |
| menu: sol62-high | 4.12 | +2.41 ± 0.56 | 3.86 | 0.257 | 0% | 53 | 160 |
| menu: bookfinder | 6.42 | +4.71 ± 0.90 | 6.35 | 0.070 | 100% |  | 160 |

## Selection

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium** (API 11.7¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium** | +0.17 ± 0.07 | +0.37 ± 0.38 | +0.36 ± 0.22 | +0.09 ± 0.09 | 2.6 | 11.7 | no |
| menu: sol61-low + terra61-medium | +0.19 ± 0.07 | +0.38 ± 0.38 | +0.37 ± 0.23 | +0.13 ± 0.09 | 2.8 | 10.4 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.21 ± 0.07 | +0.49 ± 0.38 | +0.68 ± 0.24 | +0.13 ± 0.09 | 3.1 | 17.4 | no |
| menu: terra61-medium + sol62-high | +0.43 ± 0.14 | +0.44 ± 0.36 | +0.26 ± 0.21 | +0.47 ± 0.16 | 3.1 | 16.5 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.34 ± 0.17 | +0.58 ± 0.34 | +0.28 ± 0.23 | +0.50 ± 0.15 | 3.3 | 21.0 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.42 ± 0.14 | +0.43 ± 0.35 | +0.29 ± 0.21 | +0.50 ± 0.15 | 3.4 | 17.0 | no |
| BookFinder first, then sol61-low | +1.12 ± 0.32 | +0.16 ± 0.17 | +0.23 ± 0.27 | +0.98 ± 0.43 | 3.5 | 13.4 | no |
| menu: bookfinder + sol61-low | +1.14 ± 0.33 | +0.02 ± 0.14 | +0.24 ± 0.27 | +1.00 ± 0.43 | 3.5 | 10.0 | no |
| menu: sol61-low | +1.17 ± 0.33 | +0.05 ± 0.19 | +0.22 ± 0.27 | +1.03 ± 0.44 | 3.6 | 6.2 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.46 ± 0.12 | best | +0.14 ± 0.13 | +0.33 ± 0.15 | 3.9 | 21.4 | no |
| BookFinder first, then sol61-low + sol62-high | +0.46 ± 0.12 | +0.08 ± 0.12 | +0.19 ± 0.14 | +0.25 ± 0.08 | 3.9 | 24.8 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.02 | +0.25 ± 0.34 | +1.29 ± 0.31 | +0.03 ± 0.01 | 4.2 | 14.9 | no |
| menu: sol61-low + sol62-high | +0.50 ± 0.12 | +0.00 ± 0.01 | +0.13 ± 0.16 | +0.44 ± 0.16 | 4.2 | 20.4 | no |
| menu: terra61-medium | +0.83 ± 0.20 | +0.56 ± 0.45 | best | +0.67 ± 0.20 | 4.2 | 4.8 | no |
| menu: bookfinder + terra61-medium | +0.85 ± 0.19 | +0.55 ± 0.43 | +0.11 ± 0.07 | +0.72 ± 0.18 | 4.4 | 7.6 | no |
| BookFinder first, then terra61-medium | +0.87 ± 0.19 | +0.70 ± 0.42 | +0.15 ± 0.07 | +0.72 ± 0.18 | 4.5 | 12.0 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | best | +0.25 ± 0.34 | +1.48 ± 0.32 | best | 4.7 | 16.3 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.03 ± 0.02 | +0.37 ± 0.34 | +1.87 ± 0.33 | +0.03 ± 0.02 | 5.7 | 22.1 | no |
| menu: bookfinder | +6.25 ± 1.03 | +3.32 ± 1.46 | +4.64 ± 0.91 | +4.71 ± 0.90 | 6.0 | 7.2 | no |
| BookFinder first, then sol62-high | +1.39 ± 0.23 | +0.44 ± 0.26 | +0.33 ± 0.26 | +1.60 ± 0.50 | 6.1 | 32.8 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 16.3¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | best | +0.25 ± 0.34 | best | 0.7 | 16.3 | yes |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.02 | +0.25 ± 0.34 | +0.03 ± 0.01 | 1.9 | 14.9 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.03 ± 0.02 | +0.37 ± 0.34 | +0.03 ± 0.02 | 2.1 | 22.1 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.17 ± 0.07 | +0.37 ± 0.38 | +0.09 ± 0.09 | 2.6 | 11.7 | no |
| menu: sol61-low + terra61-medium | +0.19 ± 0.07 | +0.38 ± 0.38 | +0.13 ± 0.09 | 2.8 | 10.4 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.21 ± 0.07 | +0.49 ± 0.38 | +0.13 ± 0.09 | 3.1 | 17.4 | no |
| menu: terra61-medium + sol62-high | +0.43 ± 0.14 | +0.44 ± 0.36 | +0.47 ± 0.16 | 3.1 | 16.5 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.34 ± 0.17 | +0.58 ± 0.34 | +0.50 ± 0.15 | 3.3 | 21.0 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.42 ± 0.14 | +0.43 ± 0.35 | +0.50 ± 0.15 | 3.4 | 17.0 | no |
| BookFinder first, then sol61-low | +1.12 ± 0.32 | +0.16 ± 0.17 | +0.98 ± 0.43 | 3.5 | 13.4 | no |
| menu: bookfinder + sol61-low | +1.14 ± 0.33 | +0.02 ± 0.14 | +1.00 ± 0.43 | 3.5 | 10.0 | no |
| menu: sol61-low | +1.17 ± 0.33 | +0.05 ± 0.19 | +1.03 ± 0.44 | 3.6 | 6.2 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.46 ± 0.12 | best | +0.33 ± 0.15 | 3.9 | 21.4 | no |
| BookFinder first, then sol61-low + sol62-high | +0.46 ± 0.12 | +0.08 ± 0.12 | +0.25 ± 0.08 | 3.9 | 24.8 | no |
| menu: sol61-low + sol62-high | +0.50 ± 0.12 | +0.00 ± 0.01 | +0.44 ± 0.16 | 4.2 | 20.4 | no |
| menu: terra61-medium | +0.83 ± 0.20 | +0.56 ± 0.45 | +0.67 ± 0.20 | 4.2 | 4.8 | no |
| menu: bookfinder + terra61-medium | +0.85 ± 0.19 | +0.55 ± 0.43 | +0.72 ± 0.18 | 4.4 | 7.6 | no |
| BookFinder first, then terra61-medium | +0.87 ± 0.19 | +0.70 ± 0.42 | +0.72 ± 0.18 | 4.5 | 12.0 | no |
| menu: bookfinder | +6.25 ± 1.03 | +3.32 ± 1.46 | +4.71 ± 0.90 | 6.0 | 7.2 | no |
| BookFinder first, then sol62-high | +1.39 ± 0.23 | +0.44 ± 0.26 | +1.60 ± 0.50 | 6.1 | 32.8 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $5.16 | terra61-medium | $2.00 | 0.01 | 0.043 |
| b02 | ISBN | $6.07 | $7.42 | terra61-medium → sol61-low | $4.00 | 0.79 | 0.100 |
| b03 | modern | $8.49 | $7.90 | terra61-medium | $3.00 | 0.43 | 0.039 |
| b04 | ISBN | $17 | $27 | terra61-medium → sol61-low → sol62-high | $14 | 3.12 | 0.293 |
| b05 | modern | $11 | $7.80 | terra61-medium → sol61-low | $3.00 | 0.35 | 0.090 |
| b06 | ISBN | $23 | $28 | sol61-low → terra61-medium → sol62-high | $13 | 4.10 | 0.351 |
| b07 | modern | $25 | $23 | terra61-medium → sol61-low | $11 | 0.71 | 0.100 |
| b08 | pre-1950 | $60 | $66 | terra61-medium → sol61-low → sol62-high | $63 | 5.98 | 0.569 |
| b09 | pre-1950 | $190 | $151 | terra61-medium → sol62-high → sol61-low → bookfinder | $140 | 13.56 | 0.500 |
| b10 | pre-1950 | $600 | $215 | terra61-medium → sol61-low → bookfinder → sol62-high | $220 | 19.86 | 0.502 |
| b11 | ISBN | $13 | $15 | terra61-medium → sol61-low | $8.00 | 1.10 | 0.131 |
| b12 | ISBN | $25 | $26 | terra61-medium → sol61-low → sol62-high | $31 | 18.78 | 0.489 |
| b13 | modern | $25 | $17 | sol61-low → terra61-medium | $8.00 | 0.50 | 0.137 |
| b14 | ISBN | $30 | $18 | terra61-medium → sol61-low | $8.00 | 0.47 | 0.099 |
| b15 | ISBN | $50 | $13 | terra61-medium → sol61-low | $6.00 | 0.28 | 0.100 |
| b16 | modern | $70 | $52 | terra61-medium → sol61-low → sol62-high | $51 | 3.30 | 0.413 |
| b17 | modern | $82 | $43 | terra61-medium → sol61-low → sol62-high → bookfinder | $38 | 4.43 | 0.399 |
| b18 | ISBN | $100 | $133 | terra61-medium → sol62-high → sol61-low → bookfinder | $135 | 7.75 | 0.365 |
| b19 | modern | $119 | $41 | terra61-medium → sol61-low → sol62-high → bookfinder | $39 | 3.12 | 0.455 |
| b20 | modern | $447 | $125 | terra61-medium → sol61-low → bookfinder → sol62-high | $106 | 18.75 | 0.410 |
| b21 | pre-1950 | $9.38 | $12 | terra61-medium → sol61-low | $5.00 | 0.67 | 0.119 |
| b22 | pre-1950 | $20 | $20 | terra61-medium → sol61-low | $9.00 | 0.67 | 0.137 |
| b23 | pre-1950 | $23 | $18 | terra61-medium → sol61-low | $9.00 | 0.70 | 0.091 |
| b24 | pre-1950 | $25 | $15 | terra61-medium → sol61-low | $7.00 | 0.48 | 0.137 |
| b25 | pre-1950 | $35 | $29 | terra61-medium → sol61-low → sol62-high → bookfinder (none) | $14 | 7.82 | 0.671 |
| b26 | pre-1950 | $80 | $64 | terra61-medium → sol61-low → sol62-high | $69 | 4.35 | 0.403 |
| b27 | pre-1950 | $100 | $38 | terra61-medium → sol61-low → sol62-high | $38 | 2.61 | 0.454 |
| b28 | pre-1950 | $112 | $58 | terra61-medium → sol61-low → sol62-high | $62 | 4.44 | 0.452 |
| b29 | pre-1950 | $300 | $44 | terra61-medium → sol61-low → sol62-high | $41 | 3.71 | 0.537 |
| b30 | pre-1950 | $530 | $1,046 | terra61-medium → sol61-low → bookfinder → sol62-high | $1,020 | 82.03 | 0.821 |
| b31 | ISBN | $4.89 | $4.90 | terra61-medium | $2.00 | 0.01 | 0.040 |
| b32 | ISBN | $2.51 | $5.92 | terra61-medium | $2.00 | 0.39 | 0.040 |
| b33 | modern | $8.78 | $12 | terra61-medium → sol61-low | $6.00 | 0.58 | 0.099 |
| b34 | ISBN | $8.42 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.18 | 0.100 |
| b35 | modern | $7.00 | $8.31 | terra61-medium → sol61-low → bookfinder | $3.00 | 0.78 | 0.151 |
| b36 | ISBN | $7.97 | $6.23 | terra61-medium → sol61-low | $2.00 | 0.58 | 0.118 |
| b37 | ISBN | $11 | $21 | terra61-medium → sol61-low | $10 | 0.61 | 0.099 |
| b38 | modern | $10 | $6.71 | terra61-medium → sol61-low → bookfinder (none) | $4.00 | 1.12 | 0.229 |
| b39 | modern | $11 | $23 | terra61-medium → sol61-low | $12 | 1.32 | 0.101 |
| b40 | modern | $12 | $16 | sol61-low → terra61-medium | $9.00 | 1.11 | 0.134 |
| b41 | ISBN | $15 | $15 | terra61-medium → sol61-low | $6.00 | 0.82 | 0.128 |
| b42 | modern | $15 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.101 |
| b43 | modern | $40 | $27 | terra61-medium → sol61-low | $12 | 2.30 | 0.100 |
| b44 | modern | $36 | $37 | terra61-medium → sol61-low → sol62-high → bookfinder | $33 | 4.24 | 0.417 |
| b45 | ISBN | $25 | $17 | terra61-medium → sol61-low | $8.00 | 0.52 | 0.114 |
| b46 | modern | $24 | $24 | terra61-medium → sol61-low → bookfinder | $12 | 1.22 | 0.158 |
| b47 | ISBN | $45 | $35 | terra61-medium → sol61-low → sol62-high | $34 | 3.12 | 0.316 |
| b48 | modern | $52 | $11 | terra61-medium → sol61-low | $5.00 | 0.39 | 0.087 |
| b49 | modern | $52 | $29 | sol61-low → terra61-medium → sol62-high | $13 | 6.15 | 0.398 |
| b50 | modern | $95 | $70 | terra61-medium → bookfinder → sol61-low → sol62-high | $73 | 6.86 | 0.514 |
| b51 | modern | $89 | $38 | terra61-medium → sol61-low → sol62-high → bookfinder | $38 | 3.00 | 0.432 |
| b52 | modern | $85 | $50 | terra61-medium → sol61-low → sol62-high → bookfinder | $47 | 4.41 | 0.441 |
| b53 | ISBN | $51 | $45 | sol61-low → terra61-medium → sol62-high | $45 | 2.94 | 0.291 |
| b54 | modern | $60 | $26 | terra61-medium → sol61-low | $12 | 1.86 | 0.117 |
| b55 | modern | $89 | $116 | terra61-medium → sol61-low → bookfinder → sol62-high | $109 | 10.81 | 0.436 |
| b56 | modern | $96 | $38 | terra61-medium → sol61-low → sol62-high → bookfinder | $34 | 4.19 | 0.610 |
| b57 | modern | $50 | $35 | terra61-medium → sol62-high → sol61-low | $43 | 4.15 | 0.472 |
| b58 | modern | $59 | $60 | terra61-medium → sol61-low → bookfinder → sol62-high | $48 | 14.95 | 0.640 |
| b59 | modern | $150 | $83 | terra61-medium → sol62-high → bookfinder (none) → sol61-low | $84 | 7.11 | 0.530 |
| b60 | ISBN | $150 | $124 | terra61-medium → bookfinder → sol62-high → sol61-low | $118 | 8.73 | 0.507 |
| b61 | modern | $110 | $24 | terra61-medium → sol61-low | $9.00 | 2.72 | 0.130 |
| b62 | ISBN | $168 | $157 | terra61-medium → sol62-high → bookfinder → sol61-low | $149 | 10.26 | 0.489 |
| b63 | modern | $110 | $43 | sol61-low → sol62-high → terra61-medium | $40 | 4.86 | 0.350 |
| b64 | modern | $168 | $122 | terra61-medium → sol61-low → bookfinder → sol62-high | $108 | 16.55 | 0.416 |
| b65 | modern | $250 | $55 | terra61-medium → sol61-low → sol62-high → bookfinder | $48 | 6.73 | 0.635 |
| b66 | pre-1950 | $18 | $15 | terra61-medium → sol61-low | $7.00 | 0.51 | 0.156 |
| b67 | pre-1950 | $12 | $15 | terra61-medium → sol61-low | $8.00 | 1.12 | 0.093 |
| b68 | pre-1950 | $40 | $25 | terra61-medium → sol61-low | $12 | 1.92 | 0.147 |
| b69 | pre-1950 | $20 | $9.66 | terra61-medium → sol61-low | $4.00 | 0.47 | 0.119 |
| b70 | pre-1950 | $50 | $41 | terra61-medium → sol61-low → sol62-high | $45 | 4.45 | 0.581 |
| b71 | pre-1950 | $90 | $60 | terra61-medium → sol62-high → sol61-low | $57 | 5.33 | 0.355 |
| b72 | pre-1950 | $50 | $49 | terra61-medium → sol62-high → sol61-low | $51 | 4.01 | 0.379 |
| b73 | pre-1950 | $55 | $66 | terra61-medium → sol61-low → sol62-high | $68 | 5.29 | 0.544 |
| b74 | pre-1950 | $50 | $48 | terra61-medium → sol61-low → sol62-high | $49 | 3.99 | 0.416 |
| b75 | pre-1950 | $82 | $20 | terra61-medium → sol61-low | $9.00 | 0.84 | 0.114 |
| b76 | pre-1950 | $50 | $44 | terra61-medium → sol62-high → sol61-low | $48 | 4.37 | 0.329 |
| b77 | pre-1950 | $70 | $153 | terra61-medium → sol61-low → bookfinder → sol62-high | $165 | 13.64 | 0.486 |
| b78 | pre-1950 | $100 | $67 | terra61-medium → sol61-low → sol62-high | $73 | 7.22 | 0.553 |
| b79 | pre-1950 | $126 | $85 | terra61-medium → sol61-low → sol62-high | $83 | 7.26 | 0.410 |
| b80 | pre-1950 | $180 | $138 | terra61-medium → sol61-low → bookfinder → sol62-high | $137 | 13.35 | 0.403 |
| b81 | pre-1950 | $200 | $210 | terra61-medium → sol61-low → sol62-high → bookfinder | $210 | 16.71 | 0.443 |
| b82 | pre-1950 | $160 | $135 | terra61-medium → sol61-low → bookfinder → sol62-high | $137 | 10.19 | 0.377 |
| b83 | pre-1950 | $190 | $176 | terra61-medium → sol61-low → bookfinder (none) → sol62-high | $178 | 14.25 | 0.623 |
| b84 | pre-1950 | $200 | $115 | terra61-medium → sol61-low → sol62-high | $112 | 9.58 | 0.396 |
| b85 | pre-1950 | $125 | $81 | terra61-medium → sol61-low → sol62-high | $80 | 6.20 | 0.338 |
| b86 | pre-1950 | $100 | $55 | terra61-medium → sol62-high → sol61-low | $54 | 4.65 | 0.474 |
| b87 | pre-1950 | $200 | $55 | terra61-medium → sol61-low → sol62-high | $53 | 4.73 | 0.418 |
| b88 | pre-1950 | $250 | $176 | terra61-medium → sol61-low → sol62-high | $180 | 14.36 | 0.588 |
| b89 | pre-1950 | $325 | $273 | terra61-medium → sol61-low → bookfinder → sol62-high | $269 | 21.99 | 0.460 |
| b90 | pre-1950 | $1,000 | $511 | terra61-medium → sol62-high → sol61-low → bookfinder (none) | $524 | 44.06 | 0.623 |
| b91 | ISBN | $3.88 | $4.55 | terra61-medium → sol61-low | $2.00 | 0.13 | 0.091 |
| b92 | ISBN | $6.12 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.24 | 0.105 |
| b93 | ISBN | $7.65 | $5.42 | terra61-medium | $2.00 | 0.15 | 0.050 |
| b94 | ISBN | $7.67 | $6.23 | terra61-medium → sol61-low | $3.00 | 0.32 | 0.116 |
| b95 | ISBN | $5.55 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.26 | 0.091 |
| b96 | ISBN | $6.69 | $9.54 | terra61-medium → sol61-low | $5.00 | 0.76 | 0.119 |
| b97 | ISBN | $5.48 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.35 | 0.100 |
| b98 | ISBN | $8.96 | $13 | terra61-medium → sol61-low | $6.00 | 0.54 | 0.090 |
| b99 | ISBN | $7.39 | $4.01 | terra61-medium | $1.00 | 0.51 | 0.039 |
| b100 | ISBN | $7.45 | $7.42 | sol61-low → terra61-medium | $3.00 | 0.29 | 0.124 |
| b101 | ISBN | $7.50 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.16 | 0.092 |
| b102 | ISBN | $5.87 | $13 | terra61-medium → sol61-low | $6.00 | 0.51 | 0.098 |
| b103 | ISBN | $5.96 | $13 | terra61-medium → sol61-low | $6.00 | 0.53 | 0.091 |
| b104 | ISBN | $6.13 | $7.90 | terra61-medium → sol61-low | $4.00 | 0.58 | 0.118 |
| b105 | ISBN | $5.12 | $7.71 | sol61-low → terra61-medium | $4.00 | 0.62 | 0.099 |
| b106 | ISBN | $7.63 | $9.78 | terra61-medium → sol61-low → bookfinder | $4.00 | 0.44 | 0.147 |
| b107 | ISBN | $11 | $17 | terra61-medium → sol61-low → bookfinder | $8.00 | 0.71 | 0.147 |
| b108 | ISBN | $10 | $10 | terra61-medium → sol61-low | $5.00 | 0.45 | 0.091 |
| b109 | ISBN | $20 | $20 | terra61-medium → sol61-low | $9.00 | 0.70 | 0.090 |
| b110 | ISBN | $18 | $18 | terra61-medium → sol61-low | $8.00 | 0.70 | 0.092 |
| b111 | ISBN | $13 | $22 | terra61-medium → sol61-low | $10 | 0.71 | 0.118 |
| b112 | ISBN | $11 | $8.10 | terra61-medium → sol61-low | $3.00 | 0.47 | 0.090 |
| b113 | ISBN | $10 | $18 | terra61-medium → sol61-low | $9.00 | 0.91 | 0.100 |
| b114 | ISBN | $13 | $22 | sol61-low → terra61-medium | $12 | 1.48 | 0.091 |
| b115 | ISBN | $11 | $13 | terra61-medium → sol61-low | $6.00 | 0.50 | 0.146 |
| b116 | ISBN | $10 | $8.63 | sol61-low → terra61-medium | $4.00 | 0.29 | 0.090 |
| b117 | ISBN | $13 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.22 | 0.099 |
| b118 | ISBN | $11 | $15 | terra61-medium → sol61-low | $7.00 | 0.65 | 0.099 |
| b119 | ISBN | $15 | $16 | terra61-medium → sol61-low | $8.00 | 0.84 | 0.145 |
| b120 | ISBN | $12 | $11 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.099 |
| b121 | ISBN | $11 | $12 | terra61-medium → sol61-low | $6.00 | 0.63 | 0.110 |
| b122 | ISBN | $42 | $62 | terra61-medium → sol62-high → sol61-low → bookfinder | $61 | 4.05 | 0.489 |
| b123 | ISBN | $28 | $31 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 8.74 | 0.398 |
| b124 | ISBN | $28 | $41 | terra61-medium → sol61-low → sol62-high | $41 | 2.80 | 0.280 |
| b125 | ISBN | $23 | $24 | terra61-medium → sol61-low | $11 | 0.77 | 0.093 |
| b126 | ISBN | $30 | $20 | terra61-medium → sol61-low | $9.00 | 0.67 | 0.099 |
| b127 | ISBN | $31 | $37 | terra61-medium → sol61-low → sol62-high → bookfinder | $37 | 2.69 | 0.472 |
| b128 | ISBN | $33 | $30 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 7.95 | 0.432 |
| b129 | ISBN | $25 | $24 | terra61-medium → sol61-low | $11 | 0.87 | 0.098 |
| b130 | ISBN | $20 | $5.99 | terra61-medium → sol61-low | $2.00 | 0.51 | 0.099 |
| b131 | ISBN | $27 | $30 | terra61-medium → sol61-low → sol62-high → bookfinder | $14 | 7.93 | 0.347 |
| b132 | ISBN | $46 | $12 | terra61-medium → sol61-low → bookfinder | $5.00 | 0.42 | 0.203 |
| b133 | ISBN | $23 | $21 | terra61-medium → sol61-low | $9.00 | 0.88 | 0.108 |
| b134 | ISBN | $23 | $17 | terra61-medium → sol61-low | $7.00 | 0.94 | 0.104 |
| b135 | ISBN | $30 | $8.63 | sol61-low → terra61-medium | $3.00 | 0.83 | 0.111 |
| b136 | ISBN | $25 | $27 | terra61-medium → sol61-low | $13 | 2.07 | 0.099 |
| b137 | ISBN | $30 | $26 | terra61-medium → sol61-low | $12 | 1.20 | 0.118 |
| b138 | ISBN | $85 | $159 | terra61-medium → bookfinder (none) → sol61-low → sol62-high | $159 | 11.14 | 0.571 |
| b139 | ISBN | $85 | $78 | terra61-medium → sol62-high → bookfinder → sol61-low | $78 | 5.53 | 0.440 |
| b140 | ISBN | $71 | $49 | terra61-medium → sol61-low → sol62-high → bookfinder | $48 | 3.31 | 0.374 |
| b141 | ISBN | $50 | $44 | terra61-medium → sol61-low → sol62-high → bookfinder | $43 | 3.07 | 0.536 |
| b142 | ISBN | $56 | $23 | terra61-medium → sol61-low | $12 | 1.20 | 0.100 |
| b143 | modern | $3.78 | $6.80 | terra61-medium | $3.00 | 0.28 | 0.041 |
| b144 | modern | $3.98 | $5.63 | terra61-medium → sol61-low → bookfinder | $2.00 | 0.29 | 0.232 |
| b145 | modern | $4.08 | $5.70 | sol61-low → terra61-medium | $2.00 | 0.32 | 0.134 |
| b146 | modern | $9.62 | $10 | terra61-medium → sol61-low | $5.00 | 0.60 | 0.099 |
| b147 | modern | $7.36 | $7.15 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.091 |
| b148 | modern | $7.24 | $8.52 | terra61-medium → sol61-low | $4.00 | 0.44 | 0.099 |
| b149 | modern | $9.12 | $16 | sol61-low → terra61-medium | $8.00 | 0.72 | 0.119 |
| b150 | modern | $9.98 | $16 | terra61-medium → sol61-low | $8.00 | 0.97 | 0.098 |
| b151 | modern | $6.55 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.091 |
| b152 | modern | $8.00 | $3.41 | terra61-medium | $1.00 | 0.09 | 0.039 |
| b153 | modern | $8.25 | $14 | terra61-medium → sol61-low | $7.00 | 0.98 | 0.099 |
| b154 | modern | $6.74 | $6.07 | terra61-medium → sol61-low | $3.00 | 0.53 | 0.100 |
| b155 | modern | $14 | $8.21 | terra61-medium → sol61-low | $3.00 | 0.63 | 0.145 |
| b156 | modern | $14 | $21 | terra61-medium → sol61-low → bookfinder | $10 | 0.98 | 0.120 |
| b157 | modern | $14 | $8.63 | terra61-medium → sol61-low | $4.00 | 0.42 | 0.144 |
| b158 | modern | $18 | $38 | terra61-medium → sol61-low → sol62-high → bookfinder | $38 | 4.85 | 0.359 |
| b159 | modern | $13 | $14 | terra61-medium → sol61-low | $7.00 | 0.81 | 0.111 |
| b160 | modern | $14 | $11 | terra61-medium → sol61-low | $5.00 | 0.57 | 0.118 |
| b161 | modern | $14 | $13 | sol61-low → terra61-medium | $6.00 | 0.54 | 0.101 |
| b162 | modern | $12 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.35 | 0.114 |
| b163 | modern | $13 | $24 | terra61-medium → sol61-low | $12 | 1.71 | 0.091 |
| b164 | modern | $15 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.46 | 0.101 |
| b165 | modern | $15 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.34 | 0.119 |
| b166 | modern | $20 | $26 | terra61-medium → sol61-low | $7.00 | 26.87 | 0.115 |
| b167 | modern | $13 | $13 | terra61-medium → sol61-low | $6.00 | 0.68 | 0.099 |
| b168 | modern | $11 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.49 | 0.153 |
| b169 | modern | $20 | $26 | terra61-medium → sol61-low → sol62-high → bookfinder | $13 | 2.71 | 0.486 |
| b170 | modern | $12 | $14 | terra61-medium → sol61-low | $7.00 | 0.80 | 0.089 |
| b171 | modern | $17 | $22 | terra61-medium → sol61-low | $11 | 1.12 | 0.100 |
| b172 | modern | $16 | $21 | terra61-medium → sol61-low | $11 | 1.26 | 0.105 |
| b173 | modern | $14 | $11 | terra61-medium | $4.00 | 0.70 | 0.058 |
| b174 | modern | $12 | $10 | terra61-medium → sol61-low | $5.00 | 0.60 | 0.087 |
| b175 | modern | $12 | $11 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.118 |
| b176 | modern | $12 | $33 | terra61-medium → sol61-low → sol62-high → bookfinder | $34 | 8.08 | 0.467 |
| b177 | modern | $26 | $25 | terra61-medium → sol61-low → sol62-high | $12 | 1.90 | 0.332 |
| b178 | modern | $20 | $37 | sol61-low → terra61-medium → sol62-high | $37 | 3.64 | 0.300 |
| b179 | modern | $25 | $22 | terra61-medium → sol61-low → bookfinder | $11 | 1.16 | 0.133 |
| b180 | modern | $22 | $21 | terra61-medium → sol61-low → bookfinder (none) | $11 | 1.38 | 0.150 |
| b181 | modern | $29 | $19 | terra61-medium → sol61-low | $9.00 | 0.90 | 0.137 |
| b182 | modern | $47 | $46 | terra61-medium → sol61-low → sol62-high → bookfinder | $46 | 4.37 | 0.459 |
| b183 | modern | $23 | $17 | terra61-medium → sol61-low | $8.00 | 0.79 | 0.091 |
| b184 | modern | $22 | $14 | terra61-medium → sol61-low → bookfinder | $6.00 | 0.66 | 0.217 |
| b185 | modern | $23 | $9.91 | terra61-medium → sol61-low | $5.00 | 0.57 | 0.091 |
| b186 | modern | $32 | $9.78 | terra61-medium → sol61-low | $4.00 | 0.33 | 0.165 |
| b187 | modern | $45 | $36 | terra61-medium → sol61-low → sol62-high | $34 | 4.75 | 0.399 |
| b188 | modern | $24 | $27 | terra61-medium → sol62-high → sol61-low | $14 | 5.44 | 0.399 |
| b189 | modern | $38 | $41 | terra61-medium → sol61-low → sol62-high → bookfinder (none) | $41 | 4.31 | 0.375 |
| b190 | modern | $35 | $49 | sol61-low → terra61-medium → sol62-high | $69 | 6.21 | 0.384 |
| b191 | modern | $35 | $26 | terra61-medium → sol61-low → sol62-high → bookfinder | $12 | 2.36 | 0.367 |
| b192 | modern | $30 | $16 | terra61-medium → sol61-low → bookfinder | $9.00 | 1.29 | 0.142 |
| b193 | modern | $30 | $31 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 9.83 | 0.363 |
| b194 | modern | $22 | $15 | terra61-medium → sol61-low | $7.00 | 0.69 | 0.101 |
| b195 | modern | $28 | $19 | terra61-medium → sol61-low → bookfinder | $9.00 | 0.91 | 0.170 |
| b196 | modern | $39 | $11 | terra61-medium → sol61-low | $4.00 | 1.12 | 0.162 |
| b197 | modern | $24 | $22 | terra61-medium → sol61-low → bookfinder | $10 | 1.02 | 0.207 |
| b198 | modern | $35 | $22 | terra61-medium → sol61-low → bookfinder | $10 | 1.22 | 0.162 |
| b199 | modern | $27 | $13 | terra61-medium → sol61-low | $6.00 | 0.62 | 0.102 |
| b200 | modern | $58 | $57 | terra61-medium → sol61-low → bookfinder → sol62-high | $57 | 5.67 | 0.459 |
| b201 | modern | $72 | $52 | terra61-medium → sol62-high → bookfinder → sol61-low | $51 | 5.26 | 0.405 |
| b202 | modern | $66 | $73 | terra61-medium → sol61-low → sol62-high → bookfinder | $71 | 6.85 | 0.418 |
| b203 | modern | $74 | $16 | sol61-low → terra61-medium | $7.00 | 0.74 | 0.088 |
| b204 | modern | $95 | $44 | terra61-medium → sol62-high → sol61-low → bookfinder | $43 | 4.96 | 0.362 |
| b205 | modern | $56 | $33 | terra61-medium → sol61-low → sol62-high | $31 | 7.43 | 0.288 |
| b206 | modern | $60 | $42 | terra61-medium → sol61-low → sol62-high → bookfinder | $41 | 3.90 | 0.389 |
| b207 | modern | $50 | $20 | terra61-medium → sol61-low → bookfinder (none) | $9.00 | 0.99 | 0.144 |
| b208 | modern | $106 | $63 | terra61-medium → sol61-low → sol62-high | $65 | 5.08 | 0.360 |
| b209 | modern | $240 | $235 | terra61-medium → bookfinder → sol61-low → sol62-high | $235 | 22.44 | 0.557 |
| b210 | pre-1950 | $15 | $23 | terra61-medium → sol61-low → sol62-high | $12 | 1.20 | 0.395 |
| b211 | pre-1950 | $18 | $23 | terra61-medium → sol61-low | $11 | 0.94 | 0.100 |
| b212 | pre-1950 | $13 | $20 | terra61-medium → sol61-low | $10 | 0.83 | 0.136 |
| b213 | pre-1950 | $11 | $12 | terra61-medium → sol61-low | $6.00 | 0.61 | 0.118 |
| b214 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.82 | 0.090 |
| b215 | pre-1950 | $32 | $41 | terra61-medium → sol61-low → sol62-high | $44 | 3.42 | 0.429 |
| b216 | pre-1950 | $28 | $13 | terra61-medium → sol61-low | $6.00 | 0.50 | 0.101 |
| b217 | pre-1950 | $30 | $16 | terra61-medium → sol61-low | $8.00 | 0.70 | 0.100 |
| b218 | pre-1950 | $40 | $26 | terra61-medium → sol61-low | $12 | 2.27 | 0.102 |
| b219 | pre-1950 | $25 | $11 | terra61-medium → sol61-low | $5.00 | 0.45 | 0.145 |
| b220 | pre-1950 | $25 | $19 | terra61-medium → sol61-low | $11 | 1.36 | 0.146 |
| b221 | pre-1950 | $40 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 6.54 | 0.362 |
| b222 | pre-1950 | $42 | $28 | terra61-medium → sol61-low → sol62-high | $14 | 7.82 | 0.398 |
| b223 | pre-1950 | $35 | $18 | terra61-medium → sol61-low | $9.00 | 0.85 | 0.118 |
| b224 | pre-1950 | $28 | $11 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.100 |
| b225 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $8.00 | 0.87 | 0.147 |
| b226 | pre-1950 | $30 | $31 | terra61-medium → sol61-low → sol62-high | $32 | 7.01 | 0.522 |
| b227 | pre-1950 | $45 | $39 | terra61-medium → sol61-low → sol62-high | $41 | 3.54 | 0.359 |
| b228 | pre-1950 | $35 | $18 | terra61-medium → sol61-low | $8.00 | 0.92 | 0.176 |
| b229 | pre-1950 | $35 | $12 | terra61-medium → sol61-low | $5.00 | 0.89 | 0.136 |
| b230 | pre-1950 | $25 | $24 | terra61-medium → sol61-low | $12 | 1.91 | 0.111 |
| b231 | pre-1950 | $40 | $37 | terra61-medium → sol62-high → sol61-low | $38 | 3.22 | 0.415 |
| b232 | pre-1950 | $45 | $32 | terra61-medium → sol61-low → sol62-high | $31 | 7.21 | 0.373 |
| b233 | pre-1950 | $45 | $43 | terra61-medium → sol61-low → sol62-high | $44 | 3.69 | 0.353 |
| b234 | pre-1950 | $40 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 2.77 | 0.294 |
| b235 | pre-1950 | $20 | $21 | terra61-medium → sol61-low | $11 | 1.31 | 0.138 |
| b236 | pre-1950 | $25 | $30 | terra61-medium → sol61-low → sol62-high → bookfinder (none) | $14 | 8.07 | 0.545 |
| b237 | pre-1950 | $25 | $24 | terra61-medium → sol61-low | $11 | 1.33 | 0.108 |
| b238 | pre-1950 | $30 | $33 | terra61-medium → sol61-low → sol62-high | $34 | 4.93 | 0.397 |
| b239 | pre-1950 | $25 | $29 | terra61-medium → sol61-low → sol62-high | $31 | 11.84 | 0.552 |
| b240 | pre-1950 | $25 | $23 | terra61-medium → sol61-low | $11 | 1.05 | 0.156 |
| b241 | pre-1950 | $62 | $48 | terra61-medium → sol62-high → sol61-low | $49 | 4.11 | 0.398 |
| b242 | pre-1950 | $50 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 3.06 | 0.461 |
| b243 | pre-1950 | $50 | $33 | terra61-medium → sol61-low → sol62-high | $34 | 4.19 | 0.321 |
| b244 | pre-1950 | $50 | $104 | terra61-medium → sol61-low → sol62-high → bookfinder | $115 | 9.47 | 0.864 |
| b245 | pre-1950 | $60 | $26 | terra61-medium → sol61-low | $11 | 4.38 | 0.120 |
| b246 | pre-1950 | $75 | $31 | terra61-medium → sol61-low → sol62-high | $31 | 6.17 | 0.580 |
| b247 | pre-1950 | $65 | $60 | terra61-medium → sol61-low → sol62-high | $60 | 4.81 | 0.328 |
| b248 | pre-1950 | $50 | $38 | terra61-medium → sol61-low → sol62-high | $39 | 3.45 | 0.428 |
| b249 | pre-1950 | $55 | $43 | terra61-medium → sol61-low → sol62-high | $43 | 3.61 | 0.316 |
| b250 | pre-1950 | $50 | $37 | terra61-medium → sol61-low → sol62-high | $38 | 3.50 | 0.353 |
