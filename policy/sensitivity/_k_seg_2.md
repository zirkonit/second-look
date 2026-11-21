# Cascade policy from 250 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.35²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.68, listings below value spread 0.31, mismatch share 0.07). Within-family error correlation ρ = 0.46. Mean LLM bias ×1.31. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 2 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.27 | $3.91–$4.61 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $6.30 | $5.77–$6.80 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.38 | $5.77–$6.97 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $23 | $21–$25 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.23 | $5.63–$6.80 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $24 | $22–$26 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $19 | $17–$20 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $45 | $40–$50 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $105 | $94–$116 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $146 | $132–$161 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $13 | $12–$14 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $23 | $21–$24 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $14 | $12–$15 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $15 | $14–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $11 | $10–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $41 | $38–$46 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $34 | $31–$38 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $113 | $104–$122 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $33 | $30–$37 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $102 | $94–$112 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $8.31 | $7.52–$9.30 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $13 | $12–$15 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $13 | $11–$14 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $11 | $9.66–$12 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $20 | $18–$22 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $44 | $39–$49 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $26 | $23–$28 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $40 | $36–$44 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $30 | $27–$33 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $708 | $633–$783 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $4.22 | $3.81–$4.61 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $5.16 | $4.66–$5.63 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $10 | $9.07–$11 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $6.38 | $5.77–$6.97 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.88 | $6.07–$7.71 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $5.35 | $4.90–$5.92 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $18 | $16–$20 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.29 | $4.72–$5.99 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $19 | $16–$21 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $12–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $13 | $11–$14 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.46 | $5.70–$7.33 |
| b43 | Modern Painting | modern | $40 | $22 | $22 | $19–$24 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $30 | $27–$34 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $15 | $13–$16 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $19 | $17–$22 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $29 | $26–$32 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.19 | $8.21–$10 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $23 | $21–$26 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $56 | $49–$64 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $30 | $27–$34 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $41 | $36–$46 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $38 | $34–$42 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $18–$23 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $95 | $85–$106 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $31 | $27–$35 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $27 | $24–$31 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $51 | $45–$57 |
| b59 | Night Walk | modern | $150 | — | $65 | $57–$74 |
| b60 | Moonlight | ISBN | $150 | $49 | $105 | $96–$116 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $19 | $17–$22 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $135 | $122–$147 |
| b63 | the Double Helix | modern | $110 | $9.91 | $35 | $31–$40 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $100 | $88–$113 |
| b65 | a President's Odyssey | modern | $250 | $11 | $45 | $40–$51 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $10 | $8.85–$11 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $10 | $8.96–$12 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $17 | $15–$20 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $6.63 | $5.85–$7.52 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $28 | $25–$31 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $40 | $36–$46 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $34 | $30–$38 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $44 | $39–$50 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $33 | $29–$37 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $14 | $12–$15 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $30 | $26–$34 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $108 | $95–$122 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $46 | $41–$52 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $57 | $51–$65 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $95 | $84–$108 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $144 | $127–$163 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $91 | $81–$105 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $121 | $106–$137 |
| b84 | Katooticut | pre-1950 | $200 | — | $78 | $69–$88 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $55 | $48–$61 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $38 | $33–$43 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $37 | $33–$41 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $121 | $106–$137 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $185 | $163–$210 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $346 | $305–$393 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $3.91 | $3.45–$4.49 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $6.46 | $5.63–$7.33 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $4.72 | $4.11–$5.35 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $5.42 | $4.78–$6.23 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $5.77 | $5.09–$6.55 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $8.10 | $7.06–$9.30 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $7.33 | $6.46–$8.41 |
| b98 | Over China | ISBN | $8.96 | $11 | $11 | $9.54–$12 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $3.49 | $3.04–$3.96 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $6.30 | $5.49–$7.24 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $6.30 | $5.56–$7.15 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $11 | $9.78–$13 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $11 | $9.30–$12 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $6.80 | $5.99–$7.80 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $6.63 | $5.77–$7.52 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $8.41 | $7.42–$9.66 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $14 | $13–$16 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $9.07 | $7.90–$10 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $17 | $16–$19 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $15 | $13–$17 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $19 | $17–$21 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $7.06 | $6.15–$8.00 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $15 | $13–$17 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $19 | $17–$21 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $11 | $9.78–$13 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $7.52 | $6.55–$8.52 |
| b117 | The Louvre | ISBN | $13 | $40 | $7.90 | $7.15–$8.74 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $12 | $11–$14 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $14 | $12–$15 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $9.54 | $8.31–$11 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $10 | $9.07–$12 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $53 | $48–$58 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $27 | $24–$30 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $35 | $31–$38 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $20 | $18–$22 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $17 | $15–$19 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $31 | $28–$35 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $26 | $24–$29 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $21 | $19–$23 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $5.22 | $4.55–$5.92 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $26 | $23–$28 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $10 | $9.07–$11 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $18 | $16–$20 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $15 | $14–$17 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $7.33 | $6.63–$8.21 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $23 | $21–$25 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $22 | $20–$24 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $137 | $124–$153 |
| b139 | Giving | ISBN | $85 | $3.85 | $66 | $60–$73 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $43 | $38–$47 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $38 | $34–$42 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $19 | $17–$21 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $5.56 | $4.61–$6.63 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $4.61 | $3.86–$5.49 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $4.66 | $3.91–$5.63 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $8.31 | $7.06–$9.78 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $5.85 | $4.90–$6.97 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $6.88 | $5.77–$8.31 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $13 | $11–$16 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $13 | $11–$16 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $7.52 | $6.30–$8.96 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $2.82 | $2.34–$3.36 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $11 | $9.30–$13 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $4.97 | $4.17–$5.92 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $6.63 | $5.63–$7.80 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $17 | $14–$20 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $7.06 | $5.85–$8.41 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $29 | $25–$34 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $12 | $9.78–$14 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $9.30 | $7.71–$11 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $11 | $9.19–$13 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $5.99 | $4.97–$7.15 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $20 | $17–$23 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $7.52 | $6.23–$8.96 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $5.85 | $4.90–$6.97 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $21 | $18–$24 |
| b167 | Great Maps | modern | $13 | $10 | $10 | $8.85–$12 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $7.24 | $5.99–$8.74 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $21 | $18–$24 |
| b170 | the English Language | modern | $12 | $12 | $12 | $9.91–$14 |
| b171 | the Castle | modern | $17 | $17 | $18 | $15–$21 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $17 | $15–$20 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $8.74 | $7.33–$11 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $8.41 | $7.06–$10 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $9.19 | $7.71–$11 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $26 | $22–$31 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $20 | $17–$24 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $29 | $25–$34 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $18 | $15–$21 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $17 | $14–$20 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $16 | $14–$19 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $37 | $32–$44 |
| b183 | Degas | modern | $23 | $14 | $14 | $12–$16 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $11 | $9.42–$13 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $8.00 | $6.97–$9.19 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $7.90 | $6.80–$9.30 |
| b187 | Joe Zucker | modern | $45 | $57 | $29 | $25–$34 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $21 | $18–$24 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $33 | $28–$39 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $40 | $34–$47 |
| b191 | History of Cartography | modern | $35 | $24 | $21 | $18–$24 |
| b192 | Persian Painting | modern | $30 | $17 | $13 | $11–$16 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $25 | $21–$29 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $12 | $10–$14 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $15 | $13–$18 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $8.85 | $7.52–$10 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $18 | $15–$21 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $18 | $15–$21 |
| b199 | The French Café | modern | $27 | $27 | $11 | $9.07–$12 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $46 | $39–$54 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $41 | $35–$48 |
| b202 | Lost Girls | modern | $66 | $37 | $56 | $48–$65 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $13 | $11–$15 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $37 | $31–$44 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $27 | $23–$31 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $33 | $29–$38 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $16 | $13–$19 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $50 | $43–$59 |
| b209 | Francis Bacon | modern | $240 | $160 | $187 | $163–$215 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $16 | $14–$18 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $16 | $14–$18 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $14 | $12–$15 |
| b213 | Digte | pre-1950 | $11 | — | $8.41 | $7.24–$9.78 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $11 | $9.30–$12 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $28 | $24–$31 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $8.85 | $7.71–$10 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $11 | $9.78–$13 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $17 | $15–$20 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $7.80 | $6.80–$8.85 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $13 | $11–$15 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $19 | $17–$22 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $19 | $17–$22 |
| b223 | Historic Houses of Early America | pre-1950 | $35 | $12 | $12 | $11–$14 |
| b224 | Many Inventions | pre-1950 | $28 | $50 | $7.52 | $6.55–$8.52 |
| b225 | Shakespeare's Comedy of the Merchant of  | pre-1950 | $20 | — | $11 | $9.30–$13 |
| b226 | Charles Auchester: a memorial | pre-1950 | $30 | — | $21 | $19–$24 |
| b227 | Michelangelo Architetto | pre-1950 | $45 | $45 | $27 | $24–$31 |
| b228 | Old Goriot | pre-1950 | $35 | $41 | $12 | $11–$14 |
| b229 | the Ocean of Theosophy | pre-1950 | $35 | $58 | $8.41 | $7.33–$9.54 |
| b230 | Charles H. Taylor: builder of the Boston | pre-1950 | $25 | $29 | $17 | $14–$19 |
| b231 | Practical Paper-making: a manual for pap | pre-1950 | $40 | — | $25 | $22–$28 |
| b232 | Printing of To-day: An Illustrated Surve | pre-1950 | $45 | $35 | $22 | $19–$25 |
| b233 | Stanley Gibbons Monthly Journal, vol. XV | pre-1950 | $45 | — | $29 | $25–$33 |
| b234 | Journalism in California: by John P. You | pre-1950 | $40 | $18 | $18 | $16–$20 |
| b235 | the Works of Virgil | pre-1950 | $20 | — | $14 | $12–$16 |
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $20 | $18–$23 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $16 | $14–$18 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $22 | $20–$25 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $19 | $17–$22 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $16 | $14–$18 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $33 | $29–$38 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $18 | $16–$21 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $23 | $20–$26 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $68 | $60–$77 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $18 | $16–$20 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $21 | $19–$24 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $40 | $36–$46 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $26 | $23–$30 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $29 | $25–$33 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $25 | $22–$29 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×1.17 | 70/216 |
| Good+ without shipping (v2) | 216 | ×0.79 | 140/216 |
| Good+ without shipping (round 1) | 7 | ×0.78 | 4/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×1.11 | 85/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.16; tightest b60 ×0.47, b244 ×0.51, b142 ×0.53, b15 ×0.57.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 36 of 216.
- b30 My Travels in Europe and America, 1893: consensus $708 vs ceiling $28 (×25.35); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $66 vs ceiling $3.85 (×17.14); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $38 vs ceiling $4.17 (×8.99); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.16); P(the listing is a mismatch) = 1.00
- b193 the Life and Adventures of Nicholas Nickleby: consensus $25 vs ceiling $5.17 (×4.79); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $45 vs ceiling $11 (×3.90); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $35 vs ceiling $9.91 (×3.55); P(the listing is a mismatch) = 1.00
- b204 Leonardo da Vinci: consensus $38 vs ceiling $14 (×2.71); P(the listing is a mismatch) = 0.95
- b60 Moonlight: consensus $110 vs ceiling $49 (×2.25); P(the listing is a mismatch) = 0.12
- b244 History of Western Philosophy: and its connection : consensus $72 vs ceiling $35 (×2.07); P(the listing is a mismatch) = 0.06
- b142 Time Rhythm and Repose: consensus $20 vs ceiling $10 (×1.95); P(the listing is a mismatch) = 0.05
- b120 The Scots: A Photohistory: consensus $10 vs ceiling $5.44 (×1.87); P(the listing is a mismatch) = 0.03
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.81); P(the listing is a mismatch) = 0.03
- b239 the Outline of History: being a plain history of l: consensus $20 vs ceiling $11 (×1.79); P(the listing is a mismatch) = 0.03
- b158 The Annals of San Francisco: Together with the Con: consensus $33 vs ceiling $18 (×1.77); P(the listing is a mismatch) = 0.13
- b87 the Gospel of the Red Man: an indian bible: consensus $38 vs ceiling $22 (×1.75); P(the listing is a mismatch) = 0.03
- b194 Cézanne: The Late Work: consensus $13 vs ceiling $7.75 (×1.71); P(the listing is a mismatch) = 0.10
- b202 Lost Girls: consensus $63 vs ceiling $37 (×1.69); P(the listing is a mismatch) = 0.09
- b188 The Tarim Mummies: Ancient China and the Mystery o: consensus $23 vs ceiling $15 (×1.56); P(the listing is a mismatch) = 0.06
- b96 Medicine: An Illustrated History: consensus $8.52 vs ceiling $5.48 (×1.55); P(the listing is a mismatch) = 0.01
- b103 Above Mexico City: a new collection of original an: consensus $11 vs ceiling $7.24 (×1.53); P(the listing is a mismatch) = 0.01
- b107 the Vanguard Landscapes and Gardens of Martha Schw: consensus $15 vs ceiling $9.98 (×1.50); P(the listing is a mismatch) = 0.01
- b100 Monotype: mediums and methods for painterly printm: consensus $6.55 vs ceiling $4.50 (×1.45); P(the listing is a mismatch) = 0.01
- b136 The Life and Work of Winslow Homer: consensus $24 vs ceiling $16 (×1.45); P(the listing is a mismatch) = 0.01
- b78 the Celtic Temperament: and other essays: consensus $48 vs ceiling $33 (×1.43); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $39 vs ceiling $27 (×1.43); P(the listing is a mismatch) = 0.01
- b126 Hometowns: An American Pilgrimage: consensus $17 vs ceiling $12 (×1.41); P(the listing is a mismatch) = 0.01
- b114 "the World of Art" Movement in Early 20th-Century : consensus $19 vs ceiling $14 (×1.40); P(the listing is a mismatch) = 0.01
- b73 Helena's Household: tale of Rome in the first cent: consensus $46 vs ceiling $33 (×1.40); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $18 vs ceiling $13 (×1.38); P(the listing is a mismatch) = 0.01
- b110 Shamanic Regalia: In the Far North: consensus $15 vs ceiling $11 (×1.37); P(the listing is a mismatch) = 0.01
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $56 vs ceiling $41 (×1.37); P(the listing is a mismatch) = 0.01
- b119 The French Archive: of Design and Decoration: consensus $14 vs ceiling $10 (×1.33); P(the listing is a mismatch) = 0.01
- b105 Collecting Textiles: consensus $6.80 vs ceiling $5.11 (×1.33); P(the listing is a mismatch) = 0.01
- b122 The World of Donald Evans: consensus $53 vs ceiling $42 (×1.27); P(the listing is a mismatch) = 0.01
- b185 Enduring Creation: Art, Pain and Fortitude: consensus $8.41 vs ceiling $6.66 (×1.26); P(the listing is a mismatch) = 0.02

