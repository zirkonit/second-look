import { createEntryFromBundle, mergeEntry } from "../../../packages/shared/src/domain/merge.ts";
import type {
  CaptureBundle,
  CaptureImage,
  Entry,
  EntryPatch,
  JobRun,
  SessionRecord
} from "../../../packages/shared/src/domain/types.ts";

export interface SessionInput {
  deviceId: string;
  operatorId: string | null;
  libraryId: string;
}

export interface BundleRegisterInput {
  bundleId: string;
  sessionId: string;
  libraryId: string;
  signed: boolean;
  bundleHash: string;
  finalizedAt: string;
  firstPhotoAt?: string | null;
}

export interface CaptureTimesInput {
  bundles: Array<{ bundleId: string; firstPhotoAt: string }>;
}

export interface CaptureTimesResult {
  /** Books whose first-photograph time was stored by this request. */
  recorded: string[];
  /** Books that already had one; it was kept. */
  alreadyHad: string[];
  /** Books the server has never seen, or a time later than the book's closing. */
  skipped: string[];
}

export interface ImageUploadCompleteInput {
  bundleId: string;
  imageId: string;
  objectKey: string;
  sha256: string;
  orderIndex: number;
  mimeType: string;
  width: number;
  height: number;
  bytes: number;
}

export interface FinalizeRemoteInput {
  bundleId: string;
}

export interface ReviewInput {
  entryId: string;
  patch: EntryPatch;
  manualLocks: string[];
}

export interface RerunInput {
  entryId: string;
  jobs: JobRun["jobType"][];
}

export interface ApiRepository {
  createOrReuseSession(input: SessionInput, nowIso: string): Promise<SessionRecord>;
  upsertBundle(bundle: CaptureBundle): Promise<CaptureBundle>;
  getBundle(bundleId: string): Promise<CaptureBundle | null>;
  getBundleImages(bundleId: string): Promise<CaptureImage[]>;
  markImageUploaded(input: ImageUploadCompleteInput, nowIso: string): Promise<CaptureImage | null>;
  getEntry(entryId: string): Promise<Entry | null>;
  findEntryByBundleId(bundleId: string): Promise<Entry | null>;
  saveEntry(entry: Entry): Promise<Entry>;
  listEntriesSince(sinceIso: string): Promise<Entry[]>;
  enqueueJob(entryId: string, jobType: JobRun["jobType"], inputVersion: number, provider: string): Promise<void>;
  appendEvent?(entryId: string, eventType: string, payload: Record<string, unknown>, actorType?: "system" | "user"): Promise<void>;
}

export async function createOrReuseSessionCore(
  repository: ApiRepository,
  input: SessionInput,
  nowIso: string
): Promise<SessionRecord> {
  return repository.createOrReuseSession(input, nowIso);
}

export async function registerBundleCore(
  repository: ApiRepository,
  input: BundleRegisterInput,
  nowIso: string
): Promise<{ bundle: CaptureBundle; uploadPrefix: string }> {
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

  const saved = await repository.upsertBundle(bundle);
  return {
    bundle: saved,
    uploadPrefix: `bundles/${saved.id}`
  };
}

/**
 * A phone says when it saved the first photograph of books it has already
 * uploaded. A book registered by a client that did not send that time has
 * none; this fills it in and changes nothing else about the book. A time the
 * server already has is kept.
 */
export async function recordCaptureTimesCore(
  repository: ApiRepository,
  input: CaptureTimesInput
): Promise<CaptureTimesResult> {
  const result: CaptureTimesResult = { recorded: [], alreadyHad: [], skipped: [] };
  for (const { bundleId, firstPhotoAt } of input.bundles) {
    const bundle = await repository.getBundle(bundleId);
    if (!bundle) {
      result.skipped.push(bundleId);
    } else if (bundle.firstPhotoAt) {
      result.alreadyHad.push(bundleId);
    } else if (bundle.finalizedAt && Date.parse(firstPhotoAt) > Date.parse(bundle.finalizedAt)) {
      // Both are the same phone's clock: a first photograph cannot follow the closing.
      result.skipped.push(bundleId);
    } else {
      await repository.upsertBundle({ ...bundle, firstPhotoAt });
      result.recorded.push(bundleId);
    }
  }
  return result;
}

