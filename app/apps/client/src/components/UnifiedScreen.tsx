import { useCallback, useEffect, useRef, useState, type TouchEvent as ReactTouchEvent } from "react";
import type { LibraryConfig } from "../../../../packages/shared/src/domain/libraries.ts";
import type { CaptureBundle, Entry } from "../../../../packages/shared/src/domain/types.ts";
import type { CaptureCoordinator } from "../domain/capture-store.ts";
import type { Snapshot } from "../domain/local-store.ts";
import type { RemoteSyncApi, ReviewApi } from "../domain/remote-api.ts";
import { resolveSelectedBundle } from "../domain/selected-bundle.ts";
import type { ForegroundSyncEngine } from "../domain/sync-core.ts";
import { standingBadge, standingOf, untitled, type Standing } from "../domain/verdict.ts";
import { CaptureControls } from "./CaptureControls.tsx";
import { EntryDetail } from "./EntryDetail.tsx";
import { SyncLogOverlay } from "./SyncLogOverlay.tsx";

interface UnifiedScreenProps {
  coordinator: CaptureCoordinator;
  syncEngine: ForegroundSyncEngine;
  remoteApi: RemoteSyncApi & ReviewApi & { baseUrl: string; fetchEntry(id: string): Promise<Entry>; exportCsv(): Promise<Blob> };
  onRefresh: () => Promise<void>;
  snapshot: Snapshot;
  library: LibraryConfig;
}

interface CachedEntry {
  title: string | null;
  author: string | null;
  standing: Standing;
  fetchedAt: number;
}

/** A book whose standing can still change is re-read from the server this often. */
const REFETCH_MS = 4000;

function settled(standing: Standing): boolean {
  return standing.kind === "shelf" || standing.kind === "set_aside" || standing.kind === "unpriced" || standing.kind === "failed";
}

