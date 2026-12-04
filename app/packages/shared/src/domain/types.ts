export const bundleStatuses = [
  "draft",
  "finalized",
  "uploading",
  "uploaded",
  "remote_created",
  "parse_pending",
  "review_required",
  "filed",
  "failed"
] as const;

export const outboundJobTypes = [
  "upload_image",
  "finalize_bundle",
  "poll_entry_status",
  "manual_sync"
] as const;

export const outboundJobStates = ["queued", "leased", "done", "failed", "dead"] as const;

export const entryStatuses = [
  "created",
  "extracting",
  "enriching",
  "review_required",
  "approved",
  "filed",
  "failed"
] as const;

export const fieldOwnerships = [
  "manual",
  "printed_page",
  "identifier_enrichment",
  "heuristic",
  "none"
] as const;

export const fieldNames = [
  "title",
  "subtitle",
  "authors",
  "authorDisplay",
  "publisher",
  "publicationYear",
  "isbn13",
  "isbn10",
  "issn",
  "lccn",
  "oclc",
  "signed",
  "price",
  "priceCurrency",
  "priceSource",
  "priceCheckedAt",
  "parseConfidence",
  "reviewRequired",
  "status"
] as const;

export type BundleStatus = (typeof bundleStatuses)[number];
export type OutboundJobType = (typeof outboundJobTypes)[number];
export type OutboundJobState = (typeof outboundJobStates)[number];
export type EntryStatus = (typeof entryStatuses)[number];
export type FieldOwnership = (typeof fieldOwnerships)[number];
export type FieldName = (typeof fieldNames)[number];

export interface SessionRecord {
  id: string;
  startedAt: string;
  operatorId: string | null;
  deviceId: string;
  libraryId: string;
  stats: SessionStats;
}

export interface SessionStats {
  captured: number;
  pendingUpload: number;
  pendingReview: number;
  filed: number;
  failed: number;
}

export interface CaptureBundle {
  id: string;
  sessionId: string;
  libraryId: string;
  status: BundleStatus;
  /** The volunteer marked this copy as signed by its author when photographing it. */
  signed: boolean;
  /**
   * On the phone: when the book's first photograph was saved. On the server:
   * when the book reached it. The phone's moment is kept there as
   * `firstPhotoAt`.
   */
  createdAt: string;
  /** When the volunteer closed the book, by the phone's clock. */
  finalizedAt: string | null;
  /**
   * Server copy only: when the phone saved the book's first photograph, by
   * the phone's clock. From it to `finalizedAt` is the time the book spent
   * in front of the camera. Null for a book whose phone never said.
   */
  firstPhotoAt?: string | null;
  lastError: string | null;
  nextRetryAt: string | null;
  uploadAttempts: number;
  remoteEntryId: string | null;
  bundleHash: string;
}

export interface CaptureImage {
  id: string;
  bundleId: string;
  orderIndex: number;
  localUri: string;
  thumbUri: string | null;
  mimeType: string;
  width: number;
  height: number;
  bytes: number;
  sha256: string;
  uploadedAt: string | null;
  remoteObjectKey: string | null;
}

export interface OutboundJob {
  id: string;
  type: OutboundJobType;
  bundleId: string;
  payload: Record<string, unknown>;
  attemptCount: number;
  state: OutboundJobState;
  nextAttemptAt: string;
  leaseExpiresAt: string | null;
  idempotencyKey: string;
}

export interface FieldEvidence {
  imageIndex: number;
  snippet: string;
}

export interface ExtractionResult {
  title: string | null;
  subtitle: string | null;
  authors: string[];
  publisher: string | null;
  publicationYear: number | null;
  isbn13: string | null;
  isbn10: string | null;
  issn: string | null;
  lccn: string | null;
  oclc: string | null;
  edition: string | null;
  notes: string | null;
  confidenceByField: Partial<Record<FieldName, number>>;
  evidenceByField: Partial<Record<FieldName, FieldEvidence[]>>;
  overallConfidence: number;
}

export interface Entry {
  id: string;
  sourceBundleId: string;
  libraryId: string;
  version: number;
  status: EntryStatus;
  reviewRequired: boolean;
  title: string | null;
  subtitle: string | null;
  authors: string[];
  authorDisplay: string | null;
  publisher: string | null;
  publicationYear: number | null;
  isbn13: string | null;
  isbn10: string | null;
  issn: string | null;
  lccn: string | null;
  oclc: string | null;
  /**
   * Signed by its author. Only a person holding the book can say so. The
   * appraisers are told; BookFinder, which lists ordinary copies, is not asked.
   */
  signed: boolean;
  price: number | null;
  priceCurrency: string;
  priceSource: string | null;
  priceCheckedAt: string | null;
  parseConfidence: number | null;
  manualLocks: FieldName[];
  sourceSummary: Record<string, unknown>;
  fieldSources: Partial<Record<FieldName, FieldOwnership>>;
  createdAt: string;
  updatedAt: string;
}

export type EntryPatch = Partial<
  Pick<
    Entry,
    | "status"
    | "reviewRequired"
    | "title"
    | "subtitle"
    | "authors"
    | "authorDisplay"
    | "publisher"
    | "publicationYear"
    | "isbn13"
    | "isbn10"
    | "issn"
    | "lccn"
    | "oclc"
    | "signed"
    | "price"
    | "priceCurrency"
    | "priceSource"
    | "priceCheckedAt"
    | "parseConfidence"
  >
> & {
  manualLocks?: FieldName[];
  sourceSummary?: Record<string, unknown>;
};

export interface EntryEvent {
  id: string;
  entryId: string;
  eventType: string;
  actorType: "system" | "user" | "provider";
  actorId: string | null;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface JobRun {
  id: string;
  entryId: string;
  jobType: "metadata_extract" | "identifier_enrich" | "file_entry";
  inputVersion: number;
  state: "queued" | "leased" | "done" | "failed" | "dead" | "discarded_stale";
  attempts: number;
  provider: string;
  providerJobId: string | null;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
}