export async function imageUploadCompleteCore(
  repository: ApiRepository,
  input: ImageUploadCompleteInput,
  nowIso: string
): Promise<CaptureImage | null> {
  const result = await repository.markImageUploaded(input, nowIso);
  const entry = await repository.findEntryByBundleId(input.bundleId);
  if (entry) {
    await repository.appendEvent?.(entry.id, "upload.completed", {
      imageId: input.imageId,
      objectKey: input.objectKey
    });
  }
  return result;
}

export async function finalizeRemoteBundleCore(
  repository: ApiRepository,
  input: FinalizeRemoteInput,
  nowIso: string,
  nextEntryId: () => string
): Promise<Entry> {
  const existing = await repository.findEntryByBundleId(input.bundleId);
  if (existing) {
    return existing;
  }

  const bundle = await repository.getBundle(input.bundleId);
  if (!bundle) {
    throw new Error(`Unknown bundle ${input.bundleId}`);
  }

  const images = await repository.getBundleImages(input.bundleId);
  if (images.length === 0) {
    throw new Error(`Bundle ${input.bundleId} has no uploaded images`);
  }
  const missingUpload = images.find((image) => image.uploadedAt === null);
  if (missingUpload) {
    throw new Error(`Image ${missingUpload.id} is not uploaded yet`);
  }

  let entry = createEntryFromBundle(bundle.id, nextEntryId(), nowIso, bundle.libraryId);
  const merged = mergeEntry(
    entry,
    {
      // What the volunteer said when photographing the book outranks anything read from its pages.
      signed: bundle.signed,
      status: "extracting"
    },
    { source: "manual", nowIso }
  );

  entry = merged.entry;
  const saved = await repository.saveEntry(entry);
  await repository.appendEvent?.(saved.id, "entry.created", { bundleId: bundle.id, imageCount: images.length });
  await repository.enqueueJob(saved.id, "metadata_extract", saved.version, "openai_responses");
  return saved;
}

export async function reviewEntryCore(
  repository: ApiRepository,
  input: ReviewInput,
  nowIso: string
): Promise<Entry> {
  const existing = await repository.getEntry(input.entryId);
  if (!existing) {
    throw new Error(`Unknown entry ${input.entryId}`);
  }

  const mergeResult = mergeEntry(
    existing,
    {
      ...input.patch,
      manualLocks: input.manualLocks as Entry["manualLocks"]
    },
    { source: "manual", nowIso }
  );

  const saved = await repository.saveEntry(mergeResult.entry);
  await repository.appendEvent?.(saved.id, "review.edited", {
    changedFields: mergeResult.changedFields,
    lockedFields: input.manualLocks
  }, "user");
  return saved;
}

/**
 * Send a book back to be priced from scratch: after a volunteer corrects how
 * it was identified, or when no source could be reached the first time. The
 * pricer picks it up on its next pass.
 */
export async function repriceEntryCore(repository: ApiRepository, entryId: string, nowIso: string): Promise<Entry> {
  const existing = await repository.getEntry(entryId);
  if (!existing) {
    throw new Error(`Unknown entry ${entryId}`);
  }
  const { cascade: _cascade, ...sourceSummary } = existing.sourceSummary;
  const { price: _p, priceCurrency: _c, priceSource: _s, priceCheckedAt: _t, ...fieldSources } = existing.fieldSources;
  const saved = await repository.saveEntry({
    ...existing,
    price: null,
    priceSource: null,
    priceCheckedAt: null,
    manualLocks: existing.manualLocks.filter((field) => field !== "price" && field !== "priceSource"),
    sourceSummary,
    fieldSources,
    version: existing.version + 1,
    updatedAt: nowIso
  });
  await repository.appendEvent?.(saved.id, "price.reset", {}, "user");
  return saved;
}

export async function rerunEntryCore(repository: ApiRepository, input: RerunInput): Promise<void> {
  const existing = await repository.getEntry(input.entryId);
  if (!existing) {
    throw new Error(`Unknown entry ${input.entryId}`);
  }

  for (const job of input.jobs) {
    const provider = job === "file_entry" ? "local" : "openai_responses";
    await repository.enqueueJob(existing.id, job, existing.version, provider);
  }
}
