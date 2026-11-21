import type {
  CaptureBundle,
  CaptureImage,
  OutboundJob,
  SessionRecord
} from "../../../../packages/shared/src/domain/types.ts";

export function uuid(): string {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  // Fallback for non-secure contexts (HTTP, older WebViews)
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6]! & 0x0f) | 0x40;
  bytes[8] = (bytes[8]! & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export interface LocalPersistence {
  getLatestSession(): Promise<SessionRecord | null>;
  saveSession(session: SessionRecord): Promise<void>;
  getBundle(bundleId: string): Promise<CaptureBundle | null>;
  getActiveDraftBundle(sessionId: string): Promise<CaptureBundle | null>;
  listBundles(): Promise<CaptureBundle[]>;
  saveBundle(bundle: CaptureBundle): Promise<void>;
  saveImage(image: CaptureImage, bytes: Uint8Array): Promise<void>;
  getImage(imageId: string): Promise<CaptureImage | null>;
  getBundleImages(bundleId: string): Promise<CaptureImage[]>;
  updateImage(image: CaptureImage): Promise<void>;
  readImageBytes(localUri: string): Promise<Uint8Array>;
  addOutboundJob(job: OutboundJob): Promise<void>;
  leaseNextOutboundJob(nowIso: string, leaseDurationMs: number): Promise<OutboundJob | null>;
  updateOutboundJob(job: OutboundJob): Promise<void>;
  listOutboundJobs(): Promise<OutboundJob[]>;
  purgeAll(): Promise<void>;
}

export interface Snapshot {
  session: SessionRecord | null;
  libraryId: string;
  activeBundle: { bundle: CaptureBundle; images: CaptureImage[] } | null;
  stats: SessionRecord["stats"];
  queueDepth: number;
  recentBundles: CaptureBundle[];
  reviewBundles: CaptureBundle[];
  failedBundles: CaptureBundle[];
}

export function createSessionRecord(
  deviceId: string,
  operatorId: string | null,
  nowIso: string,
  libraryId: string = "fopal"
): SessionRecord {
  return {
    id: uuid(),
    libraryId,
    startedAt: nowIso,
    operatorId,
    deviceId,
    stats: {
      captured: 0,
      pendingUpload: 0,
      pendingReview: 0,
      filed: 0,
      failed: 0
    }
  };
}

export function createDraftBundle(
  sessionId: string,
  nowIso: string,
  libraryId: string = "fopal"
): CaptureBundle {
  return {
    id: uuid(),
    sessionId,
    libraryId,
    status: "draft",
    signed: false,
    createdAt: nowIso,
    finalizedAt: null,
    lastError: null,
    nextRetryAt: null,
    uploadAttempts: 0,
    remoteEntryId: null,
    bundleHash: uuid()
  };
}

export function createOutboundJob(
  type: OutboundJob["type"],
  bundleId: string,
  payload: Record<string, unknown>,
  nowIso: string,
  idempotencyKey: string
): OutboundJob {
  return {
    id: uuid(),
    type,
    bundleId,
    payload,
    attemptCount: 0,
    state: "queued",
    nextAttemptAt: nowIso,
    leaseExpiresAt: null,
    idempotencyKey
  };
}

export function deriveSnapshot(
  session: SessionRecord | null,
  bundles: CaptureBundle[],
  jobs: OutboundJob[],
  bundleImages: Map<string, CaptureImage[]>,
  libraryId: string = "fopal"
): Snapshot {
  // Scope the feed to the currently-selected library so captures from a
  // different library don't bleed into the current session view.
  const scoped = bundles.filter((bundle) => bundle.libraryId === libraryId);
  const activeDraft = session ? scoped.find((bundle) => bundle.sessionId === session.id && bundle.status === "draft") ?? null : null;

  const stats = {
    captured: scoped.filter((bundle) => bundle.status !== "draft").length,
    pendingUpload: scoped.filter((bundle) =>
      ["finalized", "uploading", "uploaded", "remote_created", "parse_pending"].includes(bundle.status)
    ).length,
    pendingReview: scoped.filter((bundle) => bundle.status === "review_required").length,
    filed: scoped.filter((bundle) => bundle.status === "filed").length,
    failed: scoped.filter((bundle) => bundle.status === "failed").length
  };

  const recentBundles = scoped
    .filter((bundle) => bundle.status !== "draft")
    .sort((a, b) => (b.finalizedAt ?? b.createdAt).localeCompare(a.finalizedAt ?? a.createdAt))
    .slice(0, 50);

  return {
    session: session ? { ...session, stats } : null,
    libraryId,
    activeBundle: activeDraft
      ? {
          bundle: activeDraft,
          images: bundleImages.get(activeDraft.id) ?? []
        }
      : null,
    stats,
    queueDepth: jobs.filter((job) => job.state === "queued" || job.state === "leased").length,
    recentBundles,
    reviewBundles: scoped.filter((bundle) => bundle.status === "review_required"),
    failedBundles: scoped.filter((bundle) => bundle.status === "failed")
  };
}

export class InMemoryLocalPersistence implements LocalPersistence {
  #sessions = new Map<string, SessionRecord>();
  #bundles = new Map<string, CaptureBundle>();
  #images = new Map<string, CaptureImage>();
  #imageBytes = new Map<string, Uint8Array>();
  #jobs = new Map<string, OutboundJob>();

  async getLatestSession(): Promise<SessionRecord | null> {
    return Array.from(this.#sessions.values()).sort((left, right) => right.startedAt.localeCompare(left.startedAt))[0] ?? null;
  }

  async saveSession(session: SessionRecord): Promise<void> {
    this.#sessions.set(session.id, session);
  }

  async getBundle(bundleId: string): Promise<CaptureBundle | null> {
    return this.#bundles.get(bundleId) ?? null;
  }

  async getActiveDraftBundle(sessionId: string): Promise<CaptureBundle | null> {
    return Array.from(this.#bundles.values()).find((bundle) => bundle.sessionId === sessionId && bundle.status === "draft") ?? null;
  }

  async listBundles(): Promise<CaptureBundle[]> {
    return Array.from(this.#bundles.values()).sort((left, right) => left.createdAt.localeCompare(right.createdAt));
  }

  async saveBundle(bundle: CaptureBundle): Promise<void> {
    this.#bundles.set(bundle.id, bundle);
  }

  async saveImage(image: CaptureImage, bytes: Uint8Array): Promise<void> {
    this.#images.set(image.id, image);
    this.#imageBytes.set(image.localUri, bytes);
  }

  async getImage(imageId: string): Promise<CaptureImage | null> {
    return this.#images.get(imageId) ?? null;
  }

  async getBundleImages(bundleId: string): Promise<CaptureImage[]> {
    return Array.from(this.#images.values())
      .filter((image) => image.bundleId === bundleId)
      .sort((left, right) => left.orderIndex - right.orderIndex);
  }

  async updateImage(image: CaptureImage): Promise<void> {
    this.#images.set(image.id, image);
  }

  async readImageBytes(localUri: string): Promise<Uint8Array> {
    const bytes = this.#imageBytes.get(localUri);
    if (!bytes) {
      throw new Error(`Missing local image bytes for ${localUri}`);
    }
    return bytes;
  }

  async addOutboundJob(job: OutboundJob): Promise<void> {
    this.#jobs.set(job.id, job);
  }

  async leaseNextOutboundJob(nowIso: string, leaseDurationMs: number): Promise<OutboundJob | null> {
    const candidate = Array.from(this.#jobs.values())
      .filter((job) =>
        (job.state === "queued" && job.nextAttemptAt <= nowIso) ||
        (job.state === "leased" && job.leaseExpiresAt !== null && job.leaseExpiresAt <= nowIso)
      )
      .sort((left, right) => left.nextAttemptAt.localeCompare(right.nextAttemptAt))[0];

    if (!candidate) {
      return null;
    }

    const leased: OutboundJob = {
      ...candidate,
      state: "leased",
      leaseExpiresAt: new Date(Date.parse(nowIso) + leaseDurationMs).toISOString()
    };
    this.#jobs.set(leased.id, leased);
    return leased;
  }

  async updateOutboundJob(job: OutboundJob): Promise<void> {
    this.#jobs.set(job.id, job);
  }

  async listOutboundJobs(): Promise<OutboundJob[]> {
    return Array.from(this.#jobs.values()).sort((left, right) => left.nextAttemptAt.localeCompare(right.nextAttemptAt));
  }

  async purgeAll(): Promise<void> {
    this.#sessions.clear();
    this.#bundles.clear();
    this.#images.clear();
    this.#imageBytes.clear();
    this.#jobs.clear();
  }
}

/**
 * The no-loss rule: a book's local copy may only be deleted once every
 * photograph is confirmed uploaded, the server has its entry, and the server
 * has filed it.
 */
export function canPurgeBundle(bundle: CaptureBundle, images: CaptureImage[]): boolean {
  if (bundle.status !== "filed") return false;
  if (!bundle.remoteEntryId) return false;
  if (images.some((img) => img.uploadedAt === null)) return false;
  return true;
}