Learned share of mismatched ceilings: 0.07. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.49 | 0.34 | +0.21 | +1.7 | -0.03 | -0.6 | 2.2 |
| haiku55-low | ×1.49 | 0.50 | +0.23 | +1.2 | -0.12 | -1.5 | 1.9 |
| terra61-low | ×1.36 | 0.32 | +0.14 | +1.2 | +0.01 | +0.2 | 1.3 |
| sonnet55-low | ×1.11 | 0.76 | +0.00 | +0.0 | -0.45 | **-3.7** | 0.1 |
| haiku55-medium | ×1.47 | 0.40 | +0.06 | +0.4 | -0.12 | -1.9 | 2.1 |
| sol61-low | ×1.29 | 0.25 | +0.31 | **+9.2** | +0.05 | **+3.1** | 2.4 |
| terra61-medium | ×1.31 | 0.23 | +0.28 | **+8.9** | +0.08 | **+4.7** | 2.8 |
| haiku55-high | ×1.43 | 0.39 | +0.17 | +1.2 | -0.03 | -0.4 | 2.9 |
| terra61-high | ×1.33 | 0.30 | +0.41 | **+3.7** | +0.09 | +1.8 | 5.1 |
| haiku55-xhigh | ×1.44 | 0.35 | +0.10 | +0.8 | -0.03 | -0.5 | 5.6 |
| sol62-medium | ×1.16 | 0.21 | +0.23 | **+5.0** | +0.07 | **+3.5** | 5.8 |
| sol62-high | ×1.16 | 0.26 | +0.30 | **+8.0** | +0.06 | **+2.7** | 10.0 |
| astra62-high | ×1.09 | 0.29 | +0.36 | **+3.4** | +0.15 | **+3.2** | 7.0 |
| bf1_good | ×0.67 | 0.63 | +nan | +nan | +0.35 | +1.3 | — |
| reference | **×1.53** | 0.54 | +0.34 | **+4.7** | +0.02 | +0.6 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b168 ×1.46; b143 ×1.44; b152 ×1.44; b159 ×1.44; b160 ×1.44

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $708)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.74; annotators say $23)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $21)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $35)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $45)
- b117's BookFinder ceiling ($40) looks like a mismatch (P = 1.00; annotators say $7.90)
- b135's BookFinder ceiling ($30) looks like a mismatch (P = 1.00; annotators say $7.33)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $66)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $38)
- b193's BookFinder ceiling ($5.17) looks like a mismatch (P = 1.00; annotators say $25)
- b198's BookFinder ceiling ($231) looks like a mismatch (P = 0.98; annotators say $18)
- b204's BookFinder ceiling ($14) looks like a mismatch (P = 0.95; annotators say $38)
- sonnet55-low's error drifts with value (slope -0.45, z -3.7)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- sol61-low errs differently on pre-1950 books (+0.31 log, z +9.2)
- sol61-low's error drifts with value (slope +0.05, z +3.1)
- terra61-medium errs differently on pre-1950 books (+0.28 log, z +8.9)
- terra61-medium's error drifts with value (slope +0.08, z +4.7)
- terra61-high errs differently on pre-1950 books (+0.41 log, z +3.7)
- sol62-medium errs differently on pre-1950 books (+0.23 log, z +5.0)
- sol62-medium's error drifts with value (slope +0.07, z +3.5)
- sol62-high errs differently on pre-1950 books (+0.30 log, z +8.0)
- sol62-high's error drifts with value (slope +0.06, z +2.7)
- astra62-high errs differently on pre-1950 books (+0.36 log, z +3.4)
- astra62-high's error drifts with value (slope +0.15, z +3.2)
- reference is biased ×1.53
- reference errs differently on pre-1950 books (+0.34 log, z +4.7)

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 2 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950, no ISBN (79) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.15, σ 0.16 | ×1.19, σ 0.24 | ×1.58, σ 0.17 | ×1.29, σ 0.25 |
| terra61-medium | ×1.17, σ 0.17 | ×1.22, σ 0.20 | ×1.58, σ 0.19 | ×1.31, σ 0.23 |
| sol62-high | ×1.03, σ 0.12 | ×1.05, σ 0.25 | ×1.39, σ 0.21 | ×1.16, σ 0.26 |
| bookfinder | ×0.98, σ 0.30 (up 0.29 / down 0.31), mismatch 0.07, hit 91% | ×1.35, σ 0.44 (up 0.61 / down 0.23), mismatch 0.10, hit 80% | ×1.68, σ 0.69 (up 0.98 / down 0.33), mismatch 0.04, hit 68% | up 0.68 / down 0.31, mismatch 0.07 |
| value prior (median, spread) | $9, ×1.9 | $11, ×2.0 | $18, ×2.1 | |

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 91% of ISBN books, 80% of no ISBN, 1950+ or undated books, 68% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.28 |
| 1 | terra61-medium | 0.048 | 1.70 |
| 2 | sol61-low | 0.062 | 1.31 |
| 3 | sol62-high | 0.256 | 1.23 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.270
- sol61-low: +0.228
- sol62-high: +0.087

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 59% | 100% | 72% | 0% | 0.093 | 0.27 | terra61-medium → sol61-low |
| $10–$30 | 38% | 100% | 100% | 14% | 0.146 | 0.79 | terra61-medium → sol61-low |
| $30–$100 | 3% | 100% | 100% | 99% | 0.364 | 4.84 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 84% | 8% | 0.120 | 0.59 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 47% | 100% | 78% | 0% | 0.097 | 0.39 | terra61-medium → sol61-low |
| $10–$30 | 47% | 100% | 100% | 7% | 0.129 | 1.28 | terra61-medium → sol61-low |
| $30–$100 | 7% | 100% | 100% | 95% | 0.353 | 6.84 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 90% | 10% | 0.128 | 1.23 | |

