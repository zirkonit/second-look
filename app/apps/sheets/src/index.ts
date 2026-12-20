/**
 * Mirror every book into a Google Sheet (see mirror.ts). Optional: without
 * SECOND_LOOK_SHEET_ID and the service account's two settings this service
 * says so once and waits, and the CSV export remains the only record.
 */
import { SqliteStore } from "../../../packages/db/src/sqlite-store.ts";
import { createSheetsApi, type SheetsApi } from "./google.ts";
import { columnLetters, ForeignSheetError, planMirror, quoteSheet } from "./mirror.ts";

const INTERVAL_MS = parseInt(process.env.SHEET_SYNC_INTERVAL_MS ?? "20000", 10);
/** Read the sheet again this often even when no book changed, to repair hand edits and deleted rows. */
const FULL_CHECK_MS = 10 * 60_000;
const MAX_BACKOFF_MS = 10 * 60_000;

const spreadsheetId = process.env.SECOND_LOOK_SHEET_ID?.trim();
const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL?.trim();
const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY;

let stopping = false;
process.on("SIGINT", () => { stopping = true; });
process.on("SIGTERM", () => { stopping = true; });

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

/** One pass: read the sheet, write what differs. Returns the number of rows written. */
export async function mirrorOnce(api: SheetsApi, tab: string, store: SqliteStore): Promise<number> {
  const entries = await store.listEntriesSince("1970-01-01T00:00:00.000Z");
  const grid = await api.read(`${quoteSheet(tab)}!A:ZZ`);
  const plan = planMirror(grid, entries);
  const data: Array<{ range: string; values: Array<Array<string | number | null>> }> = [];
  if (plan.header) {
    data.push({ range: `${quoteSheet(tab)}!A1:${columnLetters(plan.header.length - 1)}1`, values: [plan.header] });
  }
  for (const { row, cells } of plan.updates) {
    data.push({ range: `${quoteSheet(tab)}!A${row}:${columnLetters(cells.length - 1)}${row}`, values: [cells] });
  }
  await api.write(data);
  await api.append(`${quoteSheet(tab)}!A1`, plan.appends);
  return plan.updates.length + plan.appends.length;
}

async function main(): Promise<void> {
  if (!spreadsheetId || !clientEmail || !privateKey) {
    console.log("[sheets] Google Sheet: off (set SECOND_LOOK_SHEET_ID, GOOGLE_SHEETS_CLIENT_EMAIL and GOOGLE_SHEETS_PRIVATE_KEY to turn it on).");
    // Stay up, so that a supervisor does not restart this service in a loop.
    while (!stopping) await sleep(1000);
    return;
  }

  const store = new SqliteStore();
  const api = createSheetsApi({ spreadsheetId, clientEmail, privateKey });
  let tab: string | null = process.env.SECOND_LOOK_SHEET_TAB?.trim() || null;
  let lastSeen = "";
  let lastCheck = 0;
  let backoff = INTERVAL_MS;

  while (!stopping) {
    try {
      // Cheap test for "anything new": the newest change and the number of books.
      const entries = await store.listEntriesSince("1970-01-01T00:00:00.000Z");
      const seen = `${entries.length}:${entries.at(-1)?.updatedAt ?? ""}`;
      if (seen !== lastSeen || Date.now() - lastCheck > FULL_CHECK_MS) {
        tab ??= await api.firstSheetTitle();
        const written = await mirrorOnce(api, tab, store);
        if (written > 0 || lastCheck === 0) {
          console.log(`[sheets] ${written} row(s) written to "${tab}" (${entries.length} books)`);
        }
        lastSeen = seen;
        lastCheck = Date.now();
      }
      backoff = INTERVAL_MS;
      await sleep(INTERVAL_MS);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (error instanceof ForeignSheetError) {
        console.error(`[sheets] ${message} Not writing.`);
        backoff = MAX_BACKOFF_MS;
      } else {
        backoff = Math.min(backoff * 2, MAX_BACKOFF_MS);
        console.error(`[sheets] ${message}; trying again in ${Math.round(backoff / 1000)} s`);
      }
      await sleep(backoff);
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("Second Look sheet mirror running.");
  void main();
}
