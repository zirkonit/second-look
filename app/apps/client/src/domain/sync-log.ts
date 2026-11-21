export interface SyncLogEntry {
  ts: number;
  event: string;
  detail?: string;
  durationMs?: number;
}

const MAX_ENTRIES = 200;

export class SyncLog {
  readonly #entries: SyncLogEntry[] = [];

  add(event: string, detail?: string, durationMs?: number): void {
    this.#entries.push({ ts: Date.now(), event, detail, durationMs });
    if (this.#entries.length > MAX_ENTRIES) {
      this.#entries.splice(0, this.#entries.length - MAX_ENTRIES);
    }
  }

  /** Most recent first. */
  entries(): readonly SyncLogEntry[] {
    return this.#entries.slice().reverse();
  }

  format(): string {
    return this.entries()
      .map((e) => {
        const t = new Date(e.ts).toLocaleTimeString("en-GB", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
        const dur = e.durationMs != null ? ` (${e.durationMs}ms)` : "";
        const det = e.detail ? ` ${e.detail}` : "";
        return `${t} ${e.event}${det}${dur}`;
      })
      .join("\n");
  }
}
