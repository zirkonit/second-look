/**
 * Keep a Google Sheet in step with the record of what was priced: one row
 * per book, the same columns as the CSV export, plus a hidden-by-choice
 * `_row_hash` that says what was last written there.
 *
 * The sheet is an output, not a store. Rows are found by `entry_id`, and
 * columns by their header text, so a volunteer may sort the rows, move the
 * columns, or add columns of their own: the mirror writes only its own cells
 * and leaves every other cell alone. A book's row is rewritten when its
 * record changes, which also undoes a hand edit to one of the mirror's cells.
 * Rows whose `entry_id` the database does not know are left as they are.
 */
import { createHash } from "node:crypto";
import type { Entry } from "../../../packages/shared/src/domain/types.ts";
import { byArrival, COLUMNS, entryRecord, type RecordValue } from "../../api/src/export.ts";

export const HASH_COLUMN = "_row_hash";
export const MIRROR_COLUMNS: readonly string[] = [...COLUMNS, HASH_COLUMN];
const KEY_COLUMN = "entry_id";
const DATE_COLUMN = "added";

type Cell = string | number | null;

export interface MirrorPlan {
  /** Row 1, when it has to be written: the header with the mirror's missing columns added at the right. */
  header: string[] | null;
  /** Existing rows to rewrite, by 1-based row number. */
  updates: Array<{ row: number; cells: Cell[] }>;
  /** New rows, oldest book first. */
  appends: Cell[][];
}

export class ForeignSheetError extends Error {}

/**
 * A value as it is sent with `valueInputOption=USER_ENTERED`. Text gets a
 * leading apostrophe, so that Sheets keeps it as typed: an ISBN does not turn
 * into 9.78E+12, a title of "1984" stays text, and a title that starts with
 * "=" is not run as a formula. The date is sent bare so that it becomes a
 * real date.
 */
function sheetValue(column: string, value: RecordValue): string | number {
  if (value === null) return "";
  if (typeof value === "number") return value;
  return column === DATE_COLUMN ? value : `'${value}`;
}

export function recordHash(record: RecordValue[]): string {
  return createHash("sha256").update(JSON.stringify(record)).digest("hex").slice(0, 16);
}

export function planMirror(grid: string[][], entries: Entry[]): MirrorPlan {
  const liveHeader = (grid[0] ?? []).map((name) => (name ?? "").trim());
  const headerEmpty = liveHeader.every((name) => name === "");
  if (!headerEmpty && !liveHeader.includes(KEY_COLUMN)) {
    // Never write into a sheet that something else owns.
    throw new ForeignSheetError(
      `Row 1 of the sheet has headers but no "${KEY_COLUMN}" column, so it is not this app's sheet. ` +
        "Point SECOND_LOOK_SHEET_ID at an empty sheet or one this app made."
    );
  }

  const header = headerEmpty ? [] : [...liveHeader];
  const missing = MIRROR_COLUMNS.filter((name) => !header.includes(name));
  header.push(...missing);
  const position = new Map(MIRROR_COLUMNS.map((name) => [name, header.indexOf(name)]));
  const width = Math.max(...position.values()) + 1;

  const keyAt = position.get(KEY_COLUMN)!;
  const hashAt = position.get(HASH_COLUMN)!;
  const existing = new Map<string, { row: number; hash: string }>();
  for (let i = 1; i < grid.length; i++) {
    const id = (grid[i]?.[keyAt] ?? "").trim();
    if (id !== "" && !existing.has(id)) existing.set(id, { row: i + 1, hash: grid[i]?.[hashAt] ?? "" });
  }

  const updates: MirrorPlan["updates"] = [];
  const appends: MirrorPlan["appends"] = [];
  for (const entry of byArrival(entries)) {
    const record = entryRecord(entry);
    const hash = recordHash(record);
    const found = existing.get(entry.id);
    if (found && found.hash === hash) continue;

    const cells: Cell[] = new Array(width).fill(null);
    COLUMNS.forEach((name, i) => { cells[position.get(name)!] = sheetValue(name, record[i]!); });
    cells[hashAt] = `'${hash}`;
    if (found) updates.push({ row: found.row, cells });
    else appends.push(cells);
  }

  return { header: missing.length > 0 ? header : null, updates, appends };
}

export function columnLetters(index: number): string {
  let letters = "";
  for (let n = index; n >= 0; n = Math.floor(n / 26) - 1) letters = String.fromCharCode(65 + (n % 26)) + letters;
  return letters;
}

/** A tab name as it goes in A1 notation. */
export function quoteSheet(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
}
