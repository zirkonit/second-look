import { randomUUID } from "node:crypto";
import type {
  CaptureBundle,
  CaptureImage,
  Entry,
  JobRun,
  SessionRecord
} from "../../../packages/shared/src/domain/types.ts";
import type {
  ApiRepository,
  BundleRegisterInput,
  ImageUploadCompleteInput,
  SessionInput
} from "./core.ts";
import type { IdempotencyStore } from "./idempotency.ts";

export class MemoryIdempotencyStore implements IdempotencyStore {
  #records = new Map<string, unknown>();

  async read<T>(scope: string, key: string): Promise<T | null> {
    const value = this.#records.get(`${scope}:${key}`);
    return (value as T | undefined) ?? null;
  }

  async write<T>(scope: string, key: string, value: T): Promise<void> {
    this.#records.set(`${scope}:${key}`, value);
  }
}

export class MemoryApiRepository implements ApiRepository {
  sessions = new Map<string, SessionRecord>();
  bundles = new Map<string, CaptureBundle>();
  images = new Map<string, CaptureImage>();
  entries = new Map<string, Entry>();
  jobs: JobRun[] = [];

  async createOrReuseSession(input: SessionInput, nowIso: string): Promise<SessionRecord> {
    const existing = Array.from(this.sessions.values()).find(
      (session) => session.deviceId === input.deviceId && session.libraryId === input.libraryId
    );
    if (existing) {
      return existing;
    }

    const session: SessionRecord = {
      id: randomUUID(),
      libraryId: input.libraryId,
      startedAt: nowIso,
      operatorId: input.operatorId,
      deviceId: input.deviceId,
      stats: {
        captured: 0,
        pendingUpload: 0,
        pendingReview: 0,
        filed: 0,
        failed: 0
      }
    };

    this.sessions.set(session.id, session);
    return session;
  }

  async upsertBundle(bundle: CaptureBundle): Promise<CaptureBundle> {
    this.bundles.set(bundle.id, bundle);
    return bundle;
  }

  async getBundle(bundleId: string): Promise<CaptureBundle | null> {
    return this.bundles.get(bundleId) ?? null;
  }

  async getBundleImages(bundleId: string): Promise<CaptureImage[]> {
    return Array.from(this.images.values())
      .filter((image) => image.bundleId === bundleId)
      .sort((left, right) => left.orderIndex - right.orderIndex);
  }

  async markImageUploaded(input: ImageUploadCompleteInput, nowIso: string): Promise<CaptureImage | null> {
    const image = this.images.get(input.imageId);
    const updated: CaptureImage = image
      ? {
          ...image,
          sha256: input.sha256,
          uploadedAt: nowIso,
          remoteObjectKey: input.objectKey
        }
      : {
          id: input.imageId,
          bundleId: input.bundleId,
          orderIndex: input.orderIndex,
          localUri: input.objectKey,
          thumbUri: null,
          mimeType: input.mimeType,
          width: input.width,
          height: input.height,
          bytes: input.bytes,
          sha256: input.sha256,
          uploadedAt: nowIso,
          remoteObjectKey: input.objectKey
        };

    this.images.set(updated.id, updated);
    return updated;
  }

  async getEntry(entryId: string): Promise<Entry | null> {
    return this.entries.get(entryId) ?? null;
  }

  async findEntryByBundleId(bundleId: string): Promise<Entry | null> {
    return Array.from(this.entries.values()).find((entry) => entry.sourceBundleId === bundleId) ?? null;
  }

  async saveEntry(entry: Entry): Promise<Entry> {
    this.entries.set(entry.id, entry);
    return entry;
  }

  async listEntriesSince(sinceIso: string): Promise<Entry[]> {
    return Array.from(this.entries.values()).filter((entry) => entry.updatedAt >= sinceIso);
  }

  async enqueueJob(entryId: string, jobType: JobRun["jobType"], inputVersion: number, provider: string): Promise<void> {
    this.jobs.push({
      id: randomUUID(),
      entryId,
      jobType,
      inputVersion,
      state: "queued",
      attempts: 0,
      provider,
      providerJobId: null,
      lastError: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  seedBundle(input: BundleRegisterInput, nowIso: string): CaptureBundle {
    const bundle: CaptureBundle = {
      id: input.bundleId,
      sessionId: input.sessionId,
      libraryId: input.libraryId,
      status: "finalized",
      signed: input.signed,
      createdAt: nowIso,
      finalizedAt: input.finalizedAt,
      firstPhotoAt: input.firstPhotoAt ?? null,
      lastError: null,
      nextRetryAt: null,
      uploadAttempts: 0,
      remoteEntryId: null,
      bundleHash: input.bundleHash
    };
    this.bundles.set(bundle.id, bundle);
    return bundle;
  }

  seedImage(image: CaptureImage): void {
    this.images.set(image.id, image);
  }
}
