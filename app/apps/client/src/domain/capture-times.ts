import type { LocalPersistence } from "./local-store.ts";
import type { CaptureTimesApi } from "./remote-api.ts";

/** Where the browser notes which books' times the server has confirmed. */
const REPORTED_KEY = "second-look.capture-times-reported";

/** The two calls of `localStorage` this needs; a test passes its own. */
export interface ReportedStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function readReported(store: ReportedStore | null): Set<string> {
  try {
    const parsed: unknown = JSON.parse(store?.getItem(REPORTED_KEY) ?? "[]");
    return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : []);
  } catch {
    return new Set(); // unreadable: report again, the server keeps what it has
  }
}

function browserStore(): ReportedStore | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null; // private mode
  }
}

/**
 * A book now tells the server when its first photograph was taken as it is
 * uploaded. Books sent by an earlier version of the app never did, but the
 * phone still holds that moment for each of them. On start the phone reports
 * the ones the server has not confirmed, once per book, and returns how many
 * the server stored. It reads the phone's record and changes none of it.
 */
export async function reportCaptureTimes(
  persistence: LocalPersistence,
  api: CaptureTimesApi,
  store: ReportedStore | null = browserStore()
): Promise<number> {
  const reported = readReported(store);
  const pending = (await persistence.listBundles())
    .filter((bundle) => bundle.status !== "draft" && bundle.finalizedAt !== null && !reported.has(bundle.id))
    .map((bundle) => ({ bundleId: bundle.id, firstPhotoAt: bundle.createdAt }));
  if (pending.length === 0) return 0;

  let stored = 0;
  for (let from = 0; from < pending.length; from += 500) {
    const reply = await api.reportCaptureTimes(pending.slice(from, from + 500));
    stored += reply.recorded.length;
    // A skipped book has not reached the server yet; it is offered again next time.
    for (const id of [...reply.recorded, ...reply.alreadyHad]) reported.add(id);
    try {
      store?.setItem(REPORTED_KEY, JSON.stringify([...reported]));
    } catch {
      // Storage full or closed: the same books are reported again next time.
    }
  }
  return stored;
}