### pre-1950, no ISBN

First call: **sol61-low**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 22% | 88% | 100% | 0% | 0.104 | 0.38 | sol61-low → terra61-medium |
| $10–$30 | 55% | 100% | 100% | 11% | 0.138 | 1.42 | sol61-low → terra61-medium |
| $30–$100 | 23% | 100% | 100% | 97% | 0.359 | 5.40 | sol61-low → terra61-medium → sol62-high |
| $100– | 1% | 100% | 100% | 100% | 0.366 | 10.17 | sol61-low → terra61-medium → sol62-high |
| all | 100% | 97% | 100% | 29% | 0.183 | 2.17 | |

Candidates the menu passed over: bookfinder ($0.072)

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.43 | — | 1.22 | 0.204 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 1.43 | +0.00 ± 0.01 | 1.22 | 0.209 | 100% | 1 | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.44 | +0.01 ± 0.06 | 1.30 | 0.143 | 12% |  | 250 |
| cascade | 1.44 | +0.02 ± 0.06 | 1.31 | 0.138 | 2% | 1 | 250 |
| greedy, ≤3 tiers | 1.45 | +0.02 ± 0.06 | 1.31 | 0.138 | 0% | 1 | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 1.45 | +0.02 ± 0.06 | 1.31 | 0.138 | 0% | 1 | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 1.55 | +0.13 ± 0.06 | 1.44 | 0.112 | 15% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 1.60 | +0.17 ± 0.06 | 1.43 | 0.170 | 100% |  | 250 |
| menu: sol61-low + terra61-medium | 1.62 | +0.19 ± 0.08 | 1.52 | 0.102 | 0% |  | 250 |
| menu: terra61-medium + sol62-high | 1.78 | +0.35 ± 0.12 | 1.62 | 0.158 | 0% | 14 | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 1.80 | +0.37 ± 0.13 | 1.64 | 0.154 | 23% | 10 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 1.82 | +0.39 ± 0.14 | 1.65 | 0.170 | 22% | 13 | 250 |
| BookFinder first, then terra61-medium + sol62-high | 1.84 | +0.41 ± 0.13 | 1.65 | 0.193 | 100% | 4 | 250 |
| BookFinder first, then sol61-low + sol62-high | 1.85 | +0.42 ± 0.14 | 1.64 | 0.213 | 100% | 8 | 250 |
| menu: sol61-low + sol62-high | 1.89 | +0.46 ± 0.16 | 1.72 | 0.170 | 0% | 18 | 250 |
| menu: terra61-medium | 2.05 | +0.62 ± 0.17 | 2.00 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.05 | +0.62 ± 0.17 | 2.00 | 0.048 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 2.13 | +0.70 ± 0.18 | 2.05 | 0.076 | 43% |  | 250 |
| menu: bookfinder + sol61-low | 2.13 | +0.70 ± 0.24 | 2.04 | 0.088 | 39% |  | 250 |
| BookFinder first, then terra61-medium | 2.16 | +0.73 ± 0.18 | 2.04 | 0.120 | 100% |  | 250 |
| BookFinder first, then sol61-low | 2.19 | +0.76 ± 0.24 | 2.05 | 0.134 | 100% |  | 250 |
| menu: sol61-low | 2.22 | +0.79 ± 0.24 | 2.16 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.22 | +0.79 ± 0.24 | 2.16 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol62-high | 2.63 | +1.20 ± 0.25 | 2.30 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 2.73 | +1.31 ± 0.25 | 2.45 | 0.284 | 41% | 53 | 250 |
| menu: sol62-high | 2.98 | +1.55 ± 0.30 | 2.72 | 0.256 | 0% | 53 | 250 |
| sol61-low (raw) | 5.56 | +4.13 ± 0.60 | 5.50 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 5.65 | +4.22 ± 0.52 | 5.60 | 0.048 | 0% |  | 250 |
| bookfinder alone (prior on a miss) | 5.74 | +4.31 ± 0.74 | 5.67 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 5.74 | +4.31 ± 0.74 | 5.67 | 0.072 | 100% |  | 250 |
| fixed routing | 6.05 | +4.70 ± 0.87 | 5.97 | 0.083 | 93% |  | 202 |
| prior only | 6.90 | +5.47 ± 0.76 | 6.90 | 0.000 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-high | 1.60 | — | 1.45 | 0.157 | 3% |  | 30 |
| menu: sol61-low + sol62-high | 1.61 | +0.01 ± 0.01 | 1.45 | 0.155 | 0% |  | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.66 | +0.06 ± 0.02 | 1.45 | 0.212 | 100% |  | 30 |
| menu: bookfinder + sol61-low | 1.69 | +0.09 ± 0.20 | 1.61 | 0.081 | 29% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.75 | +0.15 ± 0.13 | 1.62 | 0.135 | 2% |  | 30 |
| BookFinder first, then sol61-low | 1.75 | +0.15 ± 0.20 | 1.61 | 0.142 | 100% |  | 30 |
| greedy, ≤3 tiers | 1.76 | +0.15 ± 0.13 | 1.62 | 0.134 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.76 | +0.15 ± 0.13 | 1.62 | 0.134 | 0% |  | 30 |
| cascade | 1.76 | +0.15 ± 0.13 | 1.62 | 0.134 | 0% |  | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 1.77 | +0.17 ± 0.15 | 1.65 | 0.125 | 11% |  | 30 |
| menu: sol61-low | 1.77 | +0.17 ± 0.22 | 1.71 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 1.77 | +0.17 ± 0.22 | 1.71 | 0.060 | 0% |  | 30 |
| menu: terra61-medium + sol62-high | 1.78 | +0.18 ± 0.15 | 1.66 | 0.126 | 0% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.79 | +0.18 ± 0.13 | 1.58 | 0.203 | 100% |  | 30 |
| cascade, then BookFinder ceiling | 1.80 | +0.20 ± 0.12 | 1.58 | 0.215 | 100% |  | 30 |
| BookFinder first, then terra61-medium + sol62-high | 1.86 | +0.25 ± 0.15 | 1.66 | 0.193 | 100% |  | 30 |
| menu: sol61-low + terra61-medium | 1.92 | +0.32 ± 0.23 | 1.83 | 0.097 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.93 | +0.32 ± 0.24 | 1.83 | 0.100 | 4% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium | 1.96 | +0.36 ± 0.23 | 1.79 | 0.167 | 100% |  | 30 |
| menu: bookfinder + terra61-medium | 2.01 | +0.41 ± 0.28 | 1.95 | 0.065 | 26% |  | 30 |
| menu: terra61-medium | 2.03 | +0.43 ± 0.29 | 1.98 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 2.03 | +0.43 ± 0.29 | 1.98 | 0.048 | 0% |  | 30 |
| BookFinder first, then terra61-medium | 2.08 | +0.47 ± 0.28 | 1.95 | 0.130 | 100% |  | 30 |
| terra61-high (bias-corrected) | 2.08 | +0.48 ± 0.31 | 2.00 | 0.083 | 0% |  | 30 |
| sol62-medium (bias-corrected) | 2.11 | +0.51 ± 0.35 | 1.99 | 0.125 | 0% |  | 30 |
| menu: sol62-high | 2.15 | +0.55 ± 0.25 | 1.91 | 0.244 | 0% |  | 30 |
| sol62-high (bias-corrected) | 2.15 | +0.55 ± 0.25 | 1.91 | 0.244 | 0% |  | 30 |
| menu: bookfinder + sol62-high | 2.19 | +0.59 ± 0.25 | 1.93 | 0.266 | 31% |  | 30 |
| BookFinder first, then sol62-high | 2.25 | +0.65 ± 0.24 | 1.93 | 0.325 | 100% |  | 30 |
| astra62-high (bias-corrected) | 2.36 | +0.76 ± 0.30 | 1.94 | 0.423 | 0% |  | 30 |
| luna6-low (bias-corrected) | 2.70 | +1.10 ± 0.40 | 2.68 | 0.023 | 0% |  | 30 |
| terra61-low (bias-corrected) | 2.82 | +1.22 ± 0.42 | 2.80 | 0.022 | 0% |  | 30 |
| sol62-high (raw) | 2.89 | +1.29 ± 0.78 | 2.65 | 0.244 | 0% |  | 30 |
| sol62-medium (raw) | 3.10 | +1.50 ± 1.19 | 2.98 | 0.125 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 3.17 | +1.57 ± 0.68 | 3.11 | 0.066 | 0% |  | 30 |
| haiku55-medium (bias-corrected) | 3.37 | +1.77 ± 0.72 | 3.35 | 0.023 | 0% |  | 30 |
| astra62-high (raw) | 3.52 | +1.92 ± 1.25 | 3.10 | 0.423 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 3.90 | +2.30 ± 1.20 | 3.87 | 0.030 | 0% |  | 30 |
| fixed routing | 3.92 | +2.31 ± 0.79 | 3.81 | 0.104 | 83% |  | 30 |
| haiku55-low (bias-corrected) | 4.09 | +2.48 ± 1.01 | 4.07 | 0.020 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 4.37 | +2.76 ± 1.14 | 4.28 | 0.081 | 100% |  | 30 |
| menu: bookfinder | 4.37 | +2.76 ± 1.14 | 4.28 | 0.081 | 100% |  | 30 |
| terra61-high (raw) | 4.87 | +3.27 ± 1.55 | 4.78 | 0.083 | 0% |  | 30 |
| sol61-low (raw) | 5.49 | +3.89 ± 1.50 | 5.43 | 0.060 | 0% |  | 30 |
| terra61-medium (raw) | 5.54 | +3.94 ± 1.59 | 5.50 | 0.048 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 5.93 | +4.33 ± 1.18 | 5.91 | 0.017 | 0% |  | 30 |
| prior only | 6.02 | +4.42 ± 1.41 | 6.02 | 0.000 | 0% |  | 30 |
| luna6-low (raw) | 7.03 | +5.42 ± 1.68 | 7.00 | 0.023 | 0% |  | 30 |
| terra61-low (raw) | 7.14 | +5.54 ± 1.87 | 7.12 | 0.022 | 0% |  | 30 |
| haiku55-xhigh (raw) | 7.76 | +6.16 ± 2.24 | 7.69 | 0.066 | 0% |  | 30 |
| haiku55-medium (raw) | 8.05 | +6.45 ± 2.37 | 8.03 | 0.023 | 0% |  | 30 |
| haiku55-high (raw) | 8.08 | +6.48 ± 2.79 | 8.05 | 0.030 | 0% |  | 30 |
| sonnet55-low (raw) | 9.78 | +8.18 ± 2.41 | 9.76 | 0.017 | 0% |  | 30 |
| haiku55-low (raw) | 9.80 | +8.19 ± 3.14 | 9.78 | 0.020 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-high | 2.77 | — | 2.60 | 0.170 | 22% | 13 | 250 |
| menu: terra61-medium | 2.77 | +0.00 ± 0.10 | 2.73 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.77 | +0.00 ± 0.10 | 2.73 | 0.048 | 0% |  | 250 |
| BookFinder first, then sol61-low + sol62-high | 2.84 | +0.07 ± 0.03 | 2.63 | 0.213 | 100% | 8 | 250 |
| menu: sol61-low + sol62-high | 2.85 | +0.08 ± 0.11 | 2.68 | 0.170 | 0% | 18 | 250 |
| menu: bookfinder + sol61-low | 2.85 | +0.08 ± 0.22 | 2.76 | 0.088 | 39% |  | 250 |
| menu: sol61-low | 2.90 | +0.12 ± 0.23 | 2.83 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.90 | +0.12 ± 0.23 | 2.83 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol61-low | 2.93 | +0.16 ± 0.22 | 2.80 | 0.134 | 100% |  | 250 |
| menu: terra61-medium + sol62-high | 2.96 | +0.19 ± 0.16 | 2.80 | 0.158 | 0% | 14 | 250 |
| menu: bookfinder + terra61-medium | 2.97 | +0.20 ± 0.15 | 2.90 | 0.076 | 43% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 2.98 | +0.20 ± 0.16 | 2.86 | 0.112 | 15% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 3.01 | +0.24 ± 0.17 | 2.86 | 0.154 | 23% | 10 | 250 |
| BookFinder first, then terra61-medium | 3.01 | +0.24 ± 0.15 | 2.89 | 0.120 | 100% |  | 250 |
| menu: sol61-low + terra61-medium | 3.05 | +0.28 ± 0.18 | 2.95 | 0.102 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 3.09 | +0.32 ± 0.14 | 2.92 | 0.170 | 100% |  | 250 |
| BookFinder first, then terra61-medium + sol62-high | 3.09 | +0.32 ± 0.17 | 2.90 | 0.193 | 100% | 4 | 250 |
| BookFinder first, then sol62-high | 3.13 | +0.36 ± 0.18 | 2.80 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 3.20 | +0.43 ± 0.19 | 2.92 | 0.284 | 41% | 53 | 250 |
| menu: sol62-high | 3.37 | +0.60 ± 0.23 | 3.11 | 0.256 | 0% | 53 | 250 |
| greedy, ≤3 tiers | 3.55 | +0.77 ± 0.22 | 3.41 | 0.138 | 0% | 1 | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 3.55 | +0.77 ± 0.22 | 3.41 | 0.138 | 0% | 1 | 250 |
| cascade | 3.55 | +0.78 ± 0.22 | 3.41 | 0.138 | 2% | 1 | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 3.65 | +0.88 ± 0.23 | 3.51 | 0.143 | 12% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 3.71 | +0.94 ± 0.18 | 3.50 | 0.204 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 3.82 | +1.04 ± 0.21 | 3.61 | 0.209 | 100% | 1 | 250 |
| bookfinder alone (prior on a miss) | 5.88 | +3.11 ± 0.71 | 5.81 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 5.88 | +3.11 ± 0.71 | 5.81 | 0.072 | 100% |  | 250 |
| sol61-low (raw) | 6.01 | +3.24 ± 0.55 | 5.94 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 6.19 | +3.42 ± 0.47 | 6.15 | 0.048 | 0% |  | 250 |
| fixed routing | 6.36 | +3.95 ± 0.88 | 6.28 | 0.083 | 93% |  | 202 |
| prior only | 6.90 | +4.13 ± 0.71 | 6.90 | 0.000 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250, sol62-high 250/250, bookfinder 50/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.65 | — | 1.47 | 0.184 | 100% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.67 | +0.02 ± 0.03 | 1.54 | 0.130 | 10% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium | 1.67 | +0.02 ± 0.06 | 1.50 | 0.164 | 100% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 1.69 | +0.04 ± 0.04 | 1.56 | 0.123 | 0% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium | 1.69 | +0.04 ± 0.07 | 1.59 | 0.106 | 14% |  | 160 |
| menu: sol61-low + terra61-medium | 1.70 | +0.06 ± 0.07 | 1.61 | 0.097 | 0% |  | 160 |
| menu: sol61-low + sol62-high | 1.73 | +0.09 ± 0.12 | 1.58 | 0.151 | 0% | 13 | 160 |
| menu: bookfinder + sol61-low + sol62-high | 1.74 | +0.09 ± 0.11 | 1.59 | 0.150 | 22% | 7 | 160 |
| BookFinder first, then sol61-low + sol62-high | 1.74 | +0.09 ± 0.11 | 1.54 | 0.205 | 100% | 5 | 160 |
| BookFinder first, then terra61-medium + sol62-high | 1.93 | +0.29 ± 0.13 | 1.75 | 0.187 | 100% | 1 | 160 |
| menu: bookfinder + terra61-medium | 2.02 | +0.37 ± 0.16 | 1.96 | 0.065 | 28% |  | 160 |
| BookFinder first, then terra61-medium | 2.03 | +0.38 ± 0.16 | 1.91 | 0.117 | 100% |  | 160 |
| menu: terra61-medium | 2.05 | +0.40 ± 0.16 | 2.00 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 2.05 | +0.40 ± 0.16 | 2.00 | 0.047 | 0% |  | 160 |
| menu: terra61-medium + sol62-high | 2.07 | +0.42 ± 0.17 | 1.93 | 0.142 | 0% | 9 | 160 |
| menu: bookfinder + sol61-low | 2.07 | +0.43 ± 0.32 | 1.99 | 0.085 | 36% |  | 160 |
| menu: bookfinder + terra61-medium + sol62-high | 2.08 | +0.43 ± 0.18 | 1.93 | 0.152 | 15% | 9 | 160 |
| BookFinder first, then sol61-low | 2.09 | +0.44 ± 0.32 | 1.96 | 0.132 | 100% |  | 160 |
| menu: sol61-low | 2.17 | +0.52 ± 0.33 | 2.11 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 2.17 | +0.52 ± 0.33 | 2.11 | 0.061 | 0% |  | 160 |
| BookFinder first, then sol62-high | 2.62 | +0.97 ± 0.34 | 2.30 | 0.323 | 100% | 52 | 160 |
| menu: bookfinder + sol62-high | 2.94 | +1.29 ± 0.34 | 2.67 | 0.267 | 16% | 53 | 160 |
| menu: sol62-high | 3.16 | +1.51 ± 0.44 | 2.90 | 0.257 | 0% | 53 | 160 |
| menu: bookfinder | 4.60 | +2.95 ± 0.64 | 4.53 | 0.070 | 100% |  | 160 |