export function UnifiedScreen({ coordinator, syncEngine, remoteApi, onRefresh, snapshot, library }: UnifiedScreenProps) {
  const [selectedBundleId, setSelectedBundleId] = useState<string | null>(null);
  const [showSyncLog, setShowSyncLog] = useState(false);
  const entryCache = useRef(new Map<string, CachedEntry>());
  const thumbCache = useRef(new Map<string, string>());
  const fetchingRef = useRef(new Set<string>());
  const thumbFetchingRef = useRef(new Set<string>());
  const [, bump] = useState(0);
  const selectedBundle = resolveSelectedBundle(snapshot, selectedBundleId);

  const fetchEntry = useCallback(async (entryId: string) => {
    if (fetchingRef.current.has(entryId) || fetchingRef.current.size >= 3) return;
    fetchingRef.current.add(entryId);
    try {
      const entry = await remoteApi.fetchEntry(entryId);
      entryCache.current.set(entryId, {
        title: entry.title,
        author: entry.authorDisplay,
        standing: standingOf(entry),
        fetchedAt: Date.now()
      });
      bump((n) => n + 1);
    } catch {
      // non-critical — row will show bundle ID prefix instead
    } finally {
      fetchingRef.current.delete(entryId);
    }
  }, [remoteApi]);

  // Load local thumbnails for feed rows
  const loadLocalThumb = useCallback(async (bundleId: string) => {
    if (thumbCache.current.has(bundleId) || thumbFetchingRef.current.has(bundleId)) return;
    thumbFetchingRef.current.add(bundleId);
    try {
      const images = await coordinator.loadBundleImages(bundleId);
      const first = images[0];
      if (!first) return;
      const bytes = await coordinator.readImageBytes(first.localUri);
      const blob = new Blob([bytes], { type: first.mimeType });
      const url = URL.createObjectURL(blob);
      thumbCache.current.set(bundleId, url);
      bump((n) => n + 1);
    } catch {
      // no local bytes available
    } finally {
      thumbFetchingRef.current.delete(bundleId);
    }
  }, [coordinator]);

  // Fetch entries and thumbnails for the visible books, and keep re-reading
  // the ones still being read or priced. The snapshot refreshes every 1.5 s,
  // which is what drives this.
  useEffect(() => {
    const now = Date.now();
    for (const bundle of snapshot.recentBundles) {
      if (bundle.remoteEntryId) {
        const cached = entryCache.current.get(bundle.remoteEntryId);
        if (!cached || (!settled(cached.standing) && now - cached.fetchedAt >= REFETCH_MS)) {
          void fetchEntry(bundle.remoteEntryId);
        }
      }
      if (!thumbCache.current.has(bundle.id)) {
        void loadLocalThumb(bundle.id);
      }
    }
  }, [snapshot, fetchEntry, loadLocalThumb]);

  async function handleRetry(e: React.MouseEvent, bundleId: string): Promise<void> {
    e.stopPropagation();
    await syncEngine.retryBundle(bundleId);
    await onRefresh();
  }

  const [exporting, setExporting] = useState(false);
  /** Download the whole record as a CSV file. */
  async function handleExport(): Promise<void> {
    if (exporting) return;
    setExporting(true);
    try {
      const url = URL.createObjectURL(await remoteApi.exportCsv());
      const link = document.createElement("a");
      link.href = url;
      link.download = `second-look-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
    }
  }

  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function handlePurgeDown(): void {
    longPressTimer.current = setTimeout(() => {
      if (confirm("Purge all local data? This cannot be undone.")) {
        void coordinator.purgeAll().then(() => {
          entryCache.current.clear();
          thumbCache.current.clear();
          void onRefresh();
        });
      }
    }, 1500);
  }
  function handlePurgeUp(): void {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }

  // Pull-to-refresh
  const feedRef = useRef<HTMLDivElement>(null);
  const pullStartY = useRef<number | null>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const PULL_THRESHOLD = 64;

  function handleTouchStart(e: ReactTouchEvent): void {
    if (refreshing) return;
    const el = feedRef.current;
    if (el && el.scrollTop <= 0) {
      pullStartY.current = e.touches[0]!.clientY;
    } else {
      pullStartY.current = null;
    }
  }

  function handleTouchMove(e: ReactTouchEvent): void {
    if (pullStartY.current === null || refreshing) return;
    const dy = e.touches[0]!.clientY - pullStartY.current;
    if (dy > 0) {
      setPullDistance(Math.min(dy * 0.5, PULL_THRESHOLD * 1.5));
    } else {
      setPullDistance(0);
      pullStartY.current = null;
    }
  }

  function handleTouchEnd(): void {
    if (pullStartY.current === null) return;
    pullStartY.current = null;
    if (pullDistance >= PULL_THRESHOLD && !refreshing) {
      setRefreshing(true);
      setPullDistance(PULL_THRESHOLD * 0.6);
      entryCache.current.clear();
      void onRefresh().finally(() => {
        setRefreshing(false);
        setPullDistance(0);
      });
    } else {
      setPullDistance(0);
    }
  }

  const { stats } = snapshot;
  const standings = snapshot.recentBundles.map((bundle) =>
    bundle.remoteEntryId ? entryCache.current.get(bundle.remoteEntryId)?.standing : undefined
  );
  const priced = standings.filter((s) => s?.kind === "shelf").length;
  const setAside = standings.filter((s) => s?.kind === "set_aside").length;

  return (
    <section className="unified">
      {/* Stats bar */}
      <div className="stats-bar">
        <span
          className="stats-bar__library"
          onPointerDown={handlePurgeDown}
          onPointerUp={handlePurgeUp}
          onPointerCancel={handlePurgeUp}
        >{library.displayName}</span>
        <span className="stats-bar__sep">{"·"}</span>
        <span className="stats-bar__item">{stats.captured} books</span>
        <span className="stats-bar__sep">{"·"}</span>
        <span className="stats-bar__item stats-bar__item--green">{priced} priced</span>
        <span className="stats-bar__sep">{"·"}</span>
        <span className="stats-bar__item stats-bar__item--gold">{setAside} set aside</span>
        {stats.pendingReview > 0 && (
          <>
            <span className="stats-bar__sep">{"·"}</span>
            <span className="stats-bar__item stats-bar__item--amber">{stats.pendingReview} to review</span>
          </>
        )}
        {stats.failed > 0 && (
          <>
            <span className="stats-bar__sep">{"·"}</span>
            <span className="stats-bar__item stats-bar__item--red">{stats.failed} failed</span>
          </>
        )}
        <button
          className="stats-bar__export"
          onClick={() => void handleExport()}
          disabled={exporting}
          type="button"
          title="Download every book and its price as a spreadsheet"
        >{exporting ? "…" : "CSV ↓"}</button>
      </div>

      {/* Live feed */}
      <div
        className="live-feed"
        ref={feedRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {(pullDistance > 0 || refreshing) && (
          <div className="pull-indicator" style={{ height: pullDistance }}>
            <div
              className={`pull-indicator__icon ${refreshing ? "pull-indicator__icon--spinning" : ""}`}
              style={!refreshing ? { transform: `rotate(${Math.min(pullDistance / PULL_THRESHOLD, 1) * 180}deg)`, opacity: Math.min(pullDistance / PULL_THRESHOLD, 1) } : undefined}
            >
              {"↓"}
            </div>
          </div>
        )}
        {snapshot.recentBundles.length === 0 ? (
          <div className="live-feed__empty">Photograph a book's title page and copyright page</div>
        ) : (
          snapshot.recentBundles.map((bundle: CaptureBundle) => {
            const cached = bundle.remoteEntryId ? entryCache.current.get(bundle.remoteEntryId) : undefined;
            const isFailed = bundle.status === "failed" || cached?.standing.kind === "failed";
            const uploading = !bundle.remoteEntryId || ["finalized", "uploading"].includes(bundle.status);
            const badge = cached
              ? standingBadge(cached.standing)
              : { text: uploading ? "uploading" : "reading", tone: uploading ? "idle" as const : "busy" as const };
            const title = cached?.title ?? (cached ? untitled(cached.standing) : "Reading the pages…");

            return (
              <div
                className={`feed-row ${cached?.standing.kind === "review" ? "feed-row--attention" : ""} ${isFailed ? "feed-row--failed" : ""}`}
                key={bundle.id}
                onClick={() => setSelectedBundleId(bundle.id)}
              >
                <div className="feed-row__thumb">
                  {thumbCache.current.get(bundle.id) ? (
                    <img src={thumbCache.current.get(bundle.id)} alt="" />
                  ) : (
                    <div className="feed-dot feed-dot--amber" />
                  )}
                </div>
                <div className="feed-row__body">
                  <div className={`feed-row__title ${cached?.title ? "" : "feed-row__title--pending"}`}>{title}</div>
                  <div className="feed-row__meta">
                    {isFailed && bundle.lastError ? (
                      <span className="feed-row__error">{bundle.lastError}</span>
                    ) : (
                      cached?.author && <span>{cached.author}</span>
                    )}
                  </div>
                </div>
                {bundle.status === "failed" ? (
                  <button className="feed-retry" onClick={(e) => void handleRetry(e, bundle.id)}>
                    retry
                  </button>
                ) : (
                  <span className={`feed-badge feed-badge--${badge.tone}`}>{badge.text}</span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Capture controls */}
      <CaptureControls
        coordinator={coordinator}
        snapshot={snapshot}
        onRefresh={onRefresh}
        library={library}
        autoAdvanceAfter={2}
        onBuildHashTap={() => setShowSyncLog(true)}
      />

      {/* Entry detail bottom sheet */}
      {selectedBundle && (
        <EntryDetail
          bundle={selectedBundle}
          coordinator={coordinator}
          reviewApi={remoteApi}
          syncEngine={syncEngine}
          onClose={() => setSelectedBundleId(null)}
          onRefresh={onRefresh}
        />
      )}

      {showSyncLog && (
        <SyncLogOverlay
          log={syncEngine.log}
          onClose={() => setShowSyncLog(false)}
        />
      )}
    </section>
  );
}
