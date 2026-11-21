import type { SyncLog, SyncLogEntry } from "../domain/sync-log.ts";

interface SyncLogOverlayProps {
  log: SyncLog;
  onClose: () => void;
}

const EVENT_COLOR: Record<string, string> = {
  done: "#4a4",
  start: "#888",
  step: "#6af",
  retry: "#da3",
  dead: "#d44",
  wait: "#da3"
};

function formatEntry(e: SyncLogEntry): string {
  const t = new Date(e.ts).toLocaleTimeString("en-GB", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const dur = e.durationMs != null ? ` ${e.durationMs}ms` : "";
  const det = e.detail ? ` ${e.detail}` : "";
  return `${t} ${e.event}${det}${dur}`;
}

export function SyncLogOverlay({ log, onClose }: SyncLogOverlayProps) {
  const entries = log.entries();
  return (
    <div className="sync-log-overlay" onClick={onClose}>
      <div className="sync-log-overlay__panel" onClick={(e) => e.stopPropagation()}>
        <div className="sync-log-overlay__header">
          <span>Sync log ({entries.length})</span>
          <button className="sync-log-overlay__close" onClick={onClose} type="button">X</button>
        </div>
        <div className="sync-log-overlay__body">
          {entries.length === 0 ? (
            <div className="sync-log-overlay__empty">No events yet</div>
          ) : (
            entries.map((e, i) => (
              <div key={i} className="sync-log-overlay__row" style={{ color: EVENT_COLOR[e.event] ?? "#aaa" }}>
                {formatEntry(e)}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
