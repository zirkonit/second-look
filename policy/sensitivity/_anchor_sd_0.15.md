# Cascade policy from 250 books

Scale anchor: `soft` (mean LLM bias ~ N(0, 0.15²) in log); BookFinder ceiling: Good+ copy delivered to the US, gap model `twopiece` (asks above value spread 0.63, listings below value spread 0.33, mismatch share 0.07). Within-family error correlation ρ = 0.45. Mean LLM bias ×1.21. Source parameters per segment (ISBN; no ISBN, 1950+ or undated; pre-1950), each pulled toward the pooled value by 8 pseudo-books. Loss |p(estimate) − p(V)|, p(x) = max(1, ⌊x/2⌋) below $30, x above. Averages weight the panel to the 1450-book library.

## Latent values

| book | title | class | reference | BF ceiling | EM median | 80% interval |
|---|---|---|---|---|---|---|
| b01 | the Historic Shops & Restaurants of New  | ISBN | $4.97 | $4.36 | $4.32 | $3.96–$4.66 |
| b02 | Scribes, Warriors and Kings: The City of | ISBN | $6.07 | $5.50 | $6.23 | $5.70–$6.80 |
| b03 | Christmas in America | modern | $8.49 | $6.79 | $6.55 | $5.92–$7.24 |
| b04 | Edgar Degas: Life and Work | ISBN | $17 | $22 | $23 | $21–$25 |
| b05 | Horizon: A Magazine of the Arts, Summer  | modern | $11 | $14 | $6.46 | $5.85–$7.15 |
| b06 | The Poetic Home: Designing the 19th-Cent | ISBN | $23 | $23 | $24 | $22–$26 |
| b07 | Nature's Palette: A Color Reference Syst | modern | $25 | $24 | $19 | $17–$21 |
| b08 | Преподобный Серафимъ Саровскiй | pre-1950 | $60 | — | $55 | $49–$60 |
| b09 | The Angler's Guide: Being a new, plain,  | pre-1950 | $190 | $150 | $125 | $112–$138 |
| b10 | A text-book on orthopedic surgery | pre-1950 | $600 | $230 | $176 | $159–$194 |
| b11 | Thomas Heatherwick Making  | ISBN | $13 | $12 | $12 | $11–$14 |
| b12 | Проблемы теории и практики социализма | ISBN | $25 | $25 | $22 | $20–$24 |
| b13 | The Thames and Hudson Manual of Bookbind | modern | $25 | — | $14 | $13–$16 |
| b14 | the User Illusion: cutting consciousness | ISBN | $30 | $12 | $15 | $13–$16 |
| b15 | Sufi: Expressions of the Mystic Quest (A | ISBN | $50 | $6.22 | $11 | $9.91–$12 |
| b16 | Кузьма Сергеевич Петров-Водкин | modern | $70 | $73 | $43 | $39–$48 |
| b17 | the Thirty-six Views of Mount Fuji by Ho | modern | $82 | $67 | $36 | $32–$39 |
| b18 | Ruins of Ancient Rome: the drawings of F | ISBN | $100 | $99 | $110 | $101–$121 |
| b19 | Chinese Gold, Silver, and Porcelain: the | modern | $119 | $38 | $34 | $31–$38 |
| b20 | Le Corbusier Le Grand | modern | $447 | $89 | $104 | $95–$115 |
| b21 | Encyclopædia Britannica, 14th edition, v | pre-1950 | $9.38 | $17 | $10 | $8.96–$11 |
| b22 | the Standard Cyclopedia of Horticulture, | pre-1950 | $20 | $24 | $16 | $14–$18 |
| b23 | The Life of William Ewart Gladstone, vol | pre-1950 | $23 | — | $15 | $14–$17 |
| b24 | The Works of William Shakespeare: Comple | pre-1950 | $25 | $9.99 | $13 | $11–$14 |
| b25 | St. Nicholas: an illustrated magazine fo | pre-1950 | $35 | — | $24 | $21–$26 |
| b26 | Saints of the Rosary: being lives of som | pre-1950 | $80 | $99 | $53 | $48–$59 |
| b27 | Johnson's New Universal Cyclopædia: a sc | pre-1950 | $100 | $153 | $31 | $27–$34 |
| b28 | The American Conflict, vol. II: A Histor | pre-1950 | $112 | $45 | $48 | $43–$53 |
| b29 | The Theory of Errors and Method of Least | pre-1950 | $300 | $39 | $36 | $32–$40 |
| b30 | My Travels in Europe and America, 1893 | pre-1950 | $530 | $28 | $866 | $773–$958 |
| b31 | TIME Annual 2001 | ISBN | $4.89 | $4.40 | $4.11 | $3.72–$4.55 |
| b32 | National Geographic Book of Mammals | ISBN | $2.51 | $5.25 | $4.97 | $4.43–$5.49 |
| b33 | Better English Made Easy: the Henry Thom | modern | $8.78 | $8.78 | $10 | $9.07–$12 |
| b34 | The Gothic Revival | ISBN | $8.42 | $7.25 | $6.23 | $5.63–$6.97 |
| b35 | The Secret Life of Whales | modern | $7.00 | $7.33 | $6.97 | $6.15–$7.90 |
| b36 | Powers of ten: about the relative size o | ISBN | $7.97 | $5.99 | $5.22 | $4.72–$5.77 |
| b37 | Ansel Adams: Landscapes of the American  | ISBN | $11 | $13 | $17 | $16–$19 |
| b38 | Abstract Art: With 162 illustrations, 25 | modern | $10 | — | $5.63 | $4.90–$6.38 |
| b39 | The Art of Embroidery: Inspirational Sti | modern | $11 | $21 | $19 | $17–$22 |
| b40 | the Writings of Mark Twain, vol. 4: A Tr | modern | $12 | $16 | $13 | $12–$15 |
| b41 | Saga: Book One | ISBN | $15 | $12 | $12 | $11–$14 |
| b42 | Egon Schiele | modern | $15 | $24 | $6.88 | $5.99–$7.80 |
| b43 | Modern Painting | modern | $40 | $22 | $22 | $20–$25 |
| b44 | Ancient Mexican Art: With 314 illustrati | modern | $36 | $41 | $31 | $27–$35 |
| b45 | the Walking Dead Compendium, vol. 1 | ISBN | $25 | $16 | $14 | $13–$16 |
| b46 | Biedermeier to Bauhaus | modern | $24 | $26 | $20 | $17–$23 |
| b47 | The Romantic Spirit in German Art: 1790– | ISBN | $45 | $27 | $29 | $26–$32 |
| b48 | Dictionary of Art and Artists | modern | $52 | $9.15 | $9.54 | $8.41–$11 |
| b49 | Sears & Roebuck, Co. Fall & Winter 1965  | modern | $52 | $178 | $24 | $21–$27 |
| b50 | Plants, Animals and People Live On a Pla | modern | $95 | $322 | $58 | $51–$67 |
| b51 | Mapping Russia and Its Neighbors: The Ne | modern | $89 | $89 | $31 | $27–$35 |
| b52 | The Complete Work of Michelangelo | modern | $85 | $46 | $42 | $37–$48 |
| b53 | the NASA Atlas of the Solar System | ISBN | $51 | $27 | $38 | $34–$41 |
| b54 | the Giant Story Book | modern | $60 | $3.98 | $21 | $19–$24 |
| b55 | Textiles: The Whole Story: Uses, Meaning | modern | $89 | $90 | $96 | $85–$109 |
| b56 | New Panorama of the West Lake | modern | $96 | $35 | $32 | $28–$36 |
| b57 | A Prehistory of Black Canyon: A Prelimin | modern | $50 | — | $29 | $26–$33 |
| b58 | Modern Nature: Georgia O’Keeffe and Lake | modern | $59 | $45 | $50 | $44–$56 |
| b59 | Night Walk | modern | $150 | — | $69 | $60–$78 |
| b60 | Moonlight | ISBN | $150 | $49 | $102 | $93–$113 |
| b61 | Cambridge: The Watercolour Sketchbook | modern | $110 | $46 | $20 | $17–$22 |
| b62 | Original Art: studio edition | ISBN | $168 | $144 | $132 | $118–$146 |
| b63 | the Double Helix | modern | $110 | $9.91 | $36 | $31–$40 |
| b64 | The Sevso Treasure : art historical desc | modern | $168 | $153 | $101 | $89–$115 |
| b65 | a President's Odyssey | modern | $250 | $11 | $46 | $40–$53 |
| b66 | Works of Shakespeare: illustrated cabine | pre-1950 | $18 | $38 | $12 | $11–$14 |
| b67 | America's 93 Greatest Living Authors Pre | pre-1950 | $12 | $23 | $12 | $11–$14 |
| b68 | the Life of Christ as Represented in Art | pre-1950 | $40 | $33 | $21 | $19–$24 |
| b69 | The Business Guide: An Outline of Busine | pre-1950 | $20 | $21 | $7.90 | $6.97–$8.96 |
| b70 | the Odyssey of Homer: translated into En | pre-1950 | $50 | $28 | $33 | $30–$38 |
| b71 | Tahiti: the island paradise | pre-1950 | $90 | $89 | $49 | $43–$55 |
| b72 | Die Gartenlaube: Illustriertes Familienb | pre-1950 | $50 | $57 | $41 | $36–$46 |
| b73 | Helena's Household: tale of Rome in the  | pre-1950 | $55 | $33 | $54 | $48–$61 |
| b74 | Essays upon Heredity, vol. II: And Kindr | pre-1950 | $50 | $29 | $39 | $35–$44 |
| b75 | Can Anything Good Come Out of Hollywood? | pre-1950 | $82 | — | $16 | $14–$19 |
| b76 | Italy: Handbook for Travellers. Second p | pre-1950 | $50 | $70 | $36 | $31–$40 |
| b77 | Mémorial de Sainte-Hélène, par le cte | pre-1950 | $70 | $112 | $127 | $112–$144 |
| b78 | the Celtic Temperament: and other essays | pre-1950 | $100 | $33 | $55 | $48–$62 |
| b79 | San Francisco Directory 1911 | pre-1950 | $126 | $321 | $69 | $61–$79 |
| b80 | the United States with Excursions to Mex | pre-1950 | $180 | $89 | $113 | $101–$128 |
| b81 | the Judicial Murder of Mary E. Surratt | pre-1950 | $200 | $125 | $171 | $153–$194 |
| b82 | Behavior: An Introduction to Comparative | pre-1950 | $160 | $125 | $110 | $97–$125 |
| b83 | a Practical Guide to the Best Means of T | pre-1950 | $190 | — | $146 | $127–$165 |
| b84 | Katooticut | pre-1950 | $200 | — | $94 | $83–$106 |
| b85 | the Pictorial Book of Ballads, Tradition | pre-1950 | $125 | $41 | $65 | $58–$74 |
| b86 | the Heart of Man | pre-1950 | $100 | $128 | $45 | $40–$51 |
| b87 | the Gospel of the Red Man: an indian bib | pre-1950 | $200 | $22 | $45 | $40–$51 |
| b88 | Old Peter's Russian Tales | pre-1950 | $250 | — | $144 | $127–$165 |
| b89 | History of the Fifteenth Regiment, New J | pre-1950 | $325 | $225 | $223 | $197–$253 |
| b90 | 朝鮮風景人俗寫真帖 / Chōsen Fūkei Jinzoku Shashin | pre-1950 | $1,000 | — | $418 | $369–$474 |
| b91 | Mary Cassatt: Painter of Modern Women | ISBN | $3.88 | $3.69 | $3.81 | $3.32–$4.38 |
| b92 | Campbell Biology | ISBN | $6.12 | $9.98 | $6.23 | $5.42–$7.06 |
| b93 | Naked Lunch | ISBN | $7.65 | $6.26 | $4.55 | $3.96–$5.22 |
| b94 | Six Memos For the Next Millennium | ISBN | $7.67 | $6.17 | $5.29 | $4.61–$6.07 |
| b95 | Caribbean Art: 177 illustrations, 76 in  | ISBN | $5.55 | $6.66 | $5.63 | $4.90–$6.38 |
| b96 | Medicine: An Illustrated History | ISBN | $6.69 | $5.48 | $7.90 | $6.97–$9.07 |
| b97 | the American Horticultural Society Encyc | ISBN | $5.48 | $8.48 | $7.15 | $6.23–$8.10 |
| b98 | Over China | ISBN | $8.96 | $11 | $11 | $9.30–$12 |
| b99 | Poetic Meter and Form | ISBN | $7.39 | $6.01 | $3.32 | $2.89–$3.81 |
| b100 | Monotype: mediums and methods for painte | ISBN | $7.45 | $4.50 | $6.15 | $5.35–$7.06 |
| b101 | World War II: the definitive visual hist | ISBN | $7.50 | $7.50 | $6.15 | $5.35–$6.97 |
| b102 | Redwood City: images of America | ISBN | $5.87 | $13 | $11 | $9.54–$12 |
| b103 | Above Mexico City: a new collection of o | ISBN | $5.96 | $7.24 | $10 | $9.07–$12 |
| b104 | Dreaming of Tuscany: Where to Find the B | ISBN | $6.13 | $6.54 | $6.71 | $5.85–$7.61 |
| b105 | Collecting Textiles | ISBN | $5.12 | $5.11 | $6.46 | $5.63–$7.42 |
| b106 | Plays of Our Time | ISBN | $7.63 | $7.59 | $8.31 | $7.24–$9.42 |
| b107 | the Vanguard Landscapes and Gardens of M | ISBN | $11 | $9.98 | $14 | $12–$16 |
| b108 | The Human Past: World Prehistory & the D | ISBN | $10 | $12 | $8.74 | $7.71–$10 |
| b109 | The World of Ornament / Die Welt der Orn | ISBN | $20 | $23 | $17 | $15–$19 |
| b110 | Shamanic Regalia: In the Far North | ISBN | $18 | $11 | $15 | $13–$17 |
| b111 | Futurekind: Design by and for the People | ISBN | $13 | $24 | $18 | $17–$21 |
| b112 | fotolog.book: A Global Snapshot for the  | ISBN | $11 | $10 | $6.80 | $5.92–$7.80 |
| b113 | The Latin American Spirit: Art and Artis | ISBN | $10 | $13 | $15 | $13–$17 |
| b114 | "the World of Art" Movement in Early 20t | ISBN | $13 | $14 | $19 | $17–$21 |
| b115 | Jack of Fables: the deluxe edition, book | ISBN | $11 | $15 | $11 | $9.42–$12 |
| b116 | a Dictionary of Tolkien | ISBN | $10 | $11 | $7.24 | $6.30–$8.21 |
| b117 | The Louvre | ISBN | $13 | $40 | $7.71 | $6.88–$8.63 |
| b118 | Art of Embroidery: great needlework coll | ISBN | $11 | $10 | $12 | $11–$14 |
| b119 | The French Archive: of Design and Decora | ISBN | $15 | $10 | $13 | $12–$15 |
| b120 | The Scots: A Photohistory | ISBN | $12 | $5.44 | $9.30 | $8.21–$11 |
| b121 | Maus: a survivor's tale | ISBN | $11 | $11 | $10 | $8.85–$12 |
| b122 | The World of Donald Evans | ISBN | $42 | $42 | $51 | $46–$57 |
| b123 | A History of Architecture on the Compara | ISBN | $28 | $34 | $26 | $23–$29 |
| b124 | Brain Mapping: the systems | ISBN | $28 | $36 | $35 | $31–$39 |
| b125 | Paper Girls: the complete story | ISBN | $23 | $17 | $20 | $18–$22 |
| b126 | Hometowns: An American Pilgrimage | ISBN | $30 | $12 | $17 | $15–$19 |
| b127 | Ghost World: the special edition | ISBN | $31 | $31 | $31 | $28–$35 |
| b128 | Les dîners de Gala | ISBN | $33 | $32 | $26 | $23–$28 |
| b129 | David Bowie All the Songs: The Story Beh | ISBN | $25 | $22 | $20 | $18–$22 |
| b130 | Book of Flight: 10 record-breaking anima | ISBN | $20 | $5.57 | $5.09 | $4.43–$5.85 |
| b131 | Chinese calligraphy | ISBN | $27 | $30 | $25 | $22–$28 |
| b132 | Québec: récit de voyage | ISBN | $46 | $18 | $9.66 | $8.63–$11 |
| b133 | Popes Through the Ages | ISBN | $23 | $16 | $17 | $16–$19 |
| b134 | Astro City MetroBook, vol. 1 | ISBN | $23 | $20 | $14 | $13–$16 |
| b135 | The Dragon: Nature of Spirit, Spirit of  | ISBN | $30 | $30 | $7.15 | $6.38–$8.00 |
| b136 | The Life and Work of Winslow Homer | ISBN | $25 | $16 | $22 | $20–$25 |
| b137 | the Book of Symbols: reflections on arch | ISBN | $30 | $27 | $22 | $20–$24 |
| b138 | Number 3 (Red Brick Book) | ISBN | $85 | — | $132 | $119–$147 |
| b139 | Giving | ISBN | $85 | $3.85 | $64 | $57–$72 |
| b140 | Great Drawings of All Time: Twentieth Ce | ISBN | $71 | $70 | $41 | $37–$46 |
| b141 | an Elementary Introduction to the Wolfra | ISBN | $50 | $4.17 | $37 | $33–$41 |
| b142 | Time Rhythm and Repose | ISBN | $56 | $10 | $19 | $17–$21 |
| b143 | In Search of the Indo-Europeans: Languag | modern | $3.78 | $8.89 | $5.70 | $4.72–$6.80 |
| b144 | Women, Art, and Society | modern | $3.98 | $5.26 | $4.72 | $3.96–$5.63 |
| b145 | the World of Michelangelo: 1475-1564 | modern | $4.08 | $6.25 | $4.78 | $4.01–$5.70 |
| b146 | A Place in the Country: With 264 illustr | modern | $9.62 | $7.83 | $8.63 | $7.24–$10 |
| b147 | The Slave Trade | modern | $7.36 | $6.00 | $6.07 | $5.09–$7.15 |
| b148 | The Practical Guide to Calligraphy | modern | $7.24 | $15 | $7.06 | $5.92–$8.52 |
| b149 | Alastair: Illustrator of Decadence | modern | $9.12 | $22 | $14 | $12–$16 |
| b150 | Typography 25: the Annual of the Type Di | modern | $9.98 | $17 | $14 | $11–$16 |
| b151 | Dictionary of Hindu Lore and Legend | modern | $6.55 | $7.97 | $7.71 | $6.46–$9.19 |
| b152 | Legacy of the Dog: the ultimate illustra | modern | $8.00 | $4.40 | $2.86 | $2.37–$3.41 |
| b153 | Tracks, Tires & Wires: Public Transporta | modern | $8.25 | $9.36 | $11 | $9.54–$13 |
| b154 | Vincent van Gogh: 1853–1890: Vision and  | modern | $6.74 | $6.22 | $5.09 | $4.22–$6.07 |
| b155 | I Want to Know About... Numbers, Automob | modern | $14 | $32 | $6.80 | $5.77–$7.90 |
| b156 | The Book of Mormon: An Account Written b | modern | $14 | $20 | $17 | $15–$20 |
| b157 | How to Write a Research Paper | modern | $14 | $9.56 | $7.24 | $5.99–$8.63 |
| b158 | The Annals of San Francisco: Together wi | modern | $18 | $18 | $30 | $26–$35 |
| b159 | The True History of Tea: With 82 Illustr | modern | $13 | $15 | $12 | $10–$14 |
| b160 | Horse and Rider: eight centuries of eque | modern | $14 | $15 | $9.54 | $7.90–$11 |
| b161 | la Dame aux Camelias | modern | $14 | $28 | $11 | $9.42–$13 |
| b162 | Reinventing the Garden: Chaumont – Globa | modern | $12 | $7.21 | $6.07 | $5.09–$7.24 |
| b163 | Secret Gardens of Paris | modern | $13 | $38 | $20 | $17–$24 |
| b164 | The Prehistory of the Mind: The cognitiv | modern | $15 | $9.99 | $7.71 | $6.46–$9.19 |
| b165 | Chronicle of the Chinese Emperors: The R | modern | $15 | $6.53 | $5.99 | $5.03–$7.15 |
| b166 | An Illustrated Encyclopaedia of Mysticis | modern | $20 | $44 | $22 | $19–$25 |
| b167 | Great Maps | modern | $13 | $10 | $11 | $9.07–$13 |
| b168 | An Introduction to Greek Philosophy | modern | $11 | — | $7.42 | $6.15–$8.96 |
| b169 | Cubism: a history and an analysis, 1907- | modern | $20 | $22 | $22 | $19–$25 |
| b170 | the English Language | modern | $12 | $12 | $12 | $10–$14 |
| b171 | the Castle | modern | $17 | $17 | $18 | $16–$21 |
| b172 | The Hours of Catherine of Cleves | modern | $16 | $34 | $18 | $15–$21 |
| b173 | The Harper History Of Painting: The Occi | modern | $14 | $14 | $8.96 | $7.52–$11 |
| b174 | the Best After-Dinner Stories | modern | $12 | $9.98 | $8.63 | $7.24–$10 |
| b175 | The Art of the Ancient Near East | modern | $12 | $11 | $9.54 | $7.90–$11 |
| b176 | Larousse Encyclopedia of Mythology | modern | $12 | $73 | $27 | $23–$31 |
| b177 | Rajasthan: India's enchanted land | modern | $26 | $23 | $21 | $18–$24 |
| b178 | Only In Chapel Hill: A Photographic Essa | modern | $20 | $51 | $30 | $26–$35 |
| b179 | Celtic Heritage: Ancient Tradition in Ir | modern | $25 | $18 | $19 | $16–$21 |
| b180 | a History of Chinese Civilization, volum | modern | $22 | — | $17 | $15–$21 |
| b181 | The Jewish People: 4000 Years of Surviva | modern | $29 | $19 | $16 | $14–$19 |
| b182 | Joseph Raffael: Water Paintings | modern | $47 | $47 | $38 | $33–$45 |
| b183 | Degas | modern | $23 | $14 | $15 | $13–$17 |
| b184 | a Concise History of Irish Art | modern | $22 | $14 | $11 | $9.78–$13 |
| b185 | Enduring Creation: Art, Pain and Fortitu | modern | $23 | $6.66 | $8.21 | $7.15–$9.54 |
| b186 | the Mosaics of the Villa Romana del Casa | modern | $32 | $17 | $8.10 | $6.97–$9.42 |
| b187 | Joe Zucker | modern | $45 | $57 | $30 | $25–$35 |
| b188 | The Tarim Mummies: Ancient China and the | modern | $24 | $15 | $22 | $19–$26 |
| b189 | Israel: ancient mosaics | modern | $38 | — | $34 | $29–$40 |
| b190 | William Blake: The Complete Illuminated  | modern | $35 | — | $41 | $35–$48 |
| b191 | History of Cartography | modern | $35 | $24 | $22 | $19–$25 |
| b192 | Persian Painting | modern | $30 | $17 | $14 | $12–$16 |
| b193 | the Life and Adventures of Nicholas Nick | modern | $30 | $5.17 | $25 | $22–$30 |
| b194 | Cézanne: The Late Work | modern | $22 | $7.75 | $12 | $11–$14 |
| b195 | the Life of Vertebrates | modern | $28 | $20 | $16 | $13–$18 |
| b196 | Magic and Witchcraft: From Shamanism to  | modern | $39 | — | $9.07 | $7.71–$11 |
| b197 | Fashion Designers at the Opera | modern | $24 | $24 | $18 | $15–$21 |
| b198 | Walker Evans at Work: 747 Photographs to | modern | $35 | $231 | $18 | $16–$22 |
| b199 | The French Café | modern | $27 | $27 | $11 | $9.30–$13 |
| b200 | The Ring of the Nibelung: Wagner's epic  | modern | $58 | $103 | $48 | $41–$55 |
| b201 | The World's Greatest Figure Drawings: Wi | modern | $72 | $149 | $43 | $37–$50 |
| b202 | Lost Girls | modern | $66 | $37 | $58 | $51–$68 |
| b203 | 中国剪纸: Paper cut in China: 12BIRTH-ANIMAL | modern | $74 | $23 | $13 | $11–$15 |
| b204 | Leonardo da Vinci | modern | $95 | $14 | $38 | $31–$45 |
| b205 | The Arts of Korea: Ceramics · Sculpture  | modern | $56 | $35 | $27 | $24–$32 |
| b206 | The Complete Work of Raphael | modern | $60 | $29 | $35 | $30–$40 |
| b207 | Christie's: Importants Livres Anciens, L | modern | $50 | — | $16 | $14–$19 |
| b208 | The Brancacci Chapel Frescoes | modern | $106 | $100 | $52 | $45–$60 |
| b209 | Francis Bacon | modern | $240 | $160 | $194 | $169–$226 |
| b210 | Precious Thoughts: moral and religious | pre-1950 | $15 | — | $19 | $17–$22 |
| b211 | Outline of Great Books: comprising two h | pre-1950 | $18 | $16 | $19 | $16–$21 |
| b212 | the Covered Wagon | pre-1950 | $13 | $16 | $16 | $14–$19 |
| b213 | Digte | pre-1950 | $11 | — | $10 | $8.63–$12 |
| b214 | J. M. W. Turner, R. A: famous water-colo | pre-1950 | $20 | $27 | $13 | $11–$15 |
| b215 | a Child's History of England, American N | pre-1950 | $32 | $183 | $34 | $30–$38 |
| b216 | The Life of Robert Louis Stevenson, vol. | pre-1950 | $28 | $21 | $11 | $9.30–$12 |
| b217 | Early American Pressed Glass: A Classifi | pre-1950 | $30 | $27 | $13 | $12–$15 |
| b218 | Svenska Psalm-Boken | pre-1950 | $40 | — | $21 | $18–$24 |
| b219 | Exhibition of Venetian Painting: From th | pre-1950 | $25 | $12 | $9.30 | $8.21–$11 |
| b220 | American Dictionary and Cyclopedia, Vol  | pre-1950 | $25 | — | $16 | $14–$18 |
| b221 | a Dome of Many-Coloured Glass | pre-1950 | $40 | — | $23 | $20–$26 |
| b222 | the Great French Revolution, volume I | pre-1950 | $42 | — | $23 | $20–$26 |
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
| b236 | Letters That Make Good: a desk book for  | pre-1950 | $25 | — | $24 | $21–$28 |
| b237 | the Life and Works of Baldassare Peruzzi | pre-1950 | $25 | $25 | $19 | $17–$22 |
| b238 | The Colonization of North America: 1492– | pre-1950 | $30 | — | $27 | $23–$30 |
| b239 | the Outline of History: being a plain hi | pre-1950 | $25 | $11 | $23 | $21–$26 |
| b240 | Folk-Dances of Germany: Containing Twent | pre-1950 | $25 | $133 | $19 | $16–$21 |
| b241 | the Works of Virgil: literally translate | pre-1950 | $62 | $84 | $39 | $35–$45 |
| b242 | a Catalogue of Rembrandt's Etchings: chr | pre-1950 | $50 | $46 | $22 | $19–$25 |
| b243 | Notes and Sketches of an Architect Taken | pre-1950 | $50 | $39 | $27 | $24–$31 |
| b244 | History of Western Philosophy: and its c | pre-1950 | $50 | $35 | $84 | $74–$95 |
| b245 | Biographical and Critical Miscellanies | pre-1950 | $60 | $105 | $22 | $19–$25 |
| b246 | Lake Cottage: The Found Treasure | pre-1950 | $75 | — | $25 | $22–$29 |
| b247 | Decorating is fun! : How to be your own  | pre-1950 | $65 | — | $49 | $43–$56 |
| b248 | Switzerland and the adjacent portions of | pre-1950 | $50 | $34 | $31 | $27–$35 |
| b249 | Barton's Comic Recitations and Humorous  | pre-1950 | $55 | $67 | $35 | $31–$40 |
| b250 | Golden Thoughts on Mother, Home and Heav | pre-1950 | $50 | $23 | $30 | $27–$35 |

## Structural checks

**BookFinder figures against the EM value** (median ratio over the books that have them; a ceiling should sit at or above 1):

| figure | books | median ratio to EM value | below EM value |
|---|---|---|---|
| Good+ incl. US shipping (v2, the ceiling) | 216 | ×1.14 | 80/216 |
| Good+ without shipping (v2) | 216 | ×0.73 | 140/216 |
| Good+ without shipping (round 1) | 7 | ×0.78 | 4/7 |
| cheapest copy, any condition, incl. shipping | 224 | ×1.09 | 98/224 |

Shipping inside the Good+ ceiling (Good+ delivered − Good+ item): median $4.99, range $0.00–$44.
BookFinder has a Good+ ceiling for 216/250 books (160 eligible, 56 pre-1950).
Ceiling ÷ EM value over genuine ceilings: median ×1.15; tightest b244 ×0.42, b60 ×0.48, b239 ×0.48, b87 ×0.49.

**Ceilings the annotators violate** (their consensus more than 25% above the Good+ delivered price): 43 of 216.
- b30 My Travels in Europe and America, 1893: consensus $866 vs ceiling $28 (×30.99); P(the listing is a mismatch) = 1.00
- b139 Giving: consensus $64 vs ceiling $3.85 (×16.72); P(the listing is a mismatch) = 1.00
- b141 an Elementary Introduction to the Wolfram Language: consensus $37 vs ceiling $4.17 (×8.77); P(the listing is a mismatch) = 1.00
- b54 the Giant Story Book: consensus $21 vs ceiling $3.98 (×5.35); P(the listing is a mismatch) = 1.00
- b193 the Life and Adventures of Nicholas Nickleby: consensus $25 vs ceiling $5.17 (×4.91); P(the listing is a mismatch) = 1.00
- b65 a President's Odyssey: consensus $46 vs ceiling $11 (×4.00); P(the listing is a mismatch) = 1.00
- b63 the Double Helix: consensus $36 vs ceiling $9.91 (×3.60); P(the listing is a mismatch) = 1.00
- b204 Leonardo da Vinci: consensus $38 vs ceiling $14 (×2.78); P(the listing is a mismatch) = 0.91
- b244 History of Western Philosophy: and its connection : consensus $88 vs ceiling $35 (×2.53); P(the listing is a mismatch) = 0.07
- b239 the Outline of History: being a plain history of l: consensus $24 vs ceiling $11 (×2.18); P(the listing is a mismatch) = 0.03
- b60 Moonlight: consensus $106 vs ceiling $49 (×2.17); P(the listing is a mismatch) = 0.11
- b87 the Gospel of the Red Man: an indian bible: consensus $47 vs ceiling $22 (×2.14); P(the listing is a mismatch) = 0.03
- b142 Time Rhythm and Repose: consensus $20 vs ceiling $10 (×1.92); P(the listing is a mismatch) = 0.05
- b120 The Scots: A Photohistory: consensus $9.91 vs ceiling $5.44 (×1.82); P(the listing is a mismatch) = 0.03
- b158 The Annals of San Francisco: Together with the Con: consensus $33 vs ceiling $18 (×1.81); P(the listing is a mismatch) = 0.12
- b15 Sufi: Expressions of the Mystic Quest (Art and Ima: consensus $11 vs ceiling $6.22 (×1.78); P(the listing is a mismatch) = 0.03
- b194 Cézanne: The Late Work: consensus $14 vs ceiling $7.75 (×1.75); P(the listing is a mismatch) = 0.09
- b202 Lost Girls: consensus $64 vs ceiling $37 (×1.73); P(the listing is a mismatch) = 0.09
- b73 Helena's Household: tale of Rome in the first cent: consensus $55 vs ceiling $33 (×1.69); P(the listing is a mismatch) = 0.01
- b78 the Celtic Temperament: and other essays: consensus $56 vs ceiling $33 (×1.68); P(the listing is a mismatch) = 0.01
- b85 the Pictorial Book of Ballads, Traditional & Roman: consensus $68 vs ceiling $41 (×1.66); P(the listing is a mismatch) = 0.01
- b188 The Tarim Mummies: Ancient China and the Mystery o: consensus $24 vs ceiling $15 (×1.62); P(the listing is a mismatch) = 0.06
- b96 Medicine: An Illustrated History: consensus $8.31 vs ceiling $5.48 (×1.52); P(the listing is a mismatch) = 0.01
- b103 Above Mexico City: a new collection of original an: consensus $11 vs ceiling $7.24 (×1.49); P(the listing is a mismatch) = 0.01
- b107 the Vanguard Landscapes and Gardens of Martha Schw: consensus $15 vs ceiling $9.98 (×1.47); P(the listing is a mismatch) = 0.01
- b100 Monotype: mediums and methods for painterly printm: consensus $6.38 vs ceiling $4.50 (×1.42); P(the listing is a mismatch) = 0.01
- b136 The Life and Work of Winslow Homer: consensus $23 vs ceiling $16 (×1.42); P(the listing is a mismatch) = 0.01
- b53 the NASA Atlas of the Solar System: consensus $38 vs ceiling $27 (×1.41); P(the listing is a mismatch) = 0.01
- b81 the Judicial Murder of Mary E. Surratt: consensus $176 vs ceiling $125 (×1.41); P(the listing is a mismatch) = 0.01
- b114 "the World of Art" Movement in Early 20th-Century : consensus $19 vs ceiling $14 (×1.39); P(the listing is a mismatch) = 0.01
- b74 Essays upon Heredity, vol. II: And Kindred Biologi: consensus $40 vs ceiling $29 (×1.38); P(the listing is a mismatch) = 0.01
- b126 Hometowns: An American Pilgrimage: consensus $17 vs ceiling $12 (×1.38); P(the listing is a mismatch) = 0.01
- b250 Golden Thoughts on Mother, Home and Heaven: From p: consensus $31 vs ceiling $23 (×1.37); P(the listing is a mismatch) = 0.01
- b37 Ansel Adams: Landscapes of the American West: consensus $17 vs ceiling $13 (×1.34); P(the listing is a mismatch) = 0.01
- b110 Shamanic Regalia: In the Far North: consensus $15 vs ceiling $11 (×1.34); P(the listing is a mismatch) = 0.01
- b119 The French Archive: of Design and Decoration: consensus $14 vs ceiling $10 (×1.32); P(the listing is a mismatch) = 0.01
- b105 Collecting Textiles: consensus $6.63 vs ceiling $5.11 (×1.30); P(the listing is a mismatch) = 0.01
- b185 Enduring Creation: Art, Pain and Fortitude: consensus $8.63 vs ceiling $6.66 (×1.30); P(the listing is a mismatch) = 0.02
- b80 the United States with Excursions to Mexico, Cuba,: consensus $115 vs ceiling $89 (×1.28); P(the listing is a mismatch) = 0.01
- b153 Tracks, Tires & Wires: Public Transportation in Ca: consensus $12 vs ceiling $9.36 (×1.28); P(the listing is a mismatch) = 0.02
- b209 Francis Bacon: consensus $204 vs ceiling $160 (×1.28); P(the listing is a mismatch) = 0.02
- b24 The Works of William Shakespeare: Complete: consensus $13 vs ceiling $9.99 (×1.27); P(the listing is a mismatch) = 0.01
- b223 Historic Houses of Early America: consensus $15 vs ceiling $12 (×1.25); P(the listing is a mismatch) = 0.01

Learned share of mismatched ceilings: 0.07. A ceiling judged a mismatch drops out of that book's value; it is most likely a reprint or another edition, which only a look at the listing can confirm.

**Per-source error patterns.** Bias ×; noise σ; bias on pre-1950 minus eligible books (log, with z); slope of the log error against log value (with z). |z| > 2 is flagged.

| source | bias | σ | pre-1950 − eligible | z | slope vs value | z | mean searches |
|---|---|---|---|---|---|---|---|
| luna6-low | ×1.37 | 0.32 | +0.04 | +0.3 | -0.05 | -1.0 | 2.2 |
| haiku55-low | ×1.37 | 0.49 | +0.05 | +0.3 | -0.14 | -1.8 | 1.9 |
| terra61-low | ×1.25 | 0.32 | -0.04 | -0.3 | -0.01 | -0.3 | 1.3 |
| sonnet55-low | ×1.02 | 0.76 | -0.17 | -0.6 | -0.45 | **-3.8** | 0.1 |
| haiku55-medium | ×1.35 | 0.41 | -0.11 | -0.8 | -0.14 | **-2.2** | 2.1 |
| sol61-low | ×1.21 | 0.21 | +0.13 | **+4.5** | +0.03 | **+2.0** | 2.4 |
| terra61-medium | ×1.23 | 0.19 | +0.11 | **+4.0** | +0.05 | **+3.7** | 2.8 |
| haiku55-high | ×1.32 | 0.38 | -0.00 | -0.0 | -0.05 | -0.8 | 2.9 |
| terra61-high | ×1.22 | 0.26 | +0.24 | **+2.5** | +0.07 | +1.7 | 5.1 |
| haiku55-xhigh | ×1.33 | 0.34 | -0.07 | -0.6 | -0.05 | -0.9 | 5.6 |
| sol62-medium | ×1.07 | 0.18 | +0.05 | +1.4 | +0.04 | **+2.5** | 5.8 |
| sol62-high | ×1.08 | 0.22 | +0.13 | **+4.0** | +0.05 | **+2.6** | 10.0 |
| astra62-high | ×1.00 | 0.24 | +0.18 | **+2.1** | +0.12 | **+3.3** | 7.0 |
| bf1_good | **×0.66** | 0.63 | +nan | +nan | +0.33 | +1.3 | — |
| reference | ×1.44 | 0.51 | +0.16 | **+2.3** | +0.00 | +0.1 | — |

**Most ambiguous books** (ratio of the 90th to the 10th posterior percentile): b168 ×1.46; b157 ×1.44; b160 ×1.44; b175 ×1.44; b159 ×1.44

**Flags**

- b30's BookFinder ceiling ($28) looks like a mismatch (P = 1.00; annotators say $866)
- b49's BookFinder ceiling ($178) looks like a mismatch (P = 0.76; annotators say $24)
- b54's BookFinder ceiling ($3.98) looks like a mismatch (P = 1.00; annotators say $21)
- b63's BookFinder ceiling ($9.91) looks like a mismatch (P = 1.00; annotators say $36)
- b65's BookFinder ceiling ($11) looks like a mismatch (P = 1.00; annotators say $46)
- b117's BookFinder ceiling ($40) looks like a mismatch (P = 0.99; annotators say $7.71)
- b135's BookFinder ceiling ($30) looks like a mismatch (P = 0.93; annotators say $7.15)
- b139's BookFinder ceiling ($3.85) looks like a mismatch (P = 1.00; annotators say $64)
- b141's BookFinder ceiling ($4.17) looks like a mismatch (P = 1.00; annotators say $37)
- b193's BookFinder ceiling ($5.17) looks like a mismatch (P = 1.00; annotators say $25)
- b198's BookFinder ceiling ($231) looks like a mismatch (P = 0.99; annotators say $18)
- b204's BookFinder ceiling ($14) looks like a mismatch (P = 0.91; annotators say $38)
- sonnet55-low's error drifts with value (slope -0.45, z -3.8)
- sonnet55-low rarely searches (0.1 per book): it prices from memory
- haiku55-medium's error drifts with value (slope -0.14, z -2.2)
- sol61-low errs differently on pre-1950 books (+0.13 log, z +4.5)
- sol61-low's error drifts with value (slope +0.03, z +2.0)
- terra61-medium errs differently on pre-1950 books (+0.11 log, z +4.0)
- terra61-medium's error drifts with value (slope +0.05, z +3.7)
- terra61-high errs differently on pre-1950 books (+0.24 log, z +2.5)
- sol62-medium's error drifts with value (slope +0.04, z +2.5)
- sol62-high errs differently on pre-1950 books (+0.13 log, z +4.0)
- sol62-high's error drifts with value (slope +0.05, z +2.6)
- astra62-high errs differently on pre-1950 books (+0.18 log, z +2.1)
- astra62-high's error drifts with value (slope +0.12, z +3.3)
- bf1_good is biased ×0.66
- reference errs differently on pre-1950 books (+0.16 log, z +2.3)

## Sources by segment

Bias × and spread σ (log) per segment, each pulled toward the pooled value by 8 pseudo-books. BookFinder's σ is the spread of its two-piece gap (asks above value, listings below), its hit rate counts genuine ceilings only.

| source | ISBN (72) | no ISBN, 1950+ or undated (99) | pre-1950, no ISBN (79) | pooled |
|---|---|---|---|---|
| sol61-low | ×1.18, σ 0.16 | ×1.15, σ 0.24 | ×1.31, σ 0.18 | ×1.21, σ 0.21 |
| terra61-medium | ×1.20, σ 0.17 | ×1.19, σ 0.20 | ×1.31, σ 0.18 | ×1.23, σ 0.19 |
| sol62-high | ×1.05, σ 0.14 | ×1.02, σ 0.24 | ×1.16, σ 0.21 | ×1.08, σ 0.22 |
| bookfinder | ×1.03, σ 0.33 (up 0.35 / down 0.31), mismatch 0.07, hit 91% | ×1.31, σ 0.44 (up 0.59 / down 0.25), mismatch 0.10, hit 80% | ×1.42, σ 0.66 (up 0.86 / down 0.42), mismatch 0.04, hit 68% | up 0.63 / down 0.33, mismatch 0.07 |
| value prior (median, spread) | $8, ×1.9 | $11, ×2.0 | $21, ×2.1 | |

## The policy

Candidates: tiers run on at least 75% of the books, and BookFinder as a per-book source. For planning, BookFinder's delivered Good+ price counts as a noisy measurement of value (the segment's two-piece gap mean and spread, independent of every LLM's error), returned for 91% of ISBN books, 80% of no ISBN, 1950+ or undated books, 68% of pre-1950, no ISBN books (genuine ceilings only); a miss costs its share of the batch and adds nothing. The policy is solved separately for each segment.

Greedy menu (each step adds the tier that most lowers the optimal policy's expected loss + cost per book in the fitted model; it stops below a cent of gain):

| step | tier | $/book | expected loss + cost after |
|---|---|---|---|
| 0 | (price from the prior) | — | 5.90 |
| 1 | terra61-medium | 0.048 | 1.82 |
| 2 | sol61-low | 0.062 | 1.41 |
| 3 | sol62-high | 0.256 | 1.32 |

Worth of each menu tier (expected loss + cost per book with it removed and the policy re-solved):

- terra61-medium: +0.306
- sol61-low: +0.247
- sol62-high: +0.096

### ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 60% | 100% | 71% | 0% | 0.092 | 0.27 | terra61-medium → sol61-low |
| $10–$30 | 37% | 100% | 100% | 7% | 0.127 | 0.83 | terra61-medium → sol61-low |
| $30–$100 | 2% | 100% | 100% | 98% | 0.361 | 5.40 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 82% | 5% | 0.112 | 0.60 | |

### no ISBN, 1950+ or undated

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 45% | 100% | 81% | 0% | 0.098 | 0.40 | terra61-medium → sol61-low |
| $10–$30 | 48% | 100% | 100% | 12% | 0.140 | 1.29 | terra61-medium → sol61-low |
| $30–$100 | 7% | 100% | 100% | 97% | 0.357 | 6.73 | terra61-medium → sol61-low → sol62-high |
| all | 100% | 100% | 91% | 12% | 0.137 | 1.28 | |

### pre-1950, no ISBN

First call: **terra61-medium**. Books drawn from the fitted model, by true value:

| true value | share of books | terra61-medium | sol61-low | sol62-high | API $ | loss $ | most common path |
|---|---|---|---|---|---|---|---|
| $0.00–$10 | 15% | 100% | 90% | 0% | 0.104 | 0.39 | terra61-medium → sol61-low |
| $10–$30 | 53% | 100% | 100% | 15% | 0.148 | 1.57 | terra61-medium → sol61-low |
| $30–$100 | 30% | 100% | 100% | 98% | 0.362 | 5.13 | terra61-medium → sol61-low → sol62-high |
| $100– | 2% | 100% | 100% | 100% | 0.366 | 10.29 | terra61-medium → sol62-high → sol61-low |
| all | 100% | 100% | 98% | 39% | 0.209 | 2.61 | |

Candidates the menu passed over: bookfinder ($0.072)

## 10-fold cross-validation

The books split into 10 folds, spread over segments and prices; each fold held out in turn: EM, the menu and the policy fit on the rest; the book replayed through its recorded tier outputs. Every policy is scored against the same referee for that book (see `referees()`).

### All 250 books, referee: the posterior from every source

 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.43 | — | 1.28 | 0.141 | 10% |  | 250 |
| cascade | 1.45 | +0.02 ± 0.02 | 1.31 | 0.137 | 2% |  | 250 |
| greedy, ≤3 tiers | 1.45 | +0.03 ± 0.02 | 1.32 | 0.134 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 1.45 | +0.03 ± 0.02 | 1.32 | 0.134 | 0% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.48 | +0.06 ± 0.01 | 1.28 | 0.202 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 1.48 | +0.06 ± 0.01 | 1.28 | 0.207 | 100% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 1.53 | +0.11 ± 0.05 | 1.42 | 0.109 | 12% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium | 1.60 | +0.17 ± 0.05 | 1.43 | 0.170 | 100% |  | 250 |
| menu: sol61-low + terra61-medium | 1.60 | +0.17 ± 0.06 | 1.50 | 0.101 | 0% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 1.84 | +0.41 ± 0.13 | 1.69 | 0.146 | 27% | 6 | 250 |
| BookFinder first, then terra61-medium + sol62-high | 1.85 | +0.42 ± 0.13 | 1.66 | 0.186 | 100% | 2 | 250 |
| menu: terra61-medium + sol62-high | 1.87 | +0.44 ± 0.13 | 1.72 | 0.144 | 0% | 10 | 250 |
| menu: bookfinder + sol61-low + sol62-high | 1.92 | +0.49 ± 0.15 | 1.74 | 0.177 | 21% | 11 | 250 |
| BookFinder first, then sol61-low + sol62-high | 1.97 | +0.55 ± 0.15 | 1.76 | 0.215 | 100% | 6 | 250 |
| menu: sol61-low + sol62-high | 1.98 | +0.56 ± 0.15 | 1.81 | 0.175 | 0% | 15 | 250 |
| menu: bookfinder + terra61-medium | 2.22 | +0.79 ± 0.18 | 2.14 | 0.075 | 40% |  | 250 |
| BookFinder first, then terra61-medium | 2.24 | +0.81 ± 0.18 | 2.12 | 0.120 | 100% |  | 250 |
| menu: terra61-medium | 2.24 | +0.81 ± 0.18 | 2.19 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 2.24 | +0.81 ± 0.18 | 2.19 | 0.048 | 0% |  | 250 |
| menu: bookfinder + sol61-low | 2.38 | +0.96 ± 0.26 | 2.30 | 0.087 | 37% |  | 250 |
| menu: sol61-low | 2.43 | +1.01 ± 0.26 | 2.37 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 2.43 | +1.01 ± 0.26 | 2.37 | 0.062 | 0% |  | 250 |
| BookFinder first, then sol61-low | 2.44 | +1.01 ± 0.26 | 2.30 | 0.134 | 100% |  | 250 |
| BookFinder first, then sol62-high | 2.75 | +1.32 ± 0.26 | 2.42 | 0.328 | 100% | 53 | 250 |
| menu: bookfinder + sol62-high | 2.88 | +1.46 ± 0.27 | 2.60 | 0.289 | 47% | 53 | 250 |
| menu: sol62-high | 3.06 | +1.63 ± 0.31 | 2.80 | 0.256 | 0% | 53 | 250 |
| sol61-low (raw) | 4.86 | +3.44 ± 0.51 | 4.80 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 4.96 | +3.53 ± 0.42 | 4.91 | 0.048 | 0% |  | 250 |
| fixed routing | 5.57 | +4.24 ± 0.81 | 5.49 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 6.31 | +4.88 ± 0.82 | 6.24 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.31 | +4.88 ± 0.82 | 6.24 | 0.072 | 100% |  | 250 |
| prior only | 7.49 | +6.06 ± 0.86 | 7.49 | 0.000 | 0% |  | 250 |

### The 30 books with independent referees, referee: the tiers outside the menu and the books.csv price

No candidate tier, no other effort of a candidate's model, and no BookFinder figure feeds this referee, so it does not depend on how the model combines correlated sources. These books are weighted to the library by their own strata.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-high | 1.74 | — | 1.57 | 0.170 | 6% |  | 30 |
| menu: sol61-low + sol62-high | 1.81 | +0.07 ± 0.07 | 1.64 | 0.167 | 0% |  | 30 |
| greedy, ≤3 tiers | 1.82 | +0.08 ± 0.11 | 1.71 | 0.111 | 0% |  | 30 |
| menu: sol61-low + terra61-medium + sol62-high | 1.82 | +0.08 ± 0.11 | 1.71 | 0.111 | 0% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.83 | +0.09 ± 0.11 | 1.71 | 0.121 | 4% |  | 30 |
| cascade | 1.83 | +0.09 ± 0.11 | 1.71 | 0.119 | 2% |  | 30 |
| BookFinder first, then sol61-low + sol62-high | 1.88 | +0.14 ± 0.10 | 1.68 | 0.207 | 100% |  | 30 |
| menu: sol61-low | 1.89 | +0.15 ± 0.23 | 1.83 | 0.060 | 0% |  | 30 |
| sol61-low (bias-corrected) | 1.89 | +0.15 ± 0.23 | 1.83 | 0.060 | 0% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.90 | +0.16 ± 0.11 | 1.72 | 0.185 | 100% |  | 30 |
| cascade, then BookFinder ceiling | 1.92 | +0.18 ± 0.11 | 1.72 | 0.199 | 100% |  | 30 |
| menu: bookfinder + sol61-low | 1.93 | +0.19 ± 0.23 | 1.85 | 0.078 | 24% |  | 30 |
| menu: terra61-medium + sol62-high | 1.95 | +0.21 ± 0.13 | 1.82 | 0.126 | 0% |  | 30 |
| BookFinder first, then sol61-low | 1.95 | +0.21 ± 0.20 | 1.81 | 0.142 | 100% |  | 30 |
| menu: bookfinder + terra61-medium + sol62-high | 1.95 | +0.21 ± 0.13 | 1.82 | 0.133 | 10% |  | 30 |
| menu: bookfinder + sol61-low + terra61-medium | 1.99 | +0.25 ± 0.22 | 1.90 | 0.088 | 3% |  | 30 |
| menu: sol61-low + terra61-medium | 1.99 | +0.25 ± 0.22 | 1.91 | 0.086 | 0% |  | 30 |
| BookFinder first, then terra61-medium + sol62-high | 2.00 | +0.26 ± 0.13 | 1.80 | 0.205 | 100% |  | 30 |
| BookFinder first, then sol61-low + terra61-medium | 2.07 | +0.33 ± 0.22 | 1.91 | 0.159 | 100% |  | 30 |
| menu: terra61-medium | 2.20 | +0.46 ± 0.29 | 2.15 | 0.048 | 0% |  | 30 |
| terra61-medium (bias-corrected) | 2.20 | +0.46 ± 0.29 | 2.15 | 0.048 | 0% |  | 30 |
| menu: bookfinder + terra61-medium | 2.20 | +0.46 ± 0.28 | 2.14 | 0.067 | 26% |  | 30 |
| BookFinder first, then terra61-medium | 2.24 | +0.50 ± 0.28 | 2.11 | 0.130 | 100% |  | 30 |
| terra61-high (bias-corrected) | 2.30 | +0.56 ± 0.35 | 2.21 | 0.083 | 0% |  | 30 |
| sol62-medium (bias-corrected) | 2.33 | +0.59 ± 0.39 | 2.21 | 0.125 | 0% |  | 30 |
| menu: sol62-high | 2.43 | +0.69 ± 0.26 | 2.18 | 0.244 | 0% |  | 30 |
| sol62-high (bias-corrected) | 2.43 | +0.69 ± 0.26 | 2.18 | 0.244 | 0% |  | 30 |
| menu: bookfinder + sol62-high | 2.48 | +0.74 ± 0.26 | 2.18 | 0.293 | 64% |  | 30 |
| BookFinder first, then sol62-high | 2.51 | +0.77 ± 0.26 | 2.19 | 0.325 | 100% |  | 30 |
| sol62-high (raw) | 2.58 | +0.84 ± 0.58 | 2.33 | 0.244 | 0% |  | 30 |
| astra62-high (bias-corrected) | 2.61 | +0.87 ± 0.35 | 2.19 | 0.423 | 0% |  | 30 |
| luna6-low (bias-corrected) | 2.84 | +1.10 ± 0.48 | 2.82 | 0.023 | 0% |  | 30 |
| sol62-medium (raw) | 2.94 | +1.20 ± 1.01 | 2.81 | 0.125 | 0% |  | 30 |
| terra61-low (bias-corrected) | 2.96 | +1.23 ± 0.42 | 2.94 | 0.022 | 0% |  | 30 |
| astra62-high (raw) | 3.28 | +1.54 ± 1.05 | 2.86 | 0.423 | 0% |  | 30 |
| haiku55-xhigh (bias-corrected) | 3.32 | +1.58 ± 0.71 | 3.25 | 0.066 | 0% |  | 30 |
| fixed routing | 3.66 | +1.92 ± 0.63 | 3.56 | 0.104 | 83% |  | 30 |
| haiku55-medium (bias-corrected) | 3.98 | +2.24 ± 0.89 | 3.96 | 0.023 | 0% |  | 30 |
| terra61-high (raw) | 4.31 | +2.57 ± 1.28 | 4.23 | 0.083 | 0% |  | 30 |
| haiku55-high (bias-corrected) | 4.32 | +2.58 ± 1.27 | 4.29 | 0.030 | 0% |  | 30 |
| haiku55-low (bias-corrected) | 4.36 | +2.62 ± 1.11 | 4.34 | 0.020 | 0% |  | 30 |
| sol61-low (raw) | 4.91 | +3.17 ± 1.29 | 4.85 | 0.060 | 0% |  | 30 |
| bookfinder alone (prior on a miss) | 4.97 | +3.23 ± 1.26 | 4.89 | 0.081 | 100% |  | 30 |
| menu: bookfinder | 4.97 | +3.23 ± 1.26 | 4.89 | 0.081 | 100% |  | 30 |
| terra61-medium (raw) | 5.07 | +3.33 ± 1.40 | 5.02 | 0.048 | 0% |  | 30 |
| sonnet55-low (bias-corrected) | 6.33 | +4.59 ± 1.32 | 6.32 | 0.017 | 0% |  | 30 |
| luna6-low (raw) | 6.45 | +4.71 ± 1.57 | 6.43 | 0.023 | 0% |  | 30 |
| prior only | 6.51 | +4.77 ± 1.59 | 6.51 | 0.000 | 0% |  | 30 |
| terra61-low (raw) | 6.73 | +4.99 ± 1.74 | 6.71 | 0.022 | 0% |  | 30 |
| haiku55-xhigh (raw) | 7.35 | +5.61 ± 2.06 | 7.28 | 0.066 | 0% |  | 30 |
| haiku55-high (raw) | 7.65 | +5.91 ± 2.64 | 7.62 | 0.030 | 0% |  | 30 |
| haiku55-medium (raw) | 7.88 | +6.14 ± 2.29 | 7.85 | 0.023 | 0% |  | 30 |
| haiku55-low (raw) | 9.58 | +7.84 ± 3.00 | 9.56 | 0.020 | 0% |  | 30 |
| sonnet55-low (raw) | 9.75 | +8.01 ± 2.41 | 9.73 | 0.017 | 0% |  | 30 |

### All 250 books, referee: the sources each policy left unused (round 2)

Biased against policies that use many sources wherever few are left: on a book with only the candidate tiers, a policy that runs all of them is judged by the books.csv price and the prior. The every-source referee leans the other way, since it contains the policy's own figures.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + sol62-high | 2.91 | — | 2.73 | 0.177 | 21% | 11 | 250 |
| menu: sol61-low + sol62-high | 2.99 | +0.08 ± 0.11 | 2.82 | 0.175 | 0% | 15 | 250 |
| BookFinder first, then sol61-low + sol62-high | 3.00 | +0.09 ± 0.03 | 2.79 | 0.215 | 100% | 6 | 250 |
| menu: bookfinder + sol61-low + terra61-medium | 3.06 | +0.15 ± 0.17 | 2.95 | 0.109 | 12% |  | 250 |
| menu: terra61-medium | 3.11 | +0.20 ± 0.14 | 3.06 | 0.048 | 0% |  | 250 |
| terra61-medium (bias-corrected) | 3.11 | +0.20 ± 0.14 | 3.06 | 0.048 | 0% |  | 250 |
| menu: bookfinder + sol61-low | 3.11 | +0.20 ± 0.24 | 3.02 | 0.087 | 37% |  | 250 |
| menu: sol61-low | 3.12 | +0.21 ± 0.24 | 3.06 | 0.062 | 0% |  | 250 |
| sol61-low (bias-corrected) | 3.12 | +0.21 ± 0.24 | 3.06 | 0.062 | 0% |  | 250 |
| menu: sol61-low + terra61-medium | 3.16 | +0.25 ± 0.19 | 3.06 | 0.101 | 0% |  | 250 |
| menu: bookfinder + terra61-medium | 3.17 | +0.26 ± 0.15 | 3.09 | 0.075 | 40% |  | 250 |
| BookFinder first, then sol61-low | 3.18 | +0.27 ± 0.24 | 3.05 | 0.134 | 100% |  | 250 |
| BookFinder first, then terra61-medium | 3.18 | +0.27 ± 0.15 | 3.06 | 0.120 | 100% |  | 250 |
| menu: bookfinder + terra61-medium + sol62-high | 3.20 | +0.29 ± 0.17 | 3.06 | 0.146 | 27% | 6 | 250 |
| menu: terra61-medium + sol62-high | 3.21 | +0.30 ± 0.18 | 3.06 | 0.144 | 0% | 10 | 250 |
| BookFinder first, then terra61-medium + sol62-high | 3.22 | +0.31 ± 0.17 | 3.03 | 0.186 | 100% | 2 | 250 |
| BookFinder first, then sol62-high | 3.25 | +0.34 ± 0.19 | 2.92 | 0.328 | 100% | 53 | 250 |
| BookFinder first, then sol61-low + terra61-medium | 3.27 | +0.36 ± 0.19 | 3.10 | 0.170 | 100% |  | 250 |
| menu: bookfinder + sol62-high | 3.35 | +0.44 ± 0.20 | 3.06 | 0.289 | 47% | 53 | 250 |
| menu: sol62-high | 3.46 | +0.55 ± 0.24 | 3.20 | 0.256 | 0% | 53 | 250 |
| greedy, ≤3 tiers | 3.78 | +0.87 ± 0.23 | 3.65 | 0.134 | 0% |  | 250 |
| menu: sol61-low + terra61-medium + sol62-high | 3.78 | +0.87 ± 0.23 | 3.65 | 0.134 | 0% |  | 250 |
| cascade | 3.80 | +0.89 ± 0.23 | 3.67 | 0.137 | 2% |  | 250 |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 3.87 | +0.96 ± 0.23 | 3.73 | 0.141 | 10% |  | 250 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 4.10 | +1.19 ± 0.24 | 3.90 | 0.202 | 100% |  | 250 |
| cascade, then BookFinder ceiling | 4.16 | +1.25 ± 0.24 | 3.95 | 0.207 | 100% |  | 250 |
| sol61-low (raw) | 5.40 | +2.49 ± 0.47 | 5.34 | 0.062 | 0% |  | 250 |
| terra61-medium (raw) | 5.58 | +2.67 ± 0.38 | 5.53 | 0.048 | 0% |  | 250 |
| fixed routing | 5.94 | +3.51 ± 0.82 | 5.86 | 0.083 | 93% |  | 202 |
| bookfinder alone (prior on a miss) | 6.44 | +3.53 ± 0.79 | 6.37 | 0.072 | 100% |  | 250 |
| menu: bookfinder | 6.44 | +3.53 ± 0.79 | 6.37 | 0.072 | 100% |  | 250 |
| prior only | 7.49 | +4.58 ± 0.80 | 7.49 | 0.000 | 0% |  | 250 |

Tiers the greedy menu picked across the 250 folds: terra61-medium 250/250, sol61-low 250/250, sol62-high 250/250, bookfinder 50/250

## Frozen policies on 160 new books

EM, priors and BookFinder hit rates fit on the first 90 books only; each menu's optimal policy then prices the new books, scored against the all-book posterior from every source: every policy tested on books it never saw. The new books are weighted to the library by their own strata; strata with no new book (the dearest) drop out.
 "vs best" is the paired difference from the top row with its standard error; "BookFinder" is the weighted share of books on which the policy called it; "no figure" counts books on which it called an LLM tier that never ran there (Sol 6.2 high below the $20 trigger) and so paid for nothing.

| policy | loss + cost | vs best | loss $ | API cost $ | BookFinder | no figure | books |
|---|---|---|---|---|---|---|---|
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | 1.39 | — | 1.25 | 0.134 | 6% |  | 160 |
| menu: sol61-low + terra61-medium + sol62-high | 1.42 | +0.03 ± 0.02 | 1.29 | 0.130 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | 1.42 | +0.03 ± 0.02 | 1.23 | 0.196 | 100% |  | 160 |
| menu: bookfinder + sol61-low + terra61-medium | 1.45 | +0.06 ± 0.07 | 1.35 | 0.105 | 10% |  | 160 |
| menu: sol61-low + terra61-medium | 1.49 | +0.10 ± 0.07 | 1.39 | 0.099 | 0% |  | 160 |
| BookFinder first, then sol61-low + terra61-medium | 1.50 | +0.11 ± 0.07 | 1.33 | 0.165 | 100% |  | 160 |
| menu: bookfinder + sol61-low + sol62-high | 1.63 | +0.25 ± 0.07 | 1.47 | 0.163 | 14% | 7 | 160 |
| menu: sol61-low + sol62-high | 1.69 | +0.30 ± 0.08 | 1.52 | 0.170 | 0% | 12 | 160 |
| BookFinder first, then terra61-medium + sol62-high | 1.73 | +0.34 ± 0.13 | 1.54 | 0.185 | 100% |  | 160 |
| BookFinder first, then sol61-low + sol62-high | 1.75 | +0.36 ± 0.14 | 1.55 | 0.199 | 100% | 2 | 160 |
| menu: bookfinder + terra61-medium + sol62-high | 1.78 | +0.39 ± 0.14 | 1.64 | 0.138 | 15% | 6 | 160 |
| menu: terra61-medium + sol62-high | 1.80 | +0.42 ± 0.14 | 1.67 | 0.134 | 0% | 8 | 160 |
| menu: bookfinder + terra61-medium | 1.94 | +0.55 ± 0.18 | 1.88 | 0.063 | 26% |  | 160 |
| BookFinder first, then terra61-medium | 1.96 | +0.57 ± 0.18 | 1.84 | 0.117 | 100% |  | 160 |
| menu: terra61-medium | 1.97 | +0.58 ± 0.19 | 1.92 | 0.047 | 0% |  | 160 |
| terra61-medium (bias-corrected) | 1.97 | +0.58 ± 0.19 | 1.92 | 0.047 | 0% |  | 160 |
| menu: bookfinder + sol61-low | 2.18 | +0.80 ± 0.33 | 2.11 | 0.079 | 29% |  | 160 |
| BookFinder first, then sol61-low | 2.22 | +0.83 ± 0.33 | 2.09 | 0.132 | 100% |  | 160 |
| menu: sol61-low | 2.27 | +0.88 ± 0.34 | 2.21 | 0.061 | 0% |  | 160 |
| sol61-low (bias-corrected) | 2.27 | +0.88 ± 0.34 | 2.21 | 0.061 | 0% |  | 160 |
| BookFinder first, then sol62-high | 2.85 | +1.47 ± 0.39 | 2.53 | 0.327 | 100% | 53 | 160 |
| menu: bookfinder + sol62-high | 3.28 | +1.89 ± 0.39 | 3.01 | 0.266 | 12% | 53 | 160 |
| menu: sol62-high | 3.30 | +1.91 ± 0.46 | 3.04 | 0.257 | 0% | 53 | 160 |
| menu: bookfinder | 4.96 | +3.57 ± 0.67 | 4.89 | 0.070 | 100% |  | 160 |

## Selection

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 0 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium** (API 10.9¢ per book).

| policy | every source: gap to best | independent: gap to best | left unused: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium** | +0.11 ± 0.05 | +0.25 ± 0.22 | +0.15 ± 0.17 | +0.06 ± 0.07 | 2.1 | 10.9 | no |
| menu: sol61-low + terra61-medium | +0.17 ± 0.06 | +0.25 ± 0.22 | +0.25 ± 0.19 | +0.10 ± 0.07 | 3.0 | 10.1 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.41 ± 0.13 | +0.21 ± 0.13 | +0.29 ± 0.17 | +0.39 ± 0.14 | 3.2 | 14.6 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.17 ± 0.05 | +0.33 ± 0.22 | +0.36 ± 0.19 | +0.11 ± 0.07 | 3.2 | 17.0 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.42 ± 0.13 | +0.26 ± 0.13 | +0.31 ± 0.17 | +0.34 ± 0.13 | 3.2 | 18.6 | no |
| menu: terra61-medium + sol62-high | +0.44 ± 0.13 | +0.21 ± 0.13 | +0.30 ± 0.18 | +0.42 ± 0.14 | 3.4 | 14.4 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.49 ± 0.15 | best | best | +0.25 ± 0.07 | 3.6 | 17.7 | no |
| BookFinder first, then sol61-low + sol62-high | +0.55 ± 0.15 | +0.14 ± 0.10 | +0.09 ± 0.03 | +0.36 ± 0.14 | 3.6 | 21.5 | no |
| menu: bookfinder + sol61-low | +0.96 ± 0.26 | +0.19 ± 0.23 | +0.20 ± 0.24 | +0.80 ± 0.33 | 3.7 | 8.7 | no |
| menu: sol61-low + sol62-high | +0.56 ± 0.15 | +0.07 ± 0.07 | +0.08 ± 0.11 | +0.30 ± 0.08 | 3.7 | 17.5 | no |
| menu: sol61-low + terra61-medium + sol62-high | +0.03 ± 0.02 | +0.08 ± 0.11 | +0.87 ± 0.23 | +0.03 ± 0.02 | 3.8 | 13.4 | no |
| menu: sol61-low | +1.01 ± 0.26 | +0.15 ± 0.23 | +0.21 ± 0.24 | +0.88 ± 0.34 | 3.9 | 6.2 | no |
| BookFinder first, then sol61-low | +1.01 ± 0.26 | +0.21 ± 0.20 | +0.27 ± 0.24 | +0.83 ± 0.33 | 3.9 | 13.4 | no |
| menu: bookfinder + sol61-low + terra61-medium + sol62-high | best | +0.09 ± 0.11 | +0.96 ± 0.23 | best | 4.2 | 14.1 | no |
| menu: bookfinder + terra61-medium | +0.79 ± 0.18 | +0.46 ± 0.28 | +0.26 ± 0.15 | +0.55 ± 0.18 | 4.4 | 7.5 | no |
| menu: terra61-medium | +0.81 ± 0.18 | +0.46 ± 0.29 | +0.20 ± 0.14 | +0.58 ± 0.19 | 4.5 | 4.8 | no |
| BookFinder first, then terra61-medium | +0.81 ± 0.18 | +0.50 ± 0.28 | +0.27 ± 0.15 | +0.57 ± 0.18 | 4.5 | 12.0 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.06 ± 0.01 | +0.16 ± 0.11 | +1.19 ± 0.24 | +0.03 ± 0.02 | 5.0 | 20.2 | no |
| BookFinder first, then sol62-high | +1.32 ± 0.26 | +0.77 ± 0.26 | +0.34 ± 0.19 | +1.47 ± 0.39 | 5.1 | 32.8 | no |
| menu: sol62-high | +1.63 ± 0.31 | +0.69 ± 0.26 | +0.55 ± 0.24 | +1.91 ± 0.46 | 5.2 | 25.6 | no |

## Selection without the left-unused referee

The left-unused referee judges each policy by the sources it did not run. On 160 of the 250 books no tier outside the candidates ever ran, so a policy that runs every candidate there is judged by the books.csv price and the value prior alone. The same rule, applied to the other referees:

All 22 combinations of the candidates were scored; none was chosen by hand. The rule, fixed before the run: a policy qualifies if, under every referee, it is within 1 paired standard error of that referee's best; the cheapest qualifier wins; if none qualifies, the smallest worst-case gap (in standard errors) wins. 1 of 22 qualify.

**Selected: menu: bookfinder + sol61-low + terra61-medium + sol62-high** (API 14.1¢ per book).

| policy | every source: gap to best | independent: gap to best | frozen: gap to best | worst (SE) | API ¢ | qualifies |
|---|---|---|---|---|---|---|
| **menu: bookfinder + sol61-low + terra61-medium + sol62-high** | best | +0.09 ± 0.11 | best | 0.8 | 14.1 | yes |
| menu: sol61-low + terra61-medium + sol62-high | +0.03 ± 0.02 | +0.08 ± 0.11 | +0.03 ± 0.02 | 1.5 | 13.4 | no |
| menu: bookfinder + sol61-low + terra61-medium | +0.11 ± 0.05 | +0.25 ± 0.22 | +0.06 ± 0.07 | 2.1 | 10.9 | no |
| menu: sol61-low + terra61-medium | +0.17 ± 0.06 | +0.25 ± 0.22 | +0.10 ± 0.07 | 3.0 | 10.1 | no |
| menu: bookfinder + terra61-medium + sol62-high | +0.41 ± 0.13 | +0.21 ± 0.13 | +0.39 ± 0.14 | 3.2 | 14.6 | no |
| BookFinder first, then sol61-low + terra61-medium | +0.17 ± 0.05 | +0.33 ± 0.22 | +0.11 ± 0.07 | 3.2 | 17.0 | no |
| BookFinder first, then terra61-medium + sol62-high | +0.42 ± 0.13 | +0.26 ± 0.13 | +0.34 ± 0.13 | 3.2 | 18.6 | no |
| menu: terra61-medium + sol62-high | +0.44 ± 0.13 | +0.21 ± 0.13 | +0.42 ± 0.14 | 3.4 | 14.4 | no |
| menu: bookfinder + sol61-low + sol62-high | +0.49 ± 0.15 | best | +0.25 ± 0.07 | 3.6 | 17.7 | no |
| BookFinder first, then sol61-low + sol62-high | +0.55 ± 0.15 | +0.14 ± 0.10 | +0.36 ± 0.14 | 3.6 | 21.5 | no |
| menu: bookfinder + sol61-low | +0.96 ± 0.26 | +0.19 ± 0.23 | +0.80 ± 0.33 | 3.7 | 8.7 | no |
| menu: sol61-low + sol62-high | +0.56 ± 0.15 | +0.07 ± 0.07 | +0.30 ± 0.08 | 3.7 | 17.5 | no |
| menu: sol61-low | +1.01 ± 0.26 | +0.15 ± 0.23 | +0.88 ± 0.34 | 3.9 | 6.2 | no |
| BookFinder first, then sol61-low | +1.01 ± 0.26 | +0.21 ± 0.20 | +0.83 ± 0.33 | 3.9 | 13.4 | no |
| menu: bookfinder + terra61-medium | +0.79 ± 0.18 | +0.46 ± 0.28 | +0.55 ± 0.18 | 4.4 | 7.5 | no |
| menu: terra61-medium | +0.81 ± 0.18 | +0.46 ± 0.29 | +0.58 ± 0.19 | 4.5 | 4.8 | no |
| BookFinder first, then terra61-medium | +0.81 ± 0.18 | +0.50 ± 0.28 | +0.57 ± 0.18 | 4.5 | 12.0 | no |
| BookFinder first, then sol61-low + terra61-medium + sol62-high | +0.06 ± 0.01 | +0.16 ± 0.11 | +0.03 ± 0.02 | 5.0 | 20.2 | no |
| BookFinder first, then sol62-high | +1.32 ± 0.26 | +0.77 ± 0.26 | +1.47 ± 0.39 | 5.1 | 32.8 | no |
| menu: sol62-high | +1.63 ± 0.31 | +0.69 ± 0.26 | +1.91 ± 0.46 | 5.2 | 25.6 | no |

## 10-fold cross-validation paths of the greedy cascade

| book | class | ref | EM median | cascade path | price | loss $ | API $ |
|---|---|---|---|---|---|---|---|
| b01 | ISBN | $4.97 | $4.32 | terra61-medium | $2.00 | 0.08 | 0.043 |
| b02 | ISBN | $6.07 | $6.23 | terra61-medium | $3.00 | 0.18 | 0.040 |
| b03 | modern | $8.49 | $6.55 | terra61-medium | $2.00 | 0.82 | 0.039 |
| b04 | ISBN | $17 | $23 | terra61-medium → sol61-low | $12 | 0.82 | 0.101 |
| b05 | modern | $11 | $6.46 | terra61-medium → sol61-low | $3.00 | 0.16 | 0.090 |
| b06 | ISBN | $23 | $24 | sol61-low → terra61-medium | $11 | 0.70 | 0.106 |
| b07 | modern | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.67 | 0.100 |
| b08 | pre-1950 | $60 | $55 | terra61-medium → sol62-high → sol61-low | $51 | 4.73 | 0.569 |
| b09 | pre-1950 | $190 | $125 | terra61-medium → sol61-low → sol62-high | $118 | 12.36 | 0.435 |
| b10 | pre-1950 | $600 | $176 | terra61-medium → sol61-low → bookfinder → sol62-high | $185 | 14.83 | 0.502 |
| b11 | ISBN | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.33 | 0.131 |
| b12 | ISBN | $25 | $22 | terra61-medium → sol61-low → sol62-high → bookfinder | $13 | 2.82 | 0.536 |
| b13 | modern | $25 | $14 | sol61-low → terra61-medium | $7.00 | 0.57 | 0.137 |
| b14 | ISBN | $30 | $15 | terra61-medium → sol61-low | $7.00 | 0.33 | 0.099 |
| b15 | ISBN | $50 | $11 | terra61-medium → sol61-low | $5.00 | 0.22 | 0.100 |
| b16 | modern | $70 | $43 | terra61-medium → sol62-high → sol61-low | $43 | 2.76 | 0.413 |
| b17 | modern | $82 | $36 | terra61-medium → sol61-low → sol62-high | $31 | 4.92 | 0.323 |
| b18 | ISBN | $100 | $110 | terra61-medium → sol62-high → sol61-low | $118 | 7.43 | 0.288 |
| b19 | modern | $119 | $34 | terra61-medium → sol61-low → sol62-high | $33 | 3.34 | 0.378 |
| b20 | modern | $447 | $104 | terra61-medium → sol61-low → sol62-high | $86 | 12.91 | 0.333 |
| b21 | pre-1950 | $9.38 | $10 | terra61-medium → sol61-low | $4.00 | 0.63 | 0.119 |
| b22 | pre-1950 | $20 | $16 | terra61-medium → sol61-low | $7.00 | 0.79 | 0.137 |
| b23 | pre-1950 | $23 | $15 | terra61-medium → sol61-low | $7.00 | 0.46 | 0.091 |
| b24 | pre-1950 | $25 | $13 | terra61-medium → sol61-low | $6.00 | 0.36 | 0.137 |
| b25 | pre-1950 | $35 | $24 | terra61-medium → sol61-low → sol62-high | $12 | 0.79 | 0.542 |
| b26 | pre-1950 | $80 | $53 | terra61-medium → sol62-high → sol61-low | $56 | 3.41 | 0.403 |
| b27 | pre-1950 | $100 | $31 | terra61-medium → sol61-low → sol62-high | $31 | 7.61 | 0.454 |
| b28 | pre-1950 | $112 | $48 | terra61-medium → sol61-low → sol62-high | $51 | 3.54 | 0.452 |
| b29 | pre-1950 | $300 | $36 | terra61-medium → sol61-low → sol62-high | $35 | 3.19 | 0.537 |
| b30 | pre-1950 | $530 | $866 | terra61-medium → sol62-high → sol61-low | $834 | 64.63 | 0.718 |
| b31 | ISBN | $4.89 | $4.11 | terra61-medium → sol61-low | $2.00 | 0.42 | 0.091 |
| b32 | ISBN | $2.51 | $4.97 | terra61-medium → sol61-low | $2.00 | 0.02 | 0.090 |
| b33 | modern | $8.78 | $10 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.099 |
| b34 | ISBN | $8.42 | $6.23 | terra61-medium → sol61-low | $2.00 | 0.38 | 0.100 |
| b35 | modern | $7.00 | $6.97 | terra61-medium → sol61-low | $3.00 | 0.16 | 0.099 |
| b36 | ISBN | $7.97 | $5.22 | terra61-medium → sol61-low | $2.00 | 0.04 | 0.118 |
| b37 | ISBN | $11 | $17 | terra61-medium → sol61-low → bookfinder | $8.00 | 0.57 | 0.209 |
| b38 | modern | $10 | $5.63 | terra61-medium → sol61-low | $3.00 | 0.83 | 0.119 |
| b39 | modern | $11 | $19 | terra61-medium → sol61-low | $9.00 | 0.80 | 0.101 |
| b40 | modern | $12 | $13 | sol61-low → terra61-medium | $7.00 | 0.60 | 0.134 |
| b41 | ISBN | $15 | $12 | terra61-medium → sol61-low | $5.00 | 0.53 | 0.128 |
| b42 | modern | $15 | $6.88 | terra61-medium → sol61-low | $3.00 | 0.15 | 0.101 |
| b43 | modern | $40 | $22 | terra61-medium → sol61-low | $10 | 1.06 | 0.100 |
| b44 | modern | $36 | $31 | terra61-medium → sol61-low → sol62-high | $13 | 9.10 | 0.315 |
| b45 | ISBN | $25 | $14 | terra61-medium → sol61-low | $6.00 | 0.53 | 0.114 |
| b46 | modern | $24 | $20 | terra61-medium → sol61-low | $10 | 0.87 | 0.100 |
| b47 | ISBN | $45 | $29 | terra61-medium → sol61-low → sol62-high | $13 | 2.39 | 0.316 |
| b48 | modern | $52 | $9.54 | terra61-medium → sol61-low | $4.00 | 0.38 | 0.087 |
| b49 | modern | $52 | $24 | sol61-low → terra61-medium | $11 | 1.14 | 0.101 |
| b50 | modern | $95 | $58 | terra61-medium → sol61-low → sol62-high | $59 | 5.11 | 0.456 |
| b51 | modern | $89 | $31 | terra61-medium → sol61-low → sol62-high → bookfinder | $31 | 6.72 | 0.432 |
| b52 | modern | $85 | $42 | terra61-medium → sol61-low → sol62-high | $39 | 3.63 | 0.367 |
| b53 | ISBN | $51 | $38 | sol61-low → terra61-medium → sol62-high | $38 | 2.47 | 0.291 |
| b54 | modern | $60 | $21 | terra61-medium → sol61-low | $10 | 0.92 | 0.117 |
| b55 | modern | $89 | $96 | terra61-medium → sol62-high → sol61-low | $91 | 8.38 | 0.362 |
| b56 | modern | $96 | $32 | terra61-medium → sol61-low → sol62-high | $14 | 13.70 | 0.492 |
| b57 | modern | $50 | $29 | terra61-medium → sol62-high → sol61-low | $35 | 7.59 | 0.472 |
| b58 | modern | $59 | $50 | terra61-medium → sol61-low → sol62-high → bookfinder | $41 | 12.08 | 0.640 |
| b59 | modern | $150 | $69 | terra61-medium → sol62-high → sol61-low | $69 | 5.80 | 0.412 |
| b60 | ISBN | $150 | $102 | terra61-medium → sol62-high → sol61-low | $96 | 6.46 | 0.388 |
| b61 | modern | $110 | $20 | terra61-medium → sol61-low | $8.00 | 1.75 | 0.130 |
| b62 | ISBN | $168 | $132 | terra61-medium → sol62-high → sol61-low | $125 | 8.84 | 0.440 |
| b63 | modern | $110 | $36 | sol61-low → terra61-medium → sol62-high | $33 | 4.60 | 0.350 |
| b64 | modern | $168 | $101 | terra61-medium → sol62-high → sol61-low | $87 | 15.55 | 0.367 |
| b65 | modern | $250 | $46 | terra61-medium → sol61-low → sol62-high | $42 | 5.37 | 0.586 |
| b66 | pre-1950 | $18 | $12 | terra61-medium → sol61-low | $6.00 | 0.57 | 0.156 |
| b67 | pre-1950 | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.49 | 0.093 |
| b68 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 0.78 | 0.147 |
| b69 | pre-1950 | $20 | $7.90 | terra61-medium → sol61-low | $3.00 | 0.34 | 0.119 |
| b70 | pre-1950 | $50 | $33 | terra61-medium → sol61-low → sol62-high | $38 | 4.99 | 0.581 |
| b71 | pre-1950 | $90 | $49 | terra61-medium → sol61-low → sol62-high | $44 | 4.32 | 0.355 |
| b72 | pre-1950 | $50 | $41 | terra61-medium → sol61-low → sol62-high | $41 | 3.32 | 0.379 |
| b73 | pre-1950 | $55 | $54 | terra61-medium → sol62-high → sol61-low | $52 | 4.00 | 0.544 |
| b74 | pre-1950 | $50 | $39 | terra61-medium → sol61-low → sol62-high | $42 | 3.43 | 0.416 |
| b75 | pre-1950 | $82 | $16 | terra61-medium → sol61-low | $7.00 | 0.95 | 0.114 |
| b76 | pre-1950 | $50 | $36 | terra61-medium → sol61-low → sol62-high | $39 | 3.94 | 0.329 |
| b77 | pre-1950 | $70 | $127 | terra61-medium → sol61-low → sol62-high | $137 | 12.38 | 0.425 |
| b78 | pre-1950 | $100 | $55 | terra61-medium → sol61-low → sol62-high | $60 | 6.12 | 0.553 |
| b79 | pre-1950 | $126 | $69 | terra61-medium → sol61-low → sol62-high | $66 | 6.01 | 0.410 |
| b80 | pre-1950 | $180 | $113 | terra61-medium → sol61-low → sol62-high → bookfinder | $113 | 11.04 | 0.403 |
| b81 | pre-1950 | $200 | $171 | terra61-medium → sol62-high → sol61-low | $178 | 13.95 | 0.396 |
| b82 | pre-1950 | $160 | $110 | terra61-medium → sol62-high → sol61-low | $112 | 8.39 | 0.330 |
| b83 | pre-1950 | $190 | $146 | terra61-medium → sol61-low → sol62-high | $138 | 11.07 | 0.575 |
| b84 | pre-1950 | $200 | $94 | terra61-medium → sol61-low → sol62-high | $91 | 7.70 | 0.396 |
| b85 | pre-1950 | $125 | $65 | terra61-medium → sol61-low → sol62-high | $67 | 5.07 | 0.338 |
| b86 | pre-1950 | $100 | $45 | terra61-medium → sol61-low → sol62-high | $45 | 4.03 | 0.474 |
| b87 | pre-1950 | $200 | $45 | terra61-medium → sol62-high → sol61-low | $45 | 3.92 | 0.418 |
| b88 | pre-1950 | $250 | $144 | terra61-medium → sol62-high → sol61-low | $147 | 11.81 | 0.588 |
| b89 | pre-1950 | $325 | $223 | terra61-medium → sol61-low → sol62-high | $220 | 17.39 | 0.348 |
| b90 | pre-1950 | $1,000 | $418 | terra61-medium → sol61-low → sol62-high | $440 | 36.47 | 0.511 |
| b91 | ISBN | $3.88 | $3.81 | terra61-medium | $1.00 | 0.33 | 0.039 |
| b92 | ISBN | $6.12 | $6.23 | terra61-medium | $2.00 | 0.33 | 0.044 |
| b93 | ISBN | $7.65 | $4.55 | terra61-medium → sol61-low | $2.00 | 0.13 | 0.101 |
| b94 | ISBN | $7.67 | $5.29 | terra61-medium → sol61-low | $2.00 | 0.17 | 0.116 |
| b95 | ISBN | $5.55 | $5.63 | terra61-medium | $2.00 | 0.17 | 0.040 |
| b96 | ISBN | $6.69 | $7.90 | terra61-medium → sol61-low | $4.00 | 0.63 | 0.119 |
| b97 | ISBN | $5.48 | $7.15 | terra61-medium → sol61-low | $3.00 | 0.17 | 0.100 |
| b98 | ISBN | $8.96 | $11 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.090 |
| b99 | ISBN | $7.39 | $3.32 | terra61-medium | $1.00 | 0.07 | 0.039 |
| b100 | ISBN | $7.45 | $6.15 | sol61-low → terra61-medium | $3.00 | 0.41 | 0.124 |
| b101 | ISBN | $7.50 | $6.15 | terra61-medium → sol61-low | $2.00 | 0.51 | 0.092 |
| b102 | ISBN | $5.87 | $11 | terra61-medium → sol61-low | $5.00 | 0.40 | 0.098 |
| b103 | ISBN | $5.96 | $10 | terra61-medium → sol61-low | $5.00 | 0.41 | 0.091 |
| b104 | ISBN | $6.13 | $6.71 | terra61-medium → sol61-low | $3.00 | 0.23 | 0.118 |
| b105 | ISBN | $5.12 | $6.46 | sol61-low → terra61-medium | $3.00 | 0.28 | 0.099 |
| b106 | ISBN | $7.63 | $8.31 | terra61-medium → sol61-low | $4.00 | 0.51 | 0.099 |
| b107 | ISBN | $11 | $14 | terra61-medium → sol61-low | $7.00 | 0.74 | 0.099 |
| b108 | ISBN | $10 | $8.74 | terra61-medium → sol61-low | $4.00 | 0.32 | 0.091 |
| b109 | ISBN | $20 | $17 | terra61-medium → sol61-low | $7.00 | 0.52 | 0.090 |
| b110 | ISBN | $18 | $15 | terra61-medium → sol61-low | $7.00 | 0.53 | 0.092 |
| b111 | ISBN | $13 | $18 | terra61-medium → sol61-low | $8.00 | 0.72 | 0.118 |
| b112 | ISBN | $11 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.19 | 0.090 |
| b113 | ISBN | $10 | $15 | terra61-medium → sol61-low → bookfinder | $7.00 | 0.59 | 0.182 |
| b114 | ISBN | $13 | $19 | sol61-low → terra61-medium | $10 | 1.29 | 0.091 |
| b115 | ISBN | $11 | $11 | terra61-medium → sol61-low | $4.00 | 0.62 | 0.146 |
| b116 | ISBN | $10 | $7.24 | sol61-low → terra61-medium | $3.00 | 0.22 | 0.090 |
| b117 | ISBN | $13 | $7.71 | terra61-medium | $3.00 | 0.45 | 0.040 |
| b118 | ISBN | $11 | $12 | terra61-medium → sol61-low | $6.00 | 0.71 | 0.099 |
| b119 | ISBN | $15 | $13 | terra61-medium → sol61-low | $6.00 | 0.51 | 0.145 |
| b120 | ISBN | $12 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.32 | 0.099 |
| b121 | ISBN | $11 | $10 | terra61-medium → sol61-low | $5.00 | 0.44 | 0.110 |
| b122 | ISBN | $42 | $51 | terra61-medium → sol62-high → sol61-low | $53 | 3.62 | 0.440 |
| b123 | ISBN | $28 | $26 | terra61-medium → sol61-low | $12 | 1.36 | 0.119 |
| b124 | ISBN | $28 | $35 | terra61-medium → sol61-low → sol62-high | $34 | 3.57 | 0.280 |
| b125 | ISBN | $23 | $20 | terra61-medium → sol61-low | $9.00 | 0.62 | 0.093 |
| b126 | ISBN | $30 | $17 | terra61-medium → sol61-low | $8.00 | 0.54 | 0.099 |
| b127 | ISBN | $31 | $31 | terra61-medium → sol61-low → sol62-high | $31 | 8.52 | 0.415 |
| b128 | ISBN | $33 | $26 | terra61-medium → sol61-low | $12 | 1.75 | 0.092 |
| b129 | ISBN | $25 | $20 | terra61-medium → sol61-low | $9.00 | 0.73 | 0.098 |
| b130 | ISBN | $20 | $5.09 | terra61-medium | $2.00 | 0.07 | 0.039 |
| b131 | ISBN | $27 | $25 | terra61-medium → sol61-low → sol62-high | $11 | 0.84 | 0.298 |
| b132 | ISBN | $46 | $9.66 | terra61-medium → sol61-low | $4.00 | 0.41 | 0.154 |
| b133 | ISBN | $23 | $17 | terra61-medium → sol61-low → bookfinder | $7.00 | 1.28 | 0.157 |
| b134 | ISBN | $23 | $14 | terra61-medium → sol61-low | $6.00 | 0.67 | 0.104 |
| b135 | ISBN | $30 | $7.15 | sol61-low → terra61-medium | $3.00 | 0.15 | 0.111 |
| b136 | ISBN | $25 | $22 | terra61-medium → sol61-low | $11 | 0.72 | 0.099 |
| b137 | ISBN | $30 | $22 | terra61-medium → sol61-low | $10 | 0.67 | 0.118 |
| b138 | ISBN | $85 | $132 | terra61-medium → sol61-low → sol62-high | $132 | 9.32 | 0.487 |
| b139 | ISBN | $85 | $64 | terra61-medium → sol62-high → bookfinder → sol61-low | $65 | 4.66 | 0.440 |
| b140 | ISBN | $71 | $41 | terra61-medium → sol61-low → sol62-high | $38 | 3.11 | 0.290 |
| b141 | ISBN | $50 | $37 | terra61-medium → sol62-high → sol61-low → bookfinder | $37 | 2.75 | 0.536 |
| b142 | ISBN | $56 | $19 | terra61-medium → sol61-low | $10 | 1.02 | 0.100 |
| b143 | modern | $3.78 | $5.70 | terra61-medium | $2.00 | 0.25 | 0.041 |
| b144 | modern | $3.98 | $4.72 | terra61-medium → sol61-low | $2.00 | 0.14 | 0.111 |
| b145 | modern | $4.08 | $4.78 | sol61-low | $2.00 | 0.09 | 0.060 |
| b146 | modern | $9.62 | $8.63 | terra61-medium → sol61-low | $4.00 | 0.41 | 0.099 |
| b147 | modern | $7.36 | $6.07 | terra61-medium | $3.00 | 0.47 | 0.040 |
| b148 | modern | $7.24 | $7.06 | terra61-medium → sol61-low | $3.00 | 0.39 | 0.099 |
| b149 | modern | $9.12 | $14 | sol61-low → terra61-medium | $7.00 | 0.76 | 0.119 |
| b150 | modern | $9.98 | $14 | terra61-medium → sol61-low | $6.00 | 0.74 | 0.098 |
| b151 | modern | $6.55 | $7.71 | terra61-medium → sol61-low | $4.00 | 0.65 | 0.091 |
| b152 | modern | $8.00 | $2.86 | terra61-medium | $1.00 | 0.00 | 0.039 |
| b153 | modern | $8.25 | $11 | terra61-medium → sol61-low | $6.00 | 0.97 | 0.099 |
| b154 | modern | $6.74 | $5.09 | terra61-medium | $2.00 | 0.15 | 0.040 |
| b155 | modern | $14 | $6.80 | terra61-medium → sol61-low | $3.00 | 0.30 | 0.145 |
| b156 | modern | $14 | $17 | terra61-medium → sol61-low | $9.00 | 1.13 | 0.092 |
| b157 | modern | $14 | $7.24 | terra61-medium | $3.00 | 0.32 | 0.073 |
| b158 | modern | $18 | $30 | terra61-medium → sol61-low → sol62-high | $36 | 14.69 | 0.331 |
| b159 | modern | $13 | $12 | terra61-medium → sol61-low | $6.00 | 0.77 | 0.111 |
| b160 | modern | $14 | $9.54 | terra61-medium → sol61-low | $4.00 | 0.51 | 0.118 |
| b161 | modern | $14 | $11 | sol61-low → terra61-medium | $5.00 | 0.40 | 0.101 |
| b162 | modern | $12 | $6.07 | terra61-medium → sol61-low | $3.00 | 0.43 | 0.114 |
| b163 | modern | $13 | $20 | terra61-medium → sol61-low | $10 | 0.99 | 0.091 |
| b164 | modern | $15 | $7.71 | terra61-medium → sol61-low | $3.00 | 0.44 | 0.101 |
| b165 | modern | $15 | $5.99 | terra61-medium → sol61-low | $2.00 | 0.50 | 0.119 |
| b166 | modern | $20 | $22 | terra61-medium → sol61-low | $6.00 | 10.76 | 0.115 |
| b167 | modern | $13 | $11 | terra61-medium → sol61-low | $5.00 | 0.52 | 0.099 |
| b168 | modern | $11 | $7.42 | terra61-medium → sol61-low | $3.00 | 0.48 | 0.153 |
| b169 | modern | $20 | $22 | terra61-medium → sol61-low | $11 | 1.13 | 0.106 |
| b170 | modern | $12 | $12 | terra61-medium → sol61-low | $6.00 | 0.71 | 0.089 |
| b171 | modern | $17 | $18 | terra61-medium → sol61-low | $9.00 | 1.01 | 0.100 |
| b172 | modern | $16 | $18 | terra61-medium → sol61-low | $9.00 | 0.95 | 0.105 |
| b173 | modern | $14 | $8.96 | terra61-medium → sol61-low | $4.00 | 0.41 | 0.116 |
| b174 | modern | $12 | $8.63 | terra61-medium → sol61-low | $4.00 | 0.47 | 0.087 |
| b175 | modern | $12 | $9.54 | terra61-medium → sol61-low | $4.00 | 0.46 | 0.118 |
| b176 | modern | $12 | $27 | terra61-medium → sol61-low → sol62-high | $13 | 3.94 | 0.434 |
| b177 | modern | $26 | $21 | terra61-medium → sol61-low | $10 | 1.00 | 0.099 |
| b178 | modern | $20 | $30 | sol61-low → terra61-medium → sol62-high | $31 | 9.37 | 0.300 |
| b179 | modern | $25 | $19 | terra61-medium → sol61-low | $10 | 1.31 | 0.100 |
| b180 | modern | $22 | $17 | terra61-medium → sol61-low | $9.00 | 1.06 | 0.117 |
| b181 | modern | $29 | $16 | terra61-medium → sol61-low | $8.00 | 0.81 | 0.137 |
| b182 | modern | $47 | $38 | terra61-medium → sol61-low → sol62-high | $38 | 4.16 | 0.380 |
| b183 | modern | $23 | $15 | terra61-medium → sol61-low | $6.00 | 0.98 | 0.091 |
| b184 | modern | $22 | $11 | terra61-medium → sol61-low | $5.00 | 0.51 | 0.138 |
| b185 | modern | $23 | $8.21 | terra61-medium → sol61-low | $4.00 | 0.39 | 0.091 |
| b186 | modern | $32 | $8.10 | terra61-medium | $3.00 | 0.41 | 0.077 |
| b187 | modern | $45 | $30 | terra61-medium → sol61-low → sol62-high | $13 | 5.71 | 0.399 |
| b188 | modern | $24 | $22 | terra61-medium → sol62-high → sol61-low | $12 | 1.24 | 0.399 |
| b189 | modern | $38 | $34 | terra61-medium → sol61-low → sol62-high | $34 | 6.57 | 0.320 |
| b190 | modern | $35 | $41 | sol61-low → terra61-medium → sol62-high | $57 | 5.18 | 0.384 |
| b191 | modern | $35 | $22 | terra61-medium → sol61-low | $11 | 1.21 | 0.111 |
| b192 | modern | $30 | $14 | terra61-medium → sol61-low | $7.00 | 0.98 | 0.100 |
| b193 | modern | $30 | $25 | terra61-medium → sol61-low → sol62-high | $13 | 2.91 | 0.321 |
| b194 | modern | $22 | $12 | terra61-medium → sol61-low | $6.00 | 0.69 | 0.101 |
| b195 | modern | $28 | $16 | terra61-medium → sol61-low | $7.00 | 0.81 | 0.128 |
| b196 | modern | $39 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.43 | 0.162 |
| b197 | modern | $24 | $18 | terra61-medium → sol61-low | $7.00 | 1.16 | 0.145 |
| b198 | modern | $35 | $18 | terra61-medium → sol61-low | $8.00 | 1.20 | 0.100 |
| b199 | modern | $27 | $11 | terra61-medium → sol61-low | $5.00 | 0.48 | 0.102 |
| b200 | modern | $58 | $48 | terra61-medium → sol61-low → sol62-high | $46 | 4.79 | 0.397 |
| b201 | modern | $72 | $43 | terra61-medium → sol61-low → sol62-high → bookfinder | $43 | 4.45 | 0.405 |
| b202 | modern | $66 | $58 | terra61-medium → sol62-high → sol61-low | $66 | 9.69 | 0.367 |
| b203 | modern | $74 | $13 | sol61-low → terra61-medium | $6.00 | 0.54 | 0.088 |
| b204 | modern | $95 | $38 | terra61-medium → sol61-low → sol62-high | $35 | 5.38 | 0.311 |
| b205 | modern | $56 | $27 | terra61-medium → sol61-low | $12 | 3.96 | 0.091 |
| b206 | modern | $60 | $35 | terra61-medium → sol61-low → sol62-high | $33 | 6.23 | 0.344 |
| b207 | modern | $50 | $16 | terra61-medium → sol61-low | $7.00 | 1.03 | 0.099 |
| b208 | modern | $106 | $52 | terra61-medium → sol62-high → sol61-low | $53 | 4.28 | 0.360 |
| b209 | modern | $240 | $194 | terra61-medium → sol62-high → sol61-low → bookfinder | $197 | 18.03 | 0.557 |
| b210 | pre-1950 | $15 | $19 | terra61-medium → sol61-low | $10 | 0.88 | 0.120 |
| b211 | pre-1950 | $18 | $19 | terra61-medium → sol61-low | $9.00 | 0.71 | 0.100 |
| b212 | pre-1950 | $13 | $16 | terra61-medium → sol61-low | $8.00 | 0.68 | 0.136 |
| b213 | pre-1950 | $11 | $10 | terra61-medium → sol61-low | $5.00 | 0.55 | 0.118 |
| b214 | pre-1950 | $20 | $13 | terra61-medium → sol61-low | $6.00 | 0.56 | 0.090 |
| b215 | pre-1950 | $32 | $34 | terra61-medium → sol62-high → sol61-low | $36 | 3.48 | 0.429 |
| b216 | pre-1950 | $28 | $11 | terra61-medium → sol61-low | $5.00 | 0.39 | 0.101 |
| b217 | pre-1950 | $30 | $13 | terra61-medium → sol61-low | $6.00 | 0.56 | 0.100 |
| b218 | pre-1950 | $40 | $21 | terra61-medium → sol61-low | $10 | 0.95 | 0.102 |
| b219 | pre-1950 | $25 | $9.30 | terra61-medium → sol61-low | $4.00 | 0.33 | 0.145 |
| b220 | pre-1950 | $25 | $16 | terra61-medium → sol61-low | $9.00 | 1.26 | 0.146 |
| b221 | pre-1950 | $40 | $23 | terra61-medium → sol61-low | $11 | 1.14 | 0.138 |
| b222 | pre-1950 | $42 | $23 | terra61-medium → sol61-low | $11 | 1.13 | 0.167 |
| b223 | pre-1950 | $35 | $15 | terra61-medium → sol61-low | $7.00 | 0.57 | 0.118 |
| b224 | pre-1950 | $28 | $9.07 | terra61-medium → sol61-low | $4.00 | 0.37 | 0.100 |
| b225 | pre-1950 | $20 | $13 | terra61-medium → sol61-low | $6.00 | 0.64 | 0.147 |
| b226 | pre-1950 | $30 | $25 | terra61-medium → sol61-low → sol62-high | $13 | 2.62 | 0.522 |
| b227 | pre-1950 | $45 | $32 | terra61-medium → sol61-low → sol62-high | $34 | 4.90 | 0.359 |
| b228 | pre-1950 | $35 | $15 | terra61-medium → sol61-low | $6.00 | 0.73 | 0.176 |
| b229 | pre-1950 | $35 | $10 | terra61-medium → sol61-low | $4.00 | 0.76 | 0.136 |
| b230 | pre-1950 | $25 | $20 | terra61-medium → sol61-low | $10 | 0.86 | 0.111 |
| b231 | pre-1950 | $40 | $30 | terra61-medium → sol61-low → sol62-high | $31 | 7.59 | 0.415 |
| b232 | pre-1950 | $45 | $26 | terra61-medium → sol61-low → sol62-high | $13 | 3.35 | 0.373 |
| b233 | pre-1950 | $45 | $35 | terra61-medium → sol61-low → sol62-high | $34 | 5.00 | 0.353 |
| b234 | pre-1950 | $40 | $21 | terra61-medium → sol61-low → sol62-high | $10 | 0.83 | 0.294 |
| b235 | pre-1950 | $20 | $17 | terra61-medium → sol61-low | $9.00 | 1.20 | 0.138 |
| b236 | pre-1950 | $25 | $24 | terra61-medium → sol61-low → sol62-high | $12 | 1.60 | 0.463 |
| b237 | pre-1950 | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.88 | 0.108 |
| b238 | pre-1950 | $30 | $27 | terra61-medium → sol61-low | $13 | 3.20 | 0.138 |
| b239 | pre-1950 | $25 | $23 | terra61-medium → sol61-low | $10 | 0.99 | 0.120 |
| b240 | pre-1950 | $25 | $19 | terra61-medium → sol61-low | $9.00 | 0.79 | 0.156 |
| b241 | pre-1950 | $62 | $39 | terra61-medium → sol61-low → sol62-high | $40 | 3.41 | 0.398 |
| b242 | pre-1950 | $50 | $22 | terra61-medium → sol61-low | $11 | 0.91 | 0.183 |
| b243 | pre-1950 | $50 | $27 | terra61-medium → sol61-low | $13 | 4.32 | 0.102 |
| b244 | pre-1950 | $50 | $84 | terra61-medium → sol62-high → sol61-low | $97 | 10.72 | 0.578 |
| b245 | pre-1950 | $60 | $22 | terra61-medium → sol61-low | $9.00 | 1.98 | 0.120 |
| b246 | pre-1950 | $75 | $25 | terra61-medium → sol61-low | $13 | 2.36 | 0.248 |
| b247 | pre-1950 | $65 | $49 | terra61-medium → sol62-high → sol61-low | $51 | 4.04 | 0.328 |
| b248 | pre-1950 | $50 | $31 | terra61-medium → sol61-low → sol62-high | $33 | 6.21 | 0.428 |
| b249 | pre-1950 | $55 | $35 | terra61-medium → sol61-low → sol62-high | $35 | 3.75 | 0.316 |
| b250 | pre-1950 | $50 | $30 | terra61-medium → sol61-low → sol62-high | $31 | 8.11 | 0.353 |
