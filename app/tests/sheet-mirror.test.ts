import assert from "node:assert/strict";
import test from "node:test";
import { COLUMNS, entryRecord } from "../apps/api/src/export.ts";
import { ForeignSheetError, HASH_COLUMN, MIRROR_COLUMNS, planMirror, recordHash } from "../apps/sheets/src/mirror.ts";
import { createEntryFromBundle } from "../packages/shared/src/domain/merge.ts";
import type { Entry } from "../packages/shared/src/domain/types.ts";

function book(id: string, createdAt: string, title: string): Entry {
  const entry = createEntryFromBundle(`b-${id}`, id, createdAt);
  entry.title = title;
  entry.isbn13 = "9780140449136";
  return entry;
}

const at = (name: string): number => MIRROR_COLUMNS.indexOf(name);

test("an empty sheet gets the header and one row per book, oldest first", () => {
  const plan = planMirror([], [book("e2", "2026-12-05T10:00:00.000Z", "1984"), book("e1", "2026-12-04T10:00:00.000Z", "=SUM(A1)")]);
  assert.deepEqual(plan.header, [...MIRROR_COLUMNS]);
  assert.equal(plan.updates.length, 0);
  assert.equal(plan.appends.length, 2);
  const [first, second] = plan.appends;
  assert.equal(first![at("entry_id")], "'e1");
  assert.equal(second![at("entry_id")], "'e2");
  // The date goes bare, so Sheets makes it a date; text is kept as typed.
  assert.equal(first![at("added")], "2026-12-04");
  assert.equal(first![at("title")], "'=SUM(A1)");
  assert.equal(second![at("title")], "'1984");
  assert.equal(first![at("isbn")], "'9780140449136");
  assert.equal(first![at("price")], "");
});

test("a row whose hash matches is left alone, and a changed book is rewritten in place", () => {
  const same = book("e1", "2026-12-04T10:00:00.000Z", "Same");
  const changed = book("e2", "2026-12-04T11:00:00.000Z", "Changed");
  const header = [...MIRROR_COLUMNS];
  const row = (entry: Entry, hash: string): string[] => {
    const cells = new Array(header.length).fill("");
    cells[at("entry_id")] = entry.id;
    cells[at(HASH_COLUMN)] = hash;
    return cells;
  };
  const grid = [header, row(same, recordHash(entryRecord(same))), ["", ""], row(changed, "stale")];
  const plan = planMirror(grid, [same, changed]);
  assert.equal(plan.header, null);
  assert.equal(plan.appends.length, 0);
  assert.deepEqual(plan.updates.map((u) => u.row), [4]);
  assert.equal(plan.updates[0]!.cells[at("title")], "'Changed");
});

test("columns are found by header, and a volunteer's own columns are never written", () => {
  // The volunteer put "Notes" first, moved entry_id to the front, and has no _row_hash yet.
  const header = ["Notes", "entry_id", ...COLUMNS.filter((c) => c !== "entry_id")];
  const entry = book("e1", "2026-12-04T10:00:00.000Z", "Moved");
  const grid = [header, ["keep me", "e1"]];
  const plan = planMirror(grid, [entry]);
  assert.deepEqual(plan.header, [...header, HASH_COLUMN]);
  const cells = plan.updates[0]!.cells;
  assert.equal(plan.updates[0]!.row, 2);
  assert.equal(cells[0], null, "the volunteer's column is skipped");
  assert.equal(cells[1], "'e1");
  assert.equal(cells[header.indexOf("title")], "'Moved");
  assert.match(String(cells[header.length]), /^'[0-9a-f]{16}$/);
});

test("a sheet with someone else's headers is refused", () => {
  assert.throws(() => planMirror([["ISBN/ISSN", "Book Name", "_entry_id"]], [book("e1", "2026-12-04T10:00:00.000Z", "x")]), ForeignSheetError);
});
