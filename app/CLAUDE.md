# CLAUDE.md

Guidance for coding agents working in this repository. README.md says what the
app is and how a book moves through it; read that first.

## Commands

```bash
corepack pnpm install
corepack pnpm dev                # api + worker + pricer + client in parallel
corepack pnpm dev:api            # API only (port 8787)
corepack pnpm dev:worker
corepack pnpm dev:pricer
corepack pnpm dev:client         # client only (port 5173)
corepack pnpm test               # node --test
corepack pnpm build              # build the client
corepack pnpm check              # tests + build
corepack pnpm start              # everything on one port, serving the built client
corepack pnpm price LIST.csv     # run the policy on a list of books (scripts/price-books.ts --help)
corepack pnpm ios:run            # build and launch on the iOS Simulator
```

One test file: `node --experimental-strip-types --test tests/pricer-cascade.test.ts`

Tests use Node's built-in `node:test` with `node:assert/strict`. Nothing
typechecks: TypeScript is stripped at run time, and Vite does not check types.

## Things that are easy to get wrong

- **The policy file and the prompts go together.** `packages/policy/policy.json`
  holds bias corrections fitted to the figures that the prompts in
  `apps/pricer/src/sources` produce. Do not reword those prompts, change the
  models or efforts, or switch which BookFinder figure is used, without
  refitting in `../policy` and re-exporting. The appraisers' "Publisher:"
  line is the one addition made without a refit: it was tested first on 30
  books (`../bench/publisher_test.py`, `../policy/publisher_compare.py`) and
  did not shift the figures. BookFinder is not told the publisher.
- **`policy.ts` mirrors Python.** It reimplements `posterior()`, `replay()` and
  `price()` from `../policy/em_cascade.py`. `tests/policy-parity.test.ts` must
  keep passing against `fixtures.json`; regenerate both files together. The
  policy in use is the timed one (FOPAL prices, error + API + 0.1¢ a second,
  sources asked in batches): `uv run ../policy/timed_policy.py --app F-par`.
  `uv run ../policy/export_policy.py` writes the earlier one-at-a-time policy.
- **A step may ask several sources at once.** With `batches` in the policy
  file, `policy.next()` returns `tiers`; the cascade asks those appraisers
  concurrently, and when the step includes BookFinder, while its batch run is
  under way. Answers are recorded before failures so that a back-off survives.
- **An outage is not an answer.** A failed call backs off and is retried on a
  later pass (`retryDelayMs`); a source is recorded as having said nothing only
  after `MAX_FAILURES`. A book for which no source returned a figure gets no
  price (`status: "unpriced"`), never one from the prior alone.
- **A book is priced only once it is identified:** not under review, and its
  `identifier_enrich` job finished (an ISBN found there changes the segment).
  A book with no title is never priced, so once its pages are read the phone
  shows it as needing review whether or not the reader flagged it
  (`standingOf` in `verdict.ts`).
- **What the sources were told is part of the state.** `CascadeState.book`
  records the description (title, author, year, publisher, ISBN, LCCN,
  signed) the answers are about. If the entry no longer matches it, the cascade starts
  again and drops an answer that was in flight. Anything new that goes into
  a prompt must go into `toldAbout()` too.
- **BookFinder is not asked about a signed copy.** That is a rule in
  `cascade.ts`, recorded as a step with `skipped: true`, which the policy
  reads as "returned nothing". The appraisers get the benchmark's line
  "Notes: Signed copy".
- **Sign-in is one shared code.** With `ACCESS_CODE` set, every route but
  `/health`, `/v1/access`, `/v1/sign-in` and the static client needs the
  token derived from it (`apps/api/src/access.ts`). The client sends it as a
  bearer header; photographs are shown from the phone's own copy, never
  fetched by an `<img>` tag, which could not carry the header.
- **Entry merges have precedence:** manual lock > printed page > catalogue >
  heuristic. Background jobs never overwrite a locked field. The pricer writes
  prices at `heuristic`.
- **Jobs are versioned.** A job carries the entry version it was queued for;
  a stale one is discarded and requeued, not applied.
- **A book's times come from two clocks.** `finalizedAt` (the book was
  closed) and `firstPhotoAt` (its first photograph was saved) are the
  phone's; the server copy's `createdAt` is when the book arrived. On the
  phone `createdAt` is the first photograph. A phone reports that moment
  with the book, and once on start for books an older client uploaded
  (`capture-times.ts`, `POST /v1/bundles/capture-times`).
- **Capture is local-first.** The client saves photographs and bundle state
  locally before the UI acknowledges them; nothing on the shutter path waits
  on the network.

## Names worth knowing

The last pipeline stage is the job `file_entry`; an entry it has filed has
`status: "filed"`, and the phone's copy of the book (`CaptureBundle`) then
has `status: "filed"` too and may be purged. `SECOND_LOOK_DATA` names the
directory that holds `second-look.sqlite` and `storage/`; tests and trial
runs point it at a scratch directory. The browser keeps its books in an
IndexedDB database named `second-look` and its sign-in token in
`localStorage` under `second-look.token`. The iOS bundle id is
`app.secondlook.capture`.
