import { useEffect, useState } from "react";
import type { CaptureBundle, CaptureImage, Entry, ExtractionResult, FieldName } from "../../../../packages/shared/src/domain/types.ts";
import type { CascadeState, CascadeStep } from "../../../../packages/policy/src/state.ts";
import type { CaptureCoordinator } from "../domain/capture-store.ts";
import type { ReviewApi } from "../domain/remote-api.ts";
import type { ForegroundSyncEngine } from "../domain/sync-core.ts";
import { cents, dollars, sourceLabel, standingOf, untitled, type Standing } from "../domain/verdict.ts";
import { readCascade } from "../../../../packages/policy/src/state.ts";

interface EntryDetailProps {
  bundle: CaptureBundle;
  coordinator: CaptureCoordinator;
  reviewApi: ReviewApi & { baseUrl: string; fetchEntry(id: string): Promise<Entry> };
  syncEngine: ForegroundSyncEngine;
  onClose: () => void;
  onRefresh: () => Promise<void>;
}

/** What a volunteer can correct: the fields the appraisers are given. */
const EDITABLE_FIELDS: Array<{ key: FieldName; label: string }> = [
  { key: "title", label: "Title" },
  { key: "subtitle", label: "Subtitle" },
  { key: "authorDisplay", label: "Author" },
  { key: "publisher", label: "Publisher" },
  { key: "publicationYear", label: "Year" },
  { key: "isbn13", label: "ISBN-13" },
  { key: "isbn10", label: "ISBN-10" },
  { key: "lccn", label: "LCCN" }
];

/** While a book is being read or priced, the sheet re-reads it this often. */
const REFRESH_MS = 3000;

interface LocalImage {
  image: CaptureImage;
  objectUrl: string | null;
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"/>
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/>
      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0110 0v4"/>
    </svg>
  );
}

function UnlockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 019.9-1"/>
    </svg>
  );
}

function fieldConfClass(val: number): string {
  if (val >= 0.8) return "field__conf--high";
  if (val >= 0.5) return "field__conf--med";
  return "field__conf--low";
}

const SEGMENT_LABEL: Record<CascadeState["segment"], string> = {
  isbn: "has an ISBN",
  modern: "no ISBN, 1950 or later",
  old: "before 1950"
};

function statusChip(standing: Standing): { text: string; className: string } {
  switch (standing.kind) {
    case "shelf": return { text: "priced", className: "detail__top-status--synced" };
    case "set_aside": return { text: "set aside", className: "detail__top-status--aside" };
    case "unpriced": return { text: "by hand", className: "detail__top-status--review" };
    case "review": return { text: "review", className: "detail__top-status--review" };
    case "failed": return { text: "failed", className: "detail__top-status--failed" };
    case "reading": return { text: "reading", className: "detail__top-status--review" };
    default: return { text: "pricing", className: "detail__top-status--review" };
  }
}

/** The headline: what to do with this book. */
function VerdictCard({ standing }: { standing: Standing }) {
  if (standing.kind === "shelf" || standing.kind === "set_aside") {
    const verdict = standing.state.verdict!;
    const asked = standing.state.steps.length;
    return (
      <div className={`verdict verdict--${standing.kind}`}>
        <div className="verdict__headline">
          {standing.kind === "shelf" ? (
            <>
              <span className="verdict__price">{dollars(verdict.price)}</span>
              <span className="verdict__what">shelf price</span>
            </>
          ) : (
            <>
              <span className="verdict__price">Set aside</span>
              <span className="verdict__what">worth about {dollars(verdict.price)}</span>
            </>
          )}
        </div>
        <div className="verdict__detail">
          Value {dollars(verdict.value)}, likely {dollars(verdict.low)}{"–"}{dollars(verdict.high)}
          {" · "}{asked} {asked === 1 ? "source" : "sources"} asked{" · "}{cents(verdict.apiCost)}
        </div>
      </div>
    );
  }
  const message: Record<Exclude<Standing["kind"], "shelf" | "set_aside">, string> = {
    unpriced: "No source could value this book. Price it by hand, or put it in the box for the expert.",
    reading: "Reading the photographed pages…",
    review: "The pages were hard to read. Check the fields below, then approve to price the book.",
    queued: "Identified. Waiting for its turn to be priced.",
    asking: standing.kind === "asking" ? `Asking ${standing.source}…` : "",
    waiting: standing.kind === "waiting" ? `Worth a closer look: waiting for ${standing.source}, which takes a few minutes.` : "",
    failed: "Something went wrong with this book."
  };
  return (
    <div className="verdict verdict--pending">
      <div className="verdict__detail">{message[standing.kind]}</div>
    </div>
  );
}

