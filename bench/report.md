# Appraisal-tier cost benchmark

10 books, stratified by price band; weights project to 1448 books.
Cost = tokens at list price + $0.01 per web search call (OpenAI: every web_search_call, including page opens; an upper bound).
BookFinder rows: one Browser Use batch each, its totalCostUsd split evenly over the books in it, priced or not; `done` counts books priced. bookfinder-bu holds all ten books; bookfinder-bu-routed holds the seven a fixed routing would send to BookFinder (an ISBN or published after 1950). Minutes are batch wall time divided by batch size.

| tier | model | effort | done | mean $/book | median | max | weighted $/book | projected $ for 1448 books | mean min/book | searches/book | out tok/book |
|---|---|---|---|---|---|---|---|---|---|---|---|
| bookfinder-bu | minimax-m3 | - | 6/10 | 0.0716 | 0.0716 | 0.0716 | 0.0716 | 104 | 1.5 | 0.0 | 8,697 |
| bookfinder-bu-routed | minimax-m3 | - | 7/7 | 0.0673 | 0.0673 | 0.0673 | 0.0673 | 97 | 2.1 | 0.0 | 9,514 |
| luna6-low | gpt-6-luna | low | 10/10 | 0.0239 | 0.0218 | 0.0326 | 0.0238 | 34 | 0.2 | 2.2 | 526 |
| luna6-medium | gpt-6-luna | medium | 10/10 | 0.0319 | 0.0328 | 0.0548 | 0.0295 | 43 | 0.4 | 2.9 | 992 |
| haiku55-low | claude-haiku-5-5 | low | 10/10 | 0.0218 | 0.0227 | 0.0349 | 0.0204 | 29 | 0.1 | 1.9 | 903 |
| terra61-low | gpt-6.1-terra | low | 10/10 | 0.0229 | 0.0205 | 0.0399 | 0.0219 | 32 | 0.3 | 1.1 | 399 |
| sol61-low | gpt-6.1-sol | low | 10/10 | 0.0655 | 0.0598 | 0.1351 | 0.0601 | 87 | 0.4 | 2.4 | 630 |
| terra61-medium | gpt-6.1-terra | medium | 10/10 | 0.0543 | 0.0417 | 0.1109 | 0.0454 | 66 | 0.4 | 2.8 | 661 |
| sol62-low | gpt-6.2-sol | low | 10/10 | 0.0530 | 0.0468 | 0.0906 | 0.0495 | 72 | 0.3 | 2.4 | 562 |
| terra61-high | gpt-6.1-terra | high | 10/10 | 0.0882 | 0.0811 | 0.1850 | 0.0773 | 112 | 0.6 | 4.5 | 1,165 |
| sol61-medium | gpt-6.1-sol | medium | 10/10 | 0.1232 | 0.1073 | 0.2135 | 0.1064 | 154 | 0.5 | 4.3 | 998 |
| sol62-medium | gpt-6.2-sol | medium | 10/10 | 0.1413 | 0.1340 | 0.2011 | 0.1245 | 180 | 0.6 | 5.4 | 1,219 |
| sol62-high | gpt-6.2-sol | high | 10/10 | 0.2527 | 0.2544 | 0.3231 | 0.2313 | 335 | 1.0 | 9.3 | 2,227 |
| sol62-xhigh | gpt-6.2-sol | xhigh | 10/10 | 0.4285 | 0.4129 | 0.5978 | 0.4114 | 596 | 1.8 | 15.3 | 4,470 |
| sol62-max | gpt-6.2-sol | max | 10/10 | 0.5655 | 0.5217 | 0.7256 | 0.5360 | 776 | 3.1 | 18.8 | 8,050 |
| astra62-high | gpt-6.2-astra | high | 10/10 | 0.4932 | 0.4566 | 0.6714 | 0.4456 | 645 | 0.9 | 6.8 | 1,332 |
| astra62-xhigh | gpt-6.2-astra | xhigh | 10/10 | 0.7553 | 0.7054 | 1.0846 | 0.7038 | 1,019 | 1.5 | 9.7 | 2,323 |
| astra62-max | gpt-6.2-astra | max | 10/10 | 2.2232 | 1.8618 | 5.5603 | 2.1014 | 3,043 | 5.6 | 24.7 | 8,922 |
| fable52-high | claude-fable-5-2 | high | 10/10 | 1.1252 | 0.8590 | 2.8502 | 0.7685 | 1,113 | 0.7 | 12.5 | 2,780 |
| fable52-xhigh | claude-fable-5-2 | xhigh | 10/10 | 3.3623 | 2.3541 | 10.3697 | 2.0264 | 2,934 | 1.6 | 28.6 | 6,086 |
| fable52-max | claude-fable-5-2 | max | 2/10 | 14.0495 | 14.0495 | 16.6341 | 14.0495 | 20,344 | 3.4 | 64.0 | 17,074 |

## Agreement with the books.csv reference price (not ground truth)

| tier | median abs log2(est/ref) | within 2x of ref |
|---|---|---|
| bookfinder-bu | 0.78 | 3/6 |
| bookfinder-bu-routed | 0.56 | 4/7 |
| luna6-low | 0.46 | 7/10 |
| luna6-medium | 0.44 | 9/10 |
| haiku55-low | 0.94 | 5/10 |
| terra61-low | 0.60 | 7/10 |
| sol61-low | 0.23 | 9/10 |
| terra61-medium | 0.49 | 9/10 |
| sol62-low | 0.33 | 10/10 |
| terra61-high | 0.37 | 10/10 |
| sol61-medium | 0.32 | 9/10 |
| sol62-medium | 0.35 | 9/10 |
| sol62-high | 0.30 | 9/10 |
| sol62-xhigh | 0.35 | 9/10 |
| sol62-max | 0.32 | 9/10 |
| astra62-high | 0.30 | 9/10 |
| astra62-xhigh | 0.30 | 9/10 |
| astra62-max | 0.32 | 8/10 |
| fable52-high | 0.53 | 8/10 |
| fable52-xhigh | 0.48 | 10/10 |
| fable52-max | 0.61 | 2/2 |

## Recorded spend (every attempt, including failures)

- anthropic: $73.19
- browser-use: $1.19
- openai: $53.58
- Not recorded: OpenAI jobs whose poll connection dropped before the pending-id fix, Claude runs cut off when the credit ran out, and four Fable xhigh runs abandoned when the process was stopped to drop Fable max.

## Dropped tiers

- fable52-max: stopped after two books (b02 $16.63, b03 $11.46): about 94% of the cost was re-read search and fetch input, and the estimates matched far cheaper tiers.

## Unfinished runs

- b06 bookfinder-bu: error Run 4f10970e-3a3a-42a7-8073-fc978990f73a did not complete within 900000ms
- b08 bookfinder-bu: error Run 4f10970e-3a3a-42a7-8073-fc978990f73a did not complete within 900000ms
- b09 bookfinder-bu: error Run 4f10970e-3a3a-42a7-8073-fc978990f73a did not complete within 900000ms
- b10 bookfinder-bu: error Run 4f10970e-3a3a-42a7-8073-fc978990f73a did not complete within 900000ms
