# Second Look

A pricing assistant for the volunteers of the Friends of the Palo Alto Library
(FOPAL). A volunteer photographs a donated book twice. Second Look reads the
pages, decides how much research that book deserves, and answers with a shelf
price to pencil in, or with "set aside" when the book is worth $30 or more.

The pricing is the policy learned in `../policy`; this folder is the app
that runs it.

## How a book moves through it

1. **Capture** (`apps/client`). Two photographs, usually the title page and the
   copyright page. They are saved on the phone first and uploaded when there
   is a signal, so the shutter never waits on the network. If the copy is
   signed by its author, the volunteer says so with one tap: nothing on the
   two pages would show it.
2. **Read** (`apps/worker`, `metadata_extract`). A vision model reads title,
   author, publisher, year, ISBN and LCCN, with a confidence for each field.
   A low-confidence reading waits for a volunteer to check it.
3. **Look up** (`identifier_enrich`). Public catalogues fill in identifiers
   the pages did not show.
4. **Price** (`apps/pricer`). The learned policy runs. It can ask four
   sources:

   | source | what it is | about |
   |---|---|---|
   | Terra 6.1 | GPT-6.1 Terra, medium effort, web search | 5¢ |
   | Sol 6.1 | GPT-6.1 Sol, low effort, web search | 6¢ |
   | Sol 6.2 | GPT-6.2 Sol, high effort, web search | 26¢ |
   | BookFinder | a browser agent reading BookFinder's listings | 7¢, minutes |

   After each answer the policy either stops or names the next source. Most
   books stop after one or two cheap calls. BookFinder is slow, so books that
   need it wait and go together in one run.

   A signed copy is described to the appraisers with the benchmark's own
   line, "Notes: Signed copy". BookFinder is not asked about it: it lists
   ordinary copies, and for the six signed books of the benchmark that it
   found it returned 5% to 41% of what the appraisers said. That is a rule in
   `cascade.ts`, not something the policy learned.
5. **Verdict.** Under $30 of value: half the value in whole dollars, at least
   $1. From $30: set aside, with the value. If no source returned any figure,
   the book gets no price and is marked for a person to decide.

The app shows each book's verdict, the value and its likely range, what each
source said and why, and what the calls cost. A volunteer can correct any
field the appraisers were given, or mark the copy signed, and the book is
priced again; a correction that arrives while a book is being priced restarts
it, so answers about two different descriptions are never mixed. The "CSV"
button (`GET /v1/export.csv`) downloads the whole record as a spreadsheet.
If a Google Sheet is configured, `apps/sheets` keeps the same record there,
one row per book, rewritten within about 20 seconds of any change.

## The policy

`packages/policy/policy.json` is written by `../policy/export_policy.py` from
the model fitted on 250 books: for each kind of book (with an ISBN; without
one and printed since 1950; before 1950) a prior over value, each source's bias
and spread, BookFinder's gap model, and the action table of the stopping
problem. `packages/policy/src/policy.ts` evaluates it.

`tests/policy-parity.test.ts` replays all 250 panel books through the
TypeScript code and requires the same path and price as the Python replay
(`packages/policy/fixtures.json`). To ship a refitted policy:

    cd ../policy && uv run export_policy.py
    cd ../app && corepack pnpm test

The sources are asked in the words the benchmark used
(`apps/pricer/src/sources`). The policy's corrections for each source's bias
only hold for those prompts: change the wording, and refit. The appraisers
are told one thing the benchmark did not have, the publisher, on a line
after the title. Thirty books priced with and without that line came out
0.98 ± 0.02 times as large with it, so the corrections were kept.

## Running it

Node 22.9 or later (it runs TypeScript directly) and pnpm through corepack.

    corepack pnpm install
    cp .env.example .env        # then fill in the keys
    corepack pnpm dev           # API :8787, worker, pricer, client :5173
    corepack pnpm test

Open `http://localhost:5173` on a phone on the same network, or in a narrow
browser window. `corepack pnpm ios:run` builds the same client into an iOS
shell with the native camera and launches it in the Simulator, where it
talks to the API on the same Mac. For a real phone, build the shell with
`VITE_API_URL` set to the hosted address.

Without `OPENAI_API_KEY` the worker falls back to a stub reader and the pricer
refuses to start. Without `BROWSER_USE_API_KEY` BookFinder counts as finding
nothing and the policy carries on without it.

Data lives in `.data/`: `second-look.sqlite` and the uploaded photographs.
`SECOND_LOOK_DATA=/some/dir` points every service at another directory.

## Pricing a list

Books that come as catalogue fields and not as photographs (a spreadsheet,
one book on the command line) go through the same cascade:

    corepack pnpm price books.csv --limit 5
    corepack pnpm price --title "The Egyptians" --author "Cyril Aldred" --year 1984 --lccn 83-50637
    corepack pnpm price books.csv --bookfinder-only

The list needs a `title` column and may have `book_id`, `author`, `year`,
`publisher`, `isbn`, `lccn` and `signed`; no other column is read. Each settled book
becomes one JSON line in `books.results.jsonl`: the verdict, the price, the
value and its range, and what each source said. A run that is stopped
resumes with the same command. `scripts/price-books.ts --help` lists the
options.

## Hosting it

    corepack pnpm build && corepack pnpm start

runs everything on one port: the API also serves the built client, so one
address behind one TLS certificate is the whole app. Set `ACCESS_CODE` and
every phone is asked for it once; without it the API is open, which is only
right on your own machine. `deploy/README.md` has the steps for a small Linux
machine with systemd and Caddy.

## Layout

    apps/client     React + Vite; Capacitor wraps it for iOS
    apps/api        bare Node HTTP server: sign-in, uploads, entries, export
    apps/worker     job queue: read the pages, look up identifiers, file
    apps/pricer     the cascade (cascade.ts) and its sources
    apps/sheets     optional mirror of the record into a Google Sheet
    packages/policy the exported policy, its evaluator, shared state types
    packages/shared domain types, entry merge rules, schemas
    packages/db     SQLite store and job queue
    packages/prompts the page-reading prompt
    scripts         start.ts (all services as one), price-books.ts (a list
                    of books through the policy), the iOS simulator run
    deploy          systemd unit, Caddyfile, hosting steps
    tests           node:test, no framework

## Known gaps

- "Signed" is one flag. An inscription by someone else, a numbered copy or
  a notable previous owner cannot be recorded, and the page reader does not
  look for signatures: a volunteer has to say.
- Sign-in is one shared code. There are no accounts, so the record does not
  say who priced a book.
- BookFinder answers in minutes. A book that needs it shows as waiting.
- Each phone shows the books photographed on it. The whole record is the
  CSV export, or the Google Sheet if one is configured.