function EvidenceRow({ step, state }: { step: CascadeStep; state: CascadeState }) {
  const mismatch = step.tier === "bookfinder" && step.value !== null ? state.verdict?.mismatch ?? null : null;
  return (
    <div className="evidence__row">
      <div className="evidence__head">
        <span className="evidence__source">{sourceLabel(step.tier)}</span>
        <span className={`evidence__value ${step.value === null ? "evidence__value--none" : ""}`}>
          {step.value === null ? (step.skipped ? "not asked" : "nothing") : dollars(step.value)}
        </span>
        {mismatch !== null && mismatch > 0.5 && <span className="evidence__flag">different book?</span>}
        {step.cost !== null && <span className="evidence__cost">{cents(step.cost)}</span>}
      </div>
      {step.note && <div className="evidence__note">{step.note}</div>}
    </div>
  );
}

export function EntryDetail({ bundle, coordinator, reviewApi, syncEngine, onClose, onRefresh }: EntryDetailProps) {
  const [localImages, setLocalImages] = useState<LocalImage[]>([]);
  const [entry, setEntry] = useState<Entry | null>(null);
  const [editingFields, setEditingFields] = useState<Record<string, string>>({});
  const [lockedFields, setLockedFields] = useState<Set<string>>(new Set());
  const [signedEdit, setSignedEdit] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [remoteLoading, setRemoteLoading] = useState(!!bundle.remoteEntryId);
  const [remoteError, setRemoteError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const dirtyRef = useDirtyRef(dirty);

  function showToast(message: string): void {
    setToast(message);
    window.setTimeout(() => setToast((current) => (current === message ? null : current)), 3000);
  }

  // Local photographs: available at once, before anything reaches the server.
  useEffect(() => {
    let cancelled = false;
    const objectUrls: string[] = [];
    async function loadLocal(): Promise<void> {
      const images = await coordinator.loadBundleImages(bundle.id);
      const loaded: LocalImage[] = [];
      for (const img of images) {
        try {
          const bytes = await coordinator.readImageBytes(img.localUri);
          const url = URL.createObjectURL(new Blob([bytes], { type: img.mimeType }));
          objectUrls.push(url);
          loaded.push({ image: img, objectUrl: url });
        } catch {
          loaded.push({ image: img, objectUrl: null });
        }
      }
      if (!cancelled) setLocalImages(loaded);
    }
    void loadLocal();
    return () => {
      cancelled = true;
      for (const url of objectUrls) URL.revokeObjectURL(url);
    };
  }, [bundle.id, coordinator]);

  function adopt(fetched: Entry, resetFields: boolean): void {
    setEntry(fetched);
    if (resetFields) {
      const fields: Record<string, string> = {};
      for (const { key } of EDITABLE_FIELDS) {
        const value = fetched[key];
        fields[key] = value === null || value === undefined ? "" : String(value);
      }
      setEditingFields(fields);
      setSignedEdit(fetched.signed === true);
      setLockedFields(new Set(fetched.manualLocks));
    }
  }

  // The entry, re-read while it can still change. Fields a volunteer is
  // editing are left alone.
  useEffect(() => {
    const entryId = bundle.remoteEntryId;
    if (!entryId) return;
    let cancelled = false;
    let timer: number | undefined;
    async function load(first: boolean): Promise<void> {
      try {
        const fetched = await reviewApi.fetchEntry(entryId!);
        if (cancelled) return;
        setRemoteError(null);
        adopt(fetched, first || !dirtyRef.current);
        const standing = standingOf(fetched);
        if (standing.kind !== "shelf" && standing.kind !== "set_aside" && standing.kind !== "unpriced" && standing.kind !== "failed") {
          timer = window.setTimeout(() => void load(false), REFRESH_MS);
        }
      } catch (err) {
        if (!cancelled) setRemoteError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!cancelled) setRemoteLoading(false);
      }
    }
    void load(true);
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bundle.remoteEntryId, reviewApi]);

  const entryId = bundle.remoteEntryId;

  function editedPatch(): Record<string, unknown> {
    const patch: Record<string, unknown> = {};
    if (!entry) return patch;
    for (const { key } of EDITABLE_FIELDS) {
      const edited = editingFields[key];
      const original = entry[key];
      if (edited !== undefined && edited !== (original === null || original === undefined ? "" : String(original))) {
        patch[key] = key === "publicationYear" ? (edited ? Number(edited) : null) : edited || null;
      }
    }
    if (signedEdit !== (entry.signed === true)) patch.signed = signedEdit;
    return patch;
  }

  async function handleSave(approve: boolean): Promise<void> {
    if (!entry || !entryId) return;
    const patch = editedPatch();
    // A book with no title is never priced, so approving one would change nothing.
    if (approve && !("title" in patch ? patch.title : entry.title)) {
      showToast("Type the book's title first");
      return;
    }
    showToast(approve ? "Approving…" : "Saving…");
    try {
      if (approve) {
        patch.reviewRequired = false;
        patch.status = "approved";
      }
      let updated = await reviewApi.submitReview(entryId, patch, Array.from(lockedFields) as FieldName[]);
      await reviewApi.rerunJobs(entryId, ["file_entry"]);
      // The appraisers were told what the fields said. If those changed after
      // the book was priced, the price no longer belongs to this book.
      const repriced = !approve && entry.priceCheckedAt !== null && Object.keys(patch).length > 0;
      if (repriced) updated = await reviewApi.reprice(entryId);
      setDirty(false);
      adopt(updated, true);
      showToast(approve ? "Approved: it will be priced next" : repriced ? "Saved: pricing it again" : "Saved");
      await onRefresh();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed");
    }
  }

  async function handlePriceAgain(): Promise<void> {
    if (!entryId) return;
    try {
      adopt(await reviewApi.reprice(entryId), !dirty);
      showToast("Pricing it again");
      await onRefresh();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not queue");
    }
  }

  async function handleReadAgain(): Promise<void> {
    if (!entryId) return;
    try {
      await reviewApi.rerunJobs(entryId, ["metadata_extract"]);
      showToast("Reading the pages again");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not queue");
    }
  }

  async function handleRetryUpload(): Promise<void> {
    try {
      await syncEngine.retryBundle(bundle.id);
      showToast("Upload requeued");
      await onRefresh();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Retry failed");
    }
  }

  function toggleLock(field: string): void {
    const next = new Set(lockedFields);
    if (next.has(field)) next.delete(field);
    else next.add(field);
    setLockedFields(next);
    setDirty(true);
  }

  function updateField(field: string, value: string): void {
    setEditingFields({ ...editingFields, [field]: value });
    setDirty(true);
  }

  const extraction = entry?.sourceSummary?.extraction as ExtractionResult | undefined;
  const cascade = entry ? readCascade(entry.sourceSummary) : null;
  const standing = standingOf(entry);
  const chip = statusChip(standing);
  const title = entry?.title ?? untitled(standing);

  return (
    <div className="bottom-sheet" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section className="bottom-sheet__content">
        <div className="detail__top-bar">
          <button className="detail__back" onClick={onClose} type="button">
            <ChevronLeft />
          </button>
          <span className="detail__top-title">{title}</span>
          <span className={`detail__top-status ${chip.className}`}>{chip.text}</span>
        </div>

        <div className="detail__scroll">
          {localImages.length > 0 && (
            <div className="detail__images">
              {localImages.map(({ image: img, objectUrl }) => (
                <div className="detail__img" key={img.id}>
                  {objectUrl ? (
                    <img src={objectUrl} alt={`Photo ${img.orderIndex + 1}`} />
                  ) : (
                    <div className="detail__img-placeholder">{img.orderIndex + 1}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          {!entry && (
            <div className="detail__no-entry">
              {remoteLoading
                ? "Loading…"
                : entryId
                  ? `Could not load this book: ${remoteError ?? "unknown error"}`
                  : "Waiting for the photographs to upload"}
              {!remoteLoading && !entryId && (
                <button className="act-btn act-btn--primary" onClick={() => void handleRetryUpload()} type="button" style={{ marginTop: "12px" }}>
                  <RefreshIcon /> Retry upload
                </button>
              )}
            </div>
          )}

          {entry && (
            <>
              <VerdictCard standing={standing} />

              {/* Asked first, above the fields: it is the one thing only the person holding the book can know. */}
              <label className={`signed-field ${signedEdit ? "signed-field--on" : ""}`}>
                <input
                  type="checkbox"
                  checked={signedEdit}
                  onChange={(e) => { setSignedEdit(e.target.checked); setDirty(true); }}
                />
                <span className="signed-field__text">
                  <span className="signed-field__label">Signed by the author</span>
                  <span className="signed-field__hint">The appraisers are told. BookFinder lists ordinary copies, so it is not asked.</span>
                </span>
              </label>

              {cascade && cascade.steps.length > 0 && (
                <div className="evidence">
                  <div className="evidence__title">
                    What each source said
                    <span className="evidence__segment">{SEGMENT_LABEL[cascade.segment]}</span>
                  </div>
                  {cascade.steps.map((step, index) => (
                    <EvidenceRow key={`${step.tier}-${index}`} step={step} state={cascade} />
                  ))}
                </div>
              )}

              <div className="detail__fields">
                {EDITABLE_FIELDS.map(({ key, label }) => {
                  const fieldConf = extraction?.confidenceByField?.[key];
                  const isLocked = lockedFields.has(key);
                  return (
                    <div className="field" key={key}>
                      <div className="field__header">
                        <span className="field__label">{label}</span>
                        {fieldConf !== undefined && (
                          <span className={`field__conf ${fieldConfClass(fieldConf)}`}>{(fieldConf * 100).toFixed(0)}%</span>
                        )}
                        <button
                          className={`field__lock ${isLocked ? "field__lock--active" : ""}`}
                          onClick={() => toggleLock(key)}
                          title={isLocked ? "Unlock" : "Lock"}
                          type="button"
                        >
                          {isLocked ? <LockIcon /> : <UnlockIcon />}
                        </button>
                      </div>
                      <input
                        className={`field__input ${isLocked ? "field__input--locked" : ""}`}
                        value={editingFields[key] ?? ""}
                        onChange={(e) => updateField(key, e.target.value)}
                      />
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {entry && entryId && (
          <div className="detail__actions">
            {standing.kind === "review" ? (
              <button className="act-btn act-btn--primary" onClick={() => void handleSave(true)} type="button">
                <CheckIcon /> Approve and price
              </button>
            ) : dirty ? (
              <button className="act-btn act-btn--primary" onClick={() => void handleSave(false)} type="button">
                <CheckIcon /> Save changes
              </button>
            ) : (
              <span className={`act-btn ${standing.kind === "shelf" || standing.kind === "set_aside" || standing.kind === "unpriced" ? "act-btn--synced" : "act-btn--pending"}`}>
                {standing.kind === "shelf" && <><CheckIcon /> Pencil in {dollars(standing.price)}</>}
                {standing.kind === "set_aside" && <><CheckIcon /> High-value box</>}
                {standing.kind === "unpriced" && "Price by hand"}
                {standing.kind !== "shelf" && standing.kind !== "set_aside" && standing.kind !== "unpriced" && "Working…"}
              </span>
            )}
            {entry.priceCheckedAt !== null && (
              <button className="act-btn act-btn--icon" onClick={() => void handlePriceAgain()} type="button" title="Price it again">
                <DollarIcon />
              </button>
            )}
            <button className="act-btn act-btn--icon" onClick={() => void handleReadAgain()} type="button" title="Read the pages again">
              <RefreshIcon />
            </button>
          </div>
        )}

        {toast && <div className="toast">{toast}</div>}
      </section>
    </div>
  );
}

/** The latest `dirty` flag, readable from a timer callback without restarting it. */
function useDirtyRef(dirty: boolean): { current: boolean } {
  const [ref] = useState(() => ({ current: dirty }));
  ref.current = dirty;
  return ref;
}