## Selection

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium** (API 11.2¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium** | +0.13 ± 0.06 | +0.32 ± 0.24 | +0.20 ± 0.16 | +0.04 ± 0.07 | 2.0 | 11.2 | no |
| menu: sol61-low + terra61-medium | +0.19 ± 0.08 | +0.32 ± 0.23 | +0.28 ± 0.18 | +0.06 ± 0.07 | 2.4 | 10.2 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.37 ± 0.13 | +0.17 ± 0.15 | +0.24 ± 0.17 | +0.43 ± 0.18 | 2.7 | 15.4 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.17 ± 0.06 | +0.36 ± 0.23 | +0.32 ± 0.14 | +0.02 ± 0.06 | 2.7 | 17.0 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.39 ± 0.14 | best | best | +0.09 ± 0.11 | 2.8 | 17.0 | no |
| menu: terra61-medium + sol62-high | +0.35 ± 0.12 | +0.18 ± 0.15 | +0.19 ± 0.16 | +0.42 ± 0.17 | 2.8 | 15.8 | no |
| menu: sol61-low + sol62-high | +0.46 ± 0.16 | +0.01 ± 0.01 | +0.08 ± 0.11 | +0.09 ± 0.12 | 3.0 | 17.0 | no |
| menu: bookfinder + sol61-low | +0.70 ± 0.24 | +0.09 ± 0.20 | +0.08 ± 0.22 | +0.43 ± 0.32 | 3.0 | 8.8 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.41 ± 0.13 | +0.25 ± 0.15 | +0.32 ± 0.17 | +0.29 ± 0.13 | 3.1 | 19.3 | no |
| BookFinder first, then sol61-low + sol62-high | +0.42 ± 0.14 | +0.06 ± 0.02 | +0.07 ± 0.03 | +0.09 ± 0.11 | 3.1 | 21.3 | no |
| BookFinder first, then sol61-low | +0.76 ± 0.24 | +0.15 ± 0.20 | +0.16 ± 0.22 | +0.44 ± 0.32 | 3.2 | 13.4 | no |
| menu: sol61-low | +0.79 ± 0.24 | +0.17 ± 0.22 | +0.12 ± 0.23 | +0.52 ± 0.33 | 3.2 | 6.2 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.06 | +0.15 ± 0.13 | +0.77 ± 0.22 | +0.04 ± 0.04 | 3.5 | 13.8 | no |
| menu: terra61-medium | +0.62 ± 0.17 | +0.43 ± 0.29 | +0.00 ± 0.10 | +0.40 ± 0.16 | 3.8 | 4.8 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | +0.01 ± 0.06 | +0.15 ± 0.13 | +0.88 ± 0.23 | +0.02 ± 0.03 | 3.8 | 14.3 | no |
| menu: bookfinder + terra61-medium | +0.70 ± 0.18 | +0.41 ± 0.28 | +0.20 ± 0.15 | +0.37 ± 0.16 | 4.0 | 7.6 | no |
| BookFinder first, then terra61-medium | +0.73 ± 0.18 | +0.47 ± 0.28 | +0.24 ± 0.15 | +0.38 ± 0.16 | 4.2 | 12.0 | no |
| BookFinder first, then sol62-high | +1.20 ± 0.25 | +0.65 ± 0.24 | +0.36 ± 0.18 | +0.97 ± 0.34 | 4.8 | 32.8 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | best | +0.18 ± 0.13 | +0.94 ± 0.18 | best | 5.1 | 20.4 | no |
| menu: sol62-high | +1.55 ± 0.30 | +0.55 ± 0.25 | +0.60 ± 0.23 | +1.51 ± 0.44 | 5.1 | 25.6 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 14.3¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | +0.01 ± 0.06 | +0.15 ± 0.13 | +0.02 ± 0.03 | 1.2 | 14.3 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.02 ± 0.06 | +0.15 ± 0.13 | +0.04 ± 0.04 | 1.2 | 13.8 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | best | +0.18 ± 0.13 | best | 1.5 | 20.4 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.13 ± 0.06 | +0.32 ± 0.24 | +0.04 ± 0.07 | 2.0 | 11.2 | no |
| menu: sol61-low + terra61-medium | +0.19 ± 0.08 | +0.32 ± 0.23 | +0.06 ± 0.07 | 2.4 | 10.2 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.37 ± 0.13 | +0.17 ± 0.15 | +0.43 ± 0.18 | 2.7 | 15.4 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.17 ± 0.06 | +0.36 ± 0.23 | +0.02 ± 0.06 | 2.7 | 17.0 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.39 ± 0.14 | best | +0.09 ± 0.11 | 2.8 | 17.0 | no |
| menu: terra61-medium + sol62-high | +0.35 ± 0.12 | +0.18 ± 0.15 | +0.42 ± 0.17 | 2.8 | 15.8 | no |
| menu: sol61-low + sol62-high | +0.46 ± 0.16 | +0.01 ± 0.01 | +0.09 ± 0.12 | 3.0 | 17.0 | no |
| menu: bookfinder + sol61-low | +0.70 ± 0.24 | +0.09 ± 0.20 | +0.43 ± 0.32 | 3.0 | 8.8 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.41 ± 0.13 | +0.25 ± 0.15 | +0.29 ± 0.13 | 3.1 | 19.3 | no |
| BookFinder first, then sol61-low + sol62-high | +0.42 ± 0.14 | +0.06 ± 0.02 | +0.09 ± 0.11 | 3.1 | 21.3 | no |
| BookFinder first, then sol61-low | +0.76 ± 0.24 | +0.15 ± 0.20 | +0.44 ± 0.32 | 3.2 | 13.4 | no |
| menu: sol61-low | +0.79 ± 0.24 | +0.17 ± 0.22 | +0.52 ± 0.33 | 3.2 | 6.2 | no |
| menu: terra61-medium | +0.62 ± 0.17 | +0.43 ± 0.29 | +0.40 ± 0.16 | 3.8 | 4.8 | no |
| menu: bookfinder + terra61-medium | +0.70 ± 0.18 | +0.41 ± 0.28 | +0.37 ± 0.16 | 4.0 | 7.6 | no |
| BookFinder first, then terra61-medium | +0.73 ± 0.18 | +0.47 ± 0.28 | +0.38 ± 0.16 | 4.2 | 12.0 | no |
| BookFinder first, then sol62-high | +1.20 ± 0.25 | +0.65 ± 0.24 | +0.97 ± 0.34 | 4.8 | 32.8 | no |
| menu: sol62-high | +1.55 ± 0.30 | +0.55 ± 0.25 | +1.51 ± 0.44 | 5.1 | 25.6 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.27 | terra61-medium | $2.00 | 0.04 | 0.043 |
| b02 | ISBN | $6.07 | $6.30 | terra61-medium → sol61-low | $3.00 | 0.07 | 0.100 |
| b03 | modern | $8.49 | $6.38 | terra61-medium | $2.00 | 0.74 | 0.039 |
| b04 | ISBN | $17 | $23 | terra61-medium → sol61-low → sol62-high | $11 | 0.62 | 0.293 |
| b05 | modern | $11 | $6.23 | terra61-medium → sol61-low | $3.00 | 0.24 | 0.090 |
| b06 | ISBN | $23 | $24 | sol61-low → terra61-medium | $11 | 0.83 | 0.106 |
| b07 | modern | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.59 | 0.100 |
| b08 | pre-1950 | $60 | $45 | sol61-low → terra61-medium → sol62-high | $43 | 4.20 | 0.569 |
| b09 | pre-1950 | $190 | $105 | sol61-low → sol62-high → terra61-medium | $101 | 10.20 | 0.435 |
| b10 | pre-1950 | $600 | $146 | sol61-low → sol62-high → terra61-medium → bookfinder | $159 | 21.54 | 0.502 |
| b11 | ISBN | $13 | $13 | sol61-low → terra61-medium | $7.00 | 1.02 | 0.131 |
| b12 | ISBN | $25 | $23 | terra61-medium → sol61-low → sol62-high | $13 | 2.61 | 0.489 |
| b13 | modern | $25 | $14 | sol61-low → terra61-medium | $7.00 | 0.66 | 0.137 |
| b14 | ISBN | $30 | $15 | terra61-medium → sol61-low | $7.00 | 0.39 | 0.099 |
| b15 | ISBN | $50 | $11 | terra61-medium → sol61-low | $5.00 | 0.16 | 0.100 |
| b16 | modern | $70 | $41 | terra61-medium → sol62-high → sol61-low | $42 | 2.54 | 0.413 |
| b17 | modern | $82 | $34 | terra61-medium → sol61-low → sol62-high | $31 | 4.80 | 0.323 |
| b18 | ISBN | $100 | $113 | terra61-medium → sol61-low → sol62-high | $124 | 7.67 | 0.288 |
| b19 | modern | $119 | $33 | terra61-medium → sol61-low → sol62-high | $33 | 3.18 | 0.378 |
| b20 | modern | $447 | $102 | terra61-medium → sol61-low → sol62-high | $86 | 13.98 | 0.333 |
| b21 | pre-1950 | $9.38 | $8.31 | sol61-low → terra61-medium | $3.00 | 0.84 | 0.119 |
| b22 | pre-1950 | $20 | $13 | sol61-low → terra61-medium | $6.00 | 0.57 | 0.137 |
| b23 | pre-1950 | $23 | $13 | sol61-low → terra61-medium | $6.00 | 0.38 | 0.091 |
| b24 | pre-1950 | $25 | $11 | sol61-low → terra61-medium | $5.00 | 0.27 | 0.137 |
| b25 | pre-1950 | $35 | $20 | sol61-low → terra61-medium | $11 | 0.86 | 0.218 |
| b26 | pre-1950 | $80 | $44 | sol61-low → sol62-high → terra61-medium | $49 | 2.81 | 0.403 |
| b27 | pre-1950 | $100 | $26 | sol61-low → terra61-medium → sol62-high | $13 | 1.54 | 0.454 |
| b28 | pre-1950 | $112 | $40 | terra61-medium → sol61-low → sol62-high | $42 | 2.80 | 0.452 |
| b29 | pre-1950 | $300 | $30 | sol61-low → terra61-medium → sol62-high | $14 | 15.16 | 0.537 |
| b30 | pre-1950 | $530 | $708 | terra61-medium → sol61-low → sol62-high | $726 | 56.96 | 0.718 |
| b31 | ISBN | $4.89 | $4.22 | terra61-medium → sol61-low | $2.00 | 0.29 | 0.091 |
| b32 | ISBN | $2.51 | $5.16 | terra61-medium → sol61-low | $2.00 | 0.01 | 0.090 |
| b33 | modern | $8.78 | $10 | terra61-medium → sol61-low | $5.00 | 0.36 | 0.099 |
| b34 | ISBN | $8.42 | $6.38 | terra61-medium → sol61-low | $3.00 | 0.47 | 0.100 |
| b35 | modern | $7.00 | $6.88 | terra61-medium → sol61-low | $3.00 | 0.15 | 0.099 |
| b36 | ISBN | $7.97 | $5.35 | terra61-medium → sol61-low | $2.00 | 0.11 | 0.118 |
| b37 | ISBN | $11 | $18 | terra61-medium → sol61-low → bookfinder | $8.00 | 0.68 | 0.209 |
| b38 | modern | $10 | $5.29 | terra61-medium → sol61-low | $3.00 | 0.93 | 0.119 |
| b39 | modern | $11 | $19 | terra61-medium → sol61-low | $9.00 | 0.77 | 0.101 |
| b40 | modern | $12 | $13 | sol61-low → terra61-medium | $7.00 | 0.61 | 0.134 |
| b41 | ISBN | $15 | $13 | terra61-medium → sol61-low | $5.00 | 0.68 | 0.128 |
| b42 | modern | $15 | $6.46 | terra61-medium → sol61-low | $3.00 | 0.22 | 0.101 |
| b43 | modern | $40 | $22 | terra61-medium → sol61-low | $10 | 0.98 | 0.100 |
| b44 | modern | $36 | $30 | terra61-medium → sol61-low → sol62-high | $13 | 8.31 | 0.315 |
| b45 | ISBN | $25 | $15 | terra61-medium → sol61-low | $6.00 | 0.62 | 0.114 |
| b46 | modern | $24 | $19 | terra61-medium → sol61-low | $10 | 0.95 | 0.100 |
| b47 | ISBN | $45 | $29 | terra61-medium → sol62-high → sol61-low | $13 | 2.54 | 0.316 |
| b48 | modern | $52 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.30 | 0.087 |
| b49 | modern | $52 | $23 | sol61-low → terra61-medium | $11 | 1.04 | 0.101 |
| b50 | modern | $95 | $56 | terra61-medium → sol61-low → sol62-high | $58 | 4.87 | 0.456 |
| b51 | modern | $89 | $30 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 7.10 | 0.432 |
| b52 | modern | $85 | $41 | terra61-medium → sol61-low → sol62-high | $38 | 3.58 | 0.367 |
| b53 | ISBN | $51 | $38 | sol61-low → terra61-medium → sol62-high | $38 | 2.35 | 0.291 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low | $10 | 0.84 | 0.117 |
| b55 | modern | $89 | $95 | terra61-medium → sol61-low → sol62-high | $93 | 9.54 | 0.362 |
| b56 | modern | $96 | $31 | terra61-medium → sol61-low → sol62-high | $14 | 12.59 | 0.492 |
| b57 | modern | $50 | $27 | terra61-medium → sol62-high → sol61-low | $35 | 8.49 | 0.472 |
| b58 | modern | $59 | $51 | terra61-medium → sol61-low → sol62-high → bookfinder | $40 | 15.27 | 0.640 |
| b59 | modern | $150 | $65 | terra61-medium → sol61-low → sol62-high | $66 | 5.40 | 0.412 |
| b60 | ISBN | $150 | $105 | terra61-medium → sol62-high → sol61-low | $102 | 6.43 | 0.388 |
| b61 | modern | $110 | $19 | terra61-medium → sol61-low | $8.00 | 1.72 | 0.130 |
| b62 | ISBN | $168 | $135 | terra61-medium → sol61-low → sol62-high | $130 | 8.50 | 0.440 |
| b63 | modern | $110 | $35 | sol61-low → terra61-medium → sol62-high | $33 | 4.59 | 0.350 |
| b64 | modern | $168 | $100 | terra61-medium → sol61-low → sol62-high | $87 | 21.18 | 0.367 |
| b65 | modern | $250 | $45 | terra61-medium → sol61-low → sol62-high | $41 | 5.40 | 0.586 |
| b66 | pre-1950 | $18 | $10 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.156 |
| b67 | pre-1950 | $12 | $10 | sol61-low → terra61-medium | $5.00 | 0.36 | 0.093 |
| b68 | pre-1950 | $40 | $17 | sol61-low → terra61-medium | $8.00 | 0.76 | 0.147 |
| b69 | pre-1950 | $20 | $6.63 | sol61-low → terra61-medium | $3.00 | 0.25 | 0.119 |
| b70 | pre-1950 | $50 | $28 | sol61-low → terra61-medium | $12 | 7.82 | 0.195 |
| b71 | pre-1950 | $90 | $40 | sol61-low → terra61-medium → sol62-high | $38 | 3.56 | 0.355 |
| b72 | pre-1950 | $50 | $34 | sol61-low → terra61-medium → sol62-high | $35 | 4.21 | 0.379 |
| b73 | pre-1950 | $55 | $44 | sol61-low → terra61-medium → sol62-high | $44 | 3.32 | 0.544 |
| b74 | pre-1950 | $50 | $33 | sol61-low → terra61-medium → sol62-high → bookfinder | $35 | 3.74 | 0.499 |
| b75 | pre-1950 | $82 | $14 | sol61-low → terra61-medium | $6.00 | 0.70 | 0.114 |
| b76 | pre-1950 | $50 | $30 | terra61-medium → sol61-low → sol62-high | $33 | 9.36 | 0.329 |
| b77 | pre-1950 | $70 | $108 | terra61-medium → sol61-low → sol62-high | $118 | 9.85 | 0.425 |
| b78 | pre-1950 | $100 | $46 | sol61-low → terra61-medium → sol62-high | $51 | 4.95 | 0.553 |
| b79 | pre-1950 | $126 | $57 | terra61-medium → sol62-high → sol61-low | $57 | 4.92 | 0.410 |
| b80 | pre-1950 | $180 | $95 | sol61-low → sol62-high → terra61-medium | $100 | 8.88 | 0.341 |
| b81 | pre-1950 | $200 | $144 | sol61-low → sol62-high → terra61-medium | $147 | 11.33 | 0.396 |
| b82 | pre-1950 | $160 | $91 | terra61-medium → sol61-low → sol62-high | $97 | 7.46 | 0.330 |
| b83 | pre-1950 | $190 | $121 | sol61-low → sol62-high → terra61-medium | $119 | 9.49 | 0.575 |
| b84 | pre-1950 | $200 | $78 | sol61-low → sol62-high → terra61-medium | $77 | 6.55 | 0.396 |
| b85 | pre-1950 | $125 | $55 | sol61-low → terra61-medium → sol62-high | $57 | 4.26 | 0.338 |
| b86 | pre-1950 | $100 | $38 | sol61-low → terra61-medium → sol62-high | $39 | 3.39 | 0.474 |
| b87 | pre-1950 | $200 | $37 | sol61-low → terra61-medium → sol62-high | $38 | 3.28 | 0.418 |
| b88 | pre-1950 | $250 | $121 | terra61-medium → sol61-low → sol62-high | $124 | 9.93 | 0.588 |
| b89 | pre-1950 | $325 | $185 | terra61-medium → sol62-high → sol61-low | $187 | 15.27 | 0.348 |
| b90 | pre-1950 | $1,000 | $346 | sol61-low → sol62-high → terra61-medium | $373 | 30.79 | 0.511 |
| b91 | ISBN | $3.88 | $3.91 | terra61-medium → sol61-low | $1.00 | 0.42 | 0.091 |
| b92 | ISBN | $6.12 | $6.46 | terra61-medium | $2.00 | 0.55 | 0.044 |
| b93 | ISBN | $7.65 | $4.72 | terra61-medium | $2.00 | 0.06 | 0.050 |
| b94 | ISBN | $7.67 | $5.42 | terra61-medium → sol61-low | $2.00 | 0.23 | 0.116 |
| b95 | ISBN | $5.55 | $5.77 | terra61-medium | $2.00 | 0.23 | 0.040 |
| b96 | ISBN | $6.69 | $8.10 | terra61-medium → sol61-low | $4.00 | 0.55 | 0.119 |
| b97 | ISBN | $5.48 | $7.33 | sol61-low → terra61-medium | $3.00 | 0.24 | 0.100 |
| b98 | ISBN | $8.96 | $11 | terra61-medium → sol61-low | $5.00 | 0.38 | 0.090 |
| b99 | ISBN | $7.39 | $3.49 | terra61-medium | $1.00 | 0.18 | 0.039 |
| b100 | ISBN | $7.45 | $6.30 | sol61-low | $3.00 | 0.33 | 0.069 |
| b101 | ISBN | $7.50 | $6.30 | sol61-low → terra61-medium | $3.00 | 0.36 | 0.092 |
| b102 | ISBN | $5.87 | $11 | terra61-medium → sol61-low | $5.00 | 0.39 | 0.098 |
| b103 | ISBN | $5.96 | $11 | terra61-medium → sol61-low | $5.00 | 0.38 | 0.091 |
| b104 | ISBN | $6.13 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.19 | 0.118 |
| b105 | ISBN | $5.12 | $6.63 | sol61-low | $3.00 | 0.22 | 0.060 |
| b106 | ISBN | $7.63 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.44 | 0.099 |
| b107 | ISBN | $11 | $14 | terra61-medium → sol61-low | $7.00 | 0.61 | 0.099 |
| b108 | ISBN | $10 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.29 | 0.091 |
| b109 | ISBN | $20 | $17 | terra61-medium → sol61-low | $7.00 | 0.76 | 0.090 |
| b110 | ISBN | $18 | $15 | terra61-medium → sol61-low | $8.00 | 0.81 | 0.092 |
| b111 | ISBN | $13 | $19 | terra61-medium → sol61-low | $8.00 | 0.93 | 0.118 |
| b112 | ISBN | $11 | $7.06 | sol61-low | $3.00 | 0.14 | 0.059 |
| b113 | ISBN | $10 | $15 | terra61-medium → sol61-low | $8.00 | 0.78 | 0.100 |
| b114 | ISBN | $13 | $19 | sol61-low → terra61-medium | $10 | 1.15 | 0.091 |
| b115 | ISBN | $11 | $11 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.146 |
| b116 | ISBN | $10 | $7.52 | sol61-low | $3.00 | 0.31 | 0.051 |
| b117 | ISBN | $13 | $7.90 | terra61-medium → sol61-low | $4.00 | 0.37 | 0.099 |
| b118 | ISBN | $11 | $12 | terra61-medium → sol61-low | $6.00 | 0.64 | 0.099 |
| b119 | ISBN | $15 | $14 | terra61-medium → sol61-low → sol62-high (none) | $7.00 | 0.82 | 0.401 |
| b120 | ISBN | $12 | $9.54 | terra61-medium → sol61-low | $5.00 | 0.77 | 0.099 |
| b121 | ISBN | $11 | $10 | terra61-medium → sol61-low | $5.00 | 0.34 | 0.110 |
| b122 | ISBN | $42 | $53 | terra61-medium → sol61-low → sol62-high | $56 | 3.59 | 0.440 |
| b123 | ISBN | $28 | $27 | terra61-medium → sol61-low → sol62-high | $13 | 1.67 | 0.350 |
| b124 | ISBN | $28 | $35 | terra61-medium → sol61-low → sol62-high | $34 | 3.17 | 0.280 |
| b125 | ISBN | $23 | $20 | terra61-medium → sol61-low | $9.00 | 0.68 | 0.093 |
| b126 | ISBN | $30 | $17 | sol61-low → terra61-medium | $8.00 | 0.48 | 0.099 |
| b127 | ISBN | $31 | $31 | terra61-medium → sol61-low → sol62-high | $31 | 6.93 | 0.415 |
| b128 | ISBN | $33 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 1.96 | 0.375 |
| b129 | ISBN | $25 | $21 | terra61-medium → sol61-low → sol62-high | $10 | 0.60 | 0.334 |
| b130 | ISBN | $20 | $5.22 | terra61-medium | $2.00 | 0.10 | 0.039 |
| b131 | ISBN | $27 | $26 | terra61-medium → sol61-low → sol62-high | $12 | 0.86 | 0.298 |
| b132 | ISBN | $46 | $10 | terra61-medium → sol61-low | $4.00 | 0.57 | 0.154 |
| b133 | ISBN | $23 | $18 | terra61-medium → sol61-low | $8.00 | 0.89 | 0.108 |
| b134 | ISBN | $23 | $15 | sol61-low → terra61-medium | $6.00 | 0.90 | 0.104 |
| b135 | ISBN | $30 | $7.33 | sol61-low → terra61-medium | $3.00 | 0.20 | 0.111 |
| b136 | ISBN | $25 | $23 | terra61-medium → sol61-low → sol62-high | $12 | 0.86 | 0.294 |
| b137 | ISBN | $30 | $22 | terra61-medium → sol61-low | $10 | 0.64 | 0.118 |
| b138 | ISBN | $85 | $137 | terra61-medium → sol61-low → sol62-high | $140 | 9.09 | 0.487 |
| b139 | ISBN | $85 | $66 | terra61-medium → sol62-high → sol61-low → bookfinder | $67 | 4.47 | 0.440 |
| b140 | ISBN | $71 | $43 | terra61-medium → sol61-low → sol62-high | $38 | 3.20 | 0.290 |
| b141 | ISBN | $50 | $38 | terra61-medium → sol61-low → sol62-high → bookfinder | $39 | 2.57 | 0.536 |
| b142 | ISBN | $56 | $19 | sol61-low → terra61-medium | $10 | 0.82 | 0.100 |
| b143 | modern | $3.78 | $5.56 | terra61-medium | $2.00 | 0.24 | 0.041 |
| b144 | modern | $3.98 | $4.61 | terra61-medium → sol61-low | $2.00 | 0.14 | 0.111 |
| b145 | modern | $4.08 | $4.66 | sol61-low | $2.00 | 0.09 | 0.060 |
| b146 | modern | $9.62 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.099 |
| b147 | modern | $7.36 | $5.85 | terra61-medium → sol61-low | $3.00 | 0.51 | 0.091 |
| b148 | modern | $7.24 | $6.88 | terra61-medium → sol61-low | $3.00 | 0.38 | 0.099 |
| b149 | modern | $9.12 | $13 | sol61-low → terra61-medium | $7.00 | 0.79 | 0.119 |
| b150 | modern | $9.98 | $13 | terra61-medium → sol61-low | $6.00 | 0.73 | 0.098 |
| b151 | modern | $6.55 | $7.52 | terra61-medium → sol61-low | $4.00 | 0.69 | 0.091 |
| b152 | modern | $8.00 | $2.82 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b153 | modern | $8.25 | $11 | terra61-medium → sol61-low | $6.00 | 1.10 | 0.099 |
| b154 | modern | $6.74 | $4.97 | terra61-medium → sol61-low | $2.00 | 0.16 | 0.100 |
| b155 | modern | $14 | $6.63 | terra61-medium → sol61-low | $3.00 | 0.31 | 0.145 |
| b156 | modern | $14 | $17 | terra61-medium → sol61-low | $9.00 | 1.24 | 0.092 |
| b157 | modern | $14 | $7.06 | terra61-medium | $3.00 | 0.33 | 0.073 |
| b158 | modern | $18 | $29 | terra61-medium → sol61-low → sol62-high | $35 | 16.28 | 0.331 |
| b159 | modern | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.76 | 0.111 |
| b160 | modern | $14 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.50 | 0.118 |
| b161 | modern | $14 | $11 | sol61-low → terra61-medium | $5.00 | 0.40 | 0.101 |
| b162 | modern | $12 | $5.99 | terra61-medium → sol61-low | $3.00 | 0.44 | 0.114 |
| b163 | modern | $13 | $20 | terra61-medium → sol61-low | $10 | 1.02 | 0.091 |
| b164 | modern | $15 | $7.52 | terra61-medium → sol61-low | $3.00 | 0.40 | 0.101 |
| b165 | modern | $15 | $5.85 | terra61-medium → sol61-low | $2.00 | 0.53 | 0.119 |
| b166 | modern | $20 | $21 | terra61-medium → sol61-low | $6.00 | 11.32 | 0.115 |
| b167 | modern | $13 | $10 | terra61-medium → sol61-low | $5.00 | 0.52 | 0.099 |
| b168 | modern | $11 | $7.24 | terra61-medium → sol61-low | $3.00 | 0.46 | 0.153 |
| b169 | modern | $20 | $21 | terra61-medium → sol61-low | $11 | 1.15 | 0.106 |
| b170 | modern | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.75 | 0.089 |
| b171 | modern | $17 | $18 | terra61-medium → sol61-low | $9.00 | 1.02 | 0.100 |
| b172 | modern | $16 | $17 | terra61-medium → sol61-low | $9.00 | 0.99 | 0.105 |
| b173 | modern | $14 | $8.74 | terra61-medium | $3.00 | 0.73 | 0.058 |
| b174 | modern | $12 | $8.41 | terra61-medium → sol61-low | $4.00 | 0.51 | 0.087 |
| b175 | modern | $12 | $9.19 | terra61-medium → sol61-low | $4.00 | 0.45 | 0.118 |
| b176 | modern | $12 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 3.32 | 0.434 |
| b177 | modern | $26 | $20 | terra61-medium → sol61-low | $9.00 | 1.03 | 0.099 |
| b178 | modern | $20 | $29 | sol61-low → terra61-medium → sol62-high | $31 | 9.64 | 0.300 |
| b179 | modern | $25 | $18 | terra61-medium → sol61-low | $10 | 1.43 | 0.100 |
| b180 | modern | $22 | $17 | terra61-medium → sol61-low | $9.00 | 1.14 | 0.117 |
| b181 | modern | $29 | $16 | terra61-medium → sol61-low | $7.00 | 0.92 | 0.137 |
| b182 | modern | $47 | $37 | terra61-medium → sol61-low → sol62-high | $38 | 4.35 | 0.380 |
| b183 | modern | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.91 | 0.091 |
| b184 | modern | $22 | $11 | terra61-medium → sol61-low | $5.00 | 0.54 | 0.138 |
| b185 | modern | $23 | $8.00 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.091 |
| b186 | modern | $32 | $7.90 | terra61-medium | $3.00 | 0.38 | 0.077 |
| b187 | modern | $45 | $29 | terra61-medium → sol61-low → sol62-high | $13 | 5.88 | 0.399 |
| b188 | modern | $24 | $21 | terra61-medium → sol62-high → sol61-low | $12 | 1.30 | 0.399 |
| b189 | modern | $38 | $33 | terra61-medium → sol61-low → sol62-high | $34 | 6.54 | 0.320 |
| b190 | modern | $35 | $40 | sol61-low → terra61-medium → sol62-high | $58 | 5.30 | 0.384 |
| b191 | modern | $35 | $21 | terra61-medium → sol61-low | $10 | 1.05 | 0.111 |
| b192 | modern | $30 | $13 | terra61-medium → sol61-low | $7.00 | 0.97 | 0.100 |
| b193 | modern | $30 | $25 | terra61-medium → sol61-low → sol62-high | $12 | 2.45 | 0.321 |
| b194 | modern | $22 | $12 | terra61-medium → sol61-low | $6.00 | 0.88 | 0.101 |
| b195 | modern | $28 | $15 | terra61-medium → sol61-low | $7.00 | 0.78 | 0.128 |
| b196 | modern | $39 | $8.85 | terra61-medium → sol61-low | $4.00 | 0.42 | 0.162 |
| b197 | modern | $24 | $18 | terra61-medium → sol61-low | $7.00 | 1.18 | 0.145 |
| b198 | modern | $35 | $18 | terra61-medium → sol61-low | $8.00 | 1.17 | 0.100 |
| b199 | modern | $27 | $11 | terra61-medium → sol61-low | $5.00 | 0.50 | 0.102 |
| b200 | modern | $58 | $46 | terra61-medium → sol61-low → sol62-high | $46 | 5.01 | 0.397 |
| b201 | modern | $72 | $41 | terra61-medium → sol61-low → sol62-high → bookfinder | $43 | 4.51 | 0.405 |
| b202 | modern | $66 | $56 | terra61-medium → sol62-high → sol61-low | $64 | 10.20 | 0.367 |
| b203 | modern | $74 | $13 | sol61-low → terra61-medium | $6.00 | 0.54 | 0.088 |
| b204 | modern | $95 | $37 | terra61-medium → sol61-low → sol62-high | $35 | 5.24 | 0.311 |
| b205 | modern | $56 | $27 | terra61-medium → sol61-low | $12 | 3.19 | 0.091 |
| b206 | modern | $60 | $33 | terra61-medium → sol61-low → sol62-high | $33 | 6.38 | 0.344 |
| b207 | modern | $50 | $16 | terra61-medium → sol61-low | $7.00 | 1.03 | 0.099 |
| b208 | modern | $106 | $50 | terra61-medium → sol62-high → sol61-low | $53 | 4.21 | 0.360 |
| b209 | modern | $240 | $187 | terra61-medium → sol61-low → sol62-high → bookfinder | $192 | 17.46 | 0.557 |
| b210 | pre-1950 | $15 | $16 | sol61-low → terra61-medium | $9.00 | 1.01 | 0.120 |
| b211 | pre-1950 | $18 | $16 | terra61-medium → sol61-low | $8.00 | 0.61 | 0.100 |
| b212 | pre-1950 | $13 | $14 | terra61-medium → sol61-low | $7.00 | 0.66 | 0.136 |
| b213 | pre-1950 | $11 | $8.41 | sol61-low → terra61-medium | $4.00 | 0.37 | 0.118 |
| b214 | pre-1950 | $20 | $11 | sol61-low → terra61-medium | $5.00 | 0.50 | 0.090 |
| b215 | pre-1950 | $32 | $28 | terra61-medium → sol61-low → sol62-high | $31 | 7.92 | 0.429 |
| b216 | pre-1950 | $28 | $8.85 | sol61-low → terra61-medium | $4.00 | 0.28 | 0.101 |
| b217 | pre-1950 | $30 | $11 | terra61-medium → sol61-low | $5.00 | 0.42 | 0.100 |
| b218 | pre-1950 | $40 | $17 | sol61-low → terra61-medium | $9.00 | 0.78 | 0.102 |
| b219 | pre-1950 | $25 | $7.80 | terra61-medium → sol61-low | $4.00 | 0.47 | 0.145 |
| b220 | pre-1950 | $25 | $13 | terra61-medium → sol61-low | $8.00 | 1.21 | 0.146 |
| b221 | pre-1950 | $40 | $19 | terra61-medium → sol61-low | $9.00 | 0.86 | 0.138 |
| b222 | pre-1950 | $42 | $19 | terra61-medium → sol61-low | $10 | 0.76 | 0.167 |
| b223 | pre-1950 | $35 | $12 | sol61-low → terra61-medium | $6.00 | 0.48 | 0.118 |
| b224 | pre-1950 | $28 | $7.52 | sol61-low → terra61-medium | $3.00 | 0.61 | 0.100 |
| b225 | pre-1950 | $20 | $11 | sol61-low → terra61-medium | $5.00 | 0.48 | 0.147 |
| b226 | pre-1950 | $30 | $21 | sol61-low → terra61-medium | $12 | 1.33 | 0.163 |
| b227 | pre-1950 | $45 | $27 | sol61-low → terra61-medium → sol62-high → bookfinder | $14 | 8.03 | 0.384 |
| b228 | pre-1950 | $35 | $12 | sol61-low → terra61-medium | $5.00 | 0.65 | 0.176 |
| b229 | pre-1950 | $35 | $8.41 | sol61-low → terra61-medium | $3.00 | 0.88 | 0.136 |
| b230 | pre-1950 | $25 | $17 | sol61-low → terra61-medium | $8.00 | 0.89 | 0.111 |
| b231 | pre-1950 | $40 | $25 | sol61-low → terra61-medium → sol62-high | $13 | 3.02 | 0.415 |
| b232 | pre-1950 | $45 | $22 | sol61-low → terra61-medium | $11 | 1.00 | 0.165 |
| b233 | pre-1950 | $45 | $29 | sol61-low → terra61-medium → sol62-high | $14 | 6.27 | 0.353 |
| b234 | pre-1950 | $40 | $18 | terra61-medium → sol61-low | $11 | 2.18 | 0.101 |
| b235 | pre-1950 | $20 | $14 | sol61-low → terra61-medium | $7.00 | 0.63 | 0.138 |
| b236 | pre-1950 | $25 | $20 | sol61-low → terra61-medium | $11 | 1.14 | 0.165 |
| b237 | pre-1950 | $25 | $16 | terra61-medium → sol61-low | $8.00 | 0.70 | 0.108 |
| b238 | pre-1950 | $30 | $22 | terra61-medium → sol61-low | $11 | 0.94 | 0.138 |
| b239 | pre-1950 | $25 | $19 | sol61-low → terra61-medium | $8.00 | 0.98 | 0.120 |
| b240 | pre-1950 | $25 | $16 | sol61-low → terra61-medium | $7.00 | 0.70 | 0.156 |
| b241 | pre-1950 | $62 | $33 | terra61-medium → sol61-low → sol62-high | $33 | 4.75 | 0.398 |
| b242 | pre-1950 | $50 | $18 | sol61-low → terra61-medium | $10 | 0.89 | 0.183 |
| b243 | pre-1950 | $50 | $23 | terra61-medium → sol61-low | $11 | 1.07 | 0.102 |
| b244 | pre-1950 | $50 | $68 | terra61-medium → sol61-low → sol62-high | $86 | 10.13 | 0.578 |
| b245 | pre-1950 | $60 | $18 | sol61-low → terra61-medium | $8.00 | 1.32 | 0.120 |
| b246 | pre-1950 | $75 | $21 | terra61-medium → sol61-low | $11 | 0.92 | 0.248 |
| b247 | pre-1950 | $65 | $40 | sol61-low → terra61-medium → sol62-high | $43 | 3.40 | 0.328 |
| b248 | pre-1950 | $50 | $26 | sol61-low → terra61-medium → sol62-high → bookfinder | $14 | 5.64 | 0.481 |
| b249 | pre-1950 | $55 | $29 | sol61-low → terra61-medium → sol62-high | $14 | 9.06 | 0.316 |
| b250 | pre-1950 | $50 | $25 | sol61-low → terra61-medium → sol62-high | $13 | 2.67 | 0.353 |
