import { nextRetryIso } from "../../../../packages/shared/src/domain/backoff.ts";
import type { BundleStatus, CaptureBundle, CaptureImage, OutboundJob } from "../../../../packages/shared/src/domain/types.ts";
import { bundleStatuses } from "../../../../packages/shared/src/domain/types.ts";
import type { LocalPersistence } from "./local-store.ts";
import type { RemoteSyncApi } from "./remote-api.ts";
import { createOutboundJob } from "./local-store.ts";
import { resizeForUpload } from "./resize.ts";
import { SyncLog } from "./sync-log.ts";

/**
 * Status progression rank — higher means further along the pipeline.
 * Handlers must never downgrade a bundle to an earlier status.
 */
const STATUS_RANK = new Map<BundleStatus, number>(
  bundleStatuses.map((s, i) => [s, i])
);

function isStatusAdvance(current: BundleStatus, next: BundleStatus): boolean {
  return (STATUS_RANK.get(next) ?? 0) >= (STATUS_RANK.get(current) ?? 0);
}

/** After this many attempts, mark the job dead and the bundle failed. */
const MAX_ATTEMPTS = 10;

/**
 * Poll schedule: ~1.5× growth capped at 120s.
 * 1, 1.5, 2.5, 4, 6, 9, 14, 21, 32, 48, 72, 108, 120, 120, ...
 * With ~40 attempts this covers about 1 hour of polling.
 */
const POLL_SCHEDULE_MS = [1000, 1500, 2500, 4000, 6000, 9000, 14000, 21000, 32000, 48000, 72000, 108000, 120000];
const MAX_POLL_ATTEMPTS = 40;

/**
 * Upload/finalize retry schedule — capped at 30s.
 * The user is watching the progress indicator, so long delays feel broken.
 */
const UPLOAD_SCHEDULE_MS = [1000, 2000, 4000, 8000, 15000, 30000];

/**
 * Which failures are worth another try.
 * Retryable: transient network, upload session expired, 5xx server.
 * NOT retryable: malformed local data, auth revoked, field validation failure.
 */
function isRetryableError(error: unknown): boolean {
  if (!(error instanceof Error)) return true;
  const msg = error.message.toLowerCase();

  // Non-retryable: auth/permission failures
  if (msg.includes("401") || msg.includes("403") || msg.includes("auth revoked") || msg.includes("unauthorized")) {
    return false;
  }

  // Non-retryable: validation errors
  if (msg.includes("validation") || msg.includes("malformed") || msg.includes("invalid")) {
    return false;
  }

  // Non-retryable: 4xx client errors (except 408 timeout, 429 rate limit)
  const statusMatch = msg.match(/\b(4\d{2})\b/);
  if (statusMatch) {
    const status = Number(statusMatch[1]);
    if (status !== 408 && status !== 429) {
      return false;
    }
  }

  // Retryable: network errors, 5xx, timeouts, rate limits
  return true;
}

export class ForegroundSyncEngine {
  readonly #persistence: LocalPersistence;
  readonly #api: RemoteSyncApi;
  readonly #now: () => string;
  readonly #random: () => number;
  readonly log = new SyncLog();
  #inflight = 0;
  static readonly MAX_INFLIGHT = 2;

  constructor(
    persistence: LocalPersistence,
    api: RemoteSyncApi,
    now: () => string = () => new Date().toISOString(),
    random: () => number = Math.random
  ) {
    this.#persistence = persistence;
    this.#api = api;
    this.#now = now;
    this.#random = random;
  }

  async runPass(): Promise<OutboundJob | null> {
    if (this.#inflight >= ForegroundSyncEngine.MAX_INFLIGHT) {
      return null;
    }
    this.#inflight += 1;
    try {
      return await this.#runPassInner();
    } finally {
      this.#inflight -= 1;
    }
  }

  #jobTag(job: OutboundJob): string {
    const bid = job.bundleId.slice(0, 8);
    if (job.type === "upload_image") return `upload ${bid}/${String(job.payload.imageId).slice(0, 8)}`;
    if (job.type === "finalize_bundle") return `finalize ${bid}`;
    if (job.type === "poll_entry_status") return `poll ${bid}`;
    return `${job.type} ${bid}`;
  }

  async #runPassInner(): Promise<OutboundJob | null> {
    const nowIso = this.#now();
    const job = await this.#persistence.leaseNextOutboundJob(nowIso, 30_000);
    if (!job) {
      return null;
    }

    const tag = this.#jobTag(job);
    const t0 = Date.now();
    this.log.add("start", `${tag} attempt=${job.attemptCount}`);

    try {
      if (job.type === "upload_image") {
        await this.#handleUploadImage(job);
      } else if (job.type === "finalize_bundle") {
        await this.#handleFinalizeBundle(job);
      } else if (job.type === "poll_entry_status") {
        await this.#handlePollEntry(job);
      } else {
        job.state = "done";
        await this.#persistence.updateOutboundJob(job);
      }
      this.log.add("done", tag, Date.now() - t0);
      return job;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Sync error";
      const permanent = !isRetryableError(error);
      const exhausted = job.attemptCount + 1 >= MAX_ATTEMPTS;

      if (permanent || exhausted) {
        job.state = "dead";
        job.payload = {
          ...job.payload,
          lastError: permanent ? errorMsg : `Gave up after ${job.attemptCount + 1} attempts: ${errorMsg}`
        };
        await this.#persistence.updateOutboundJob(job);
        await this.#failBundle(job.bundleId, String(job.payload.lastError));
        this.log.add("dead", `${tag} ${permanent ? "permanent" : "exhausted"}: ${errorMsg}`, Date.now() - t0);
        return job;
      }

      job.attemptCount += 1;
      job.state = "queued";
      job.leaseExpiresAt = null;
      const schedule = (job.type === "upload_image" || job.type === "finalize_bundle")
        ? UPLOAD_SCHEDULE_MS
        : undefined;
      job.nextAttemptAt = nextRetryIso(nowIso, job.attemptCount - 1, this.#random, schedule);
      job.payload = {
        ...job.payload,
        lastError: errorMsg
      };
      await this.#persistence.updateOutboundJob(job);
      this.log.add("retry", `${tag} #${job.attemptCount} next=${job.nextAttemptAt.slice(11, 19)}: ${errorMsg}`, Date.now() - t0);
      return job;
    }
  }

  async #failBundle(bundleId: string, errorMsg: string): Promise<void> {
    const bundle = await this.#persistence.getBundle(bundleId);
    if (bundle && bundle.status !== "filed") {
      await this.#persistence.saveBundle({
        ...bundle,
        status: "failed",
        lastError: errorMsg
      });
    }
  }

  /**
   * Reset all stuck/dead jobs for a bundle and move it back to "finalized"
   * so the sync engine retries from scratch.
   */
  async retryBundle(bundleId: string): Promise<void> {
    const bundle = await this.#persistence.getBundle(bundleId);
    if (!bundle) return;

    const allJobs = await this.#persistence.listOutboundJobs();
    const bundleJobs = allJobs.filter((j) => j.bundleId === bundleId);

    // Kill all existing jobs for this bundle
    for (const job of bundleJobs) {
      if (job.state !== "done") {
        await this.#persistence.updateOutboundJob({ ...job, state: "dead" });
      }
    }

    // Reset bundle to finalized and re-create outbound jobs
    const nowIso = this.#now();
    const images = await this.#persistence.getBundleImages(bundleId);

    // Reset image upload status for images that weren't confirmed
    for (const image of images) {
      if (image.uploadedAt === null) continue;
      // Keep uploaded images as-is; only re-upload if needed
    }

    const needsUpload = images.some((img) => img.uploadedAt === null);
    const needsFinalize = !bundle.remoteEntryId;
    const needsPoll = !!bundle.remoteEntryId;

    await this.#persistence.saveBundle({
      ...bundle,
      status: needsUpload ? "finalized" : needsFinalize ? "uploaded" : bundle.status === "failed" ? "remote_created" : bundle.status,
      lastError: null,
      uploadAttempts: 0
    });

    if (needsUpload) {
      for (const image of images) {
        if (image.uploadedAt !== null) continue;
        await this.#persistence.addOutboundJob(
          createOutboundJob("upload_image", bundleId, { imageId: image.id }, nowIso, `bundle:${bundleId}:image:${image.id}:retry:${nowIso}`)
        );
      }
    }

    if (needsFinalize) {
      await this.#persistence.addOutboundJob(
        createOutboundJob("finalize_bundle", bundleId, {}, nowIso, `bundle:${bundleId}:finalize:retry:${nowIso}`)
      );
    }

    if (needsPoll) {
      await this.#persistence.addOutboundJob(
        createOutboundJob("poll_entry_status", bundleId, { entryId: bundle.remoteEntryId }, nowIso, `entry:${bundle.remoteEntryId}:poll:retry:${nowIso}`)
      );
    }
  }

  async #requireBundle(bundleId: string): Promise<CaptureBundle> {
    const bundle = await this.#persistence.getBundle(bundleId);
    if (!bundle) {
      throw new Error(`Unknown bundle ${bundleId}`);
    }
    return bundle;
  }

  async #requireImage(imageId: string): Promise<CaptureImage> {
    const image = await this.#persistence.getImage(imageId);
    if (!image) {
      throw new Error(`Unknown image ${imageId}`);
    }
    return image;
  }

  async #handleUploadImage(job: OutboundJob): Promise<void> {
    const bundle = await this.#requireBundle(job.bundleId);
    const imageId = String(job.payload.imageId);
    const image = await this.#requireImage(imageId);
    const rawBytes = await this.#persistence.readImageBytes(image.localUri);
    const tag = `${bundle.id.slice(0, 8)}/${imageId.slice(0, 8)}`;

    const bytes = await resizeForUpload(rawBytes, image.mimeType);
    const rawKb = Math.round(rawBytes.byteLength / 1024);
    const kb = Math.round(bytes.byteLength / 1024);
    if (kb !== rawKb) {
      this.log.add("step", `${tag} resize ${rawKb}KB->${kb}KB`);
    }

    let t = Date.now();
    await this.#api.registerBundle(bundle);
    this.log.add("step", `${tag} register ${Date.now() - t}ms`);

    t = Date.now();
    const upload = await this.#api.uploadImage(bundle, image, bytes);
    this.log.add("step", `${tag} PUT ${kb}KB ${Date.now() - t}ms`);

    t = Date.now();
    await this.#api.completeImageUpload(bundle, image, upload.objectKey);
    this.log.add("step", `${tag} complete ${Date.now() - t}ms`);

    await this.#persistence.updateImage({
      ...image,
      uploadedAt: this.#now(),
      remoteObjectKey: upload.objectKey
    });

    const images = await this.#persistence.getBundleImages(bundle.id);
    const allUploaded = images.every((candidate) => candidate.id === image.id ? true : candidate.uploadedAt !== null);
    const nextStatus: BundleStatus = allUploaded ? "uploaded" : "uploading";
    // Re-read bundle to avoid overwriting a status that advanced while we were uploading
    const fresh = await this.#persistence.getBundle(bundle.id);
    const currentStatus = fresh?.status ?? bundle.status;
    if (isStatusAdvance(currentStatus, nextStatus)) {
      await this.#persistence.saveBundle({
        ...(fresh ?? bundle),
        status: nextStatus
      });
    }

    job.state = "done";
    job.leaseExpiresAt = null;
    await this.#persistence.updateOutboundJob(job);

    if (allUploaded) {
      const existingJobs = await this.#persistence.listOutboundJobs();
      const hasFinalize = existingJobs.some(
        (j) => j.bundleId === bundle.id && j.type === "finalize_bundle" && j.state !== "dead"
      );
      if (!hasFinalize) {
        await this.#persistence.addOutboundJob(
          createOutboundJob("finalize_bundle", bundle.id, {}, this.#now(), `bundle:${bundle.id}:finalize`)
        );
      }
    }
  }

  async #handleFinalizeBundle(job: OutboundJob): Promise<void> {
    const bundle = await this.#requireBundle(job.bundleId);
    const images = await this.#persistence.getBundleImages(bundle.id);
    if (images.some((image) => image.uploadedAt === null)) {
      const pending = images.filter((i) => i.uploadedAt === null).length;
      if (job.attemptCount + 1 >= MAX_ATTEMPTS) {
        job.state = "dead";
        job.payload = { ...job.payload, lastError: `Images not uploaded after ${job.attemptCount + 1} attempts` };
        await this.#persistence.updateOutboundJob(job);
        await this.#failBundle(job.bundleId, String(job.payload.lastError));
        return;
      }
      job.attemptCount += 1;
      job.state = "queued";
      job.leaseExpiresAt = null;
      job.nextAttemptAt = nextRetryIso(this.#now(), job.attemptCount - 1, this.#random, UPLOAD_SCHEDULE_MS);
      await this.#persistence.updateOutboundJob(job);
      this.log.add("wait", `finalize ${bundle.id.slice(0, 8)} ${pending} images pending, next=${job.nextAttemptAt.slice(11, 19)}`);
      return;
    }

    const result = await this.#api.finalizeBundle(bundle);
    const freshBundle = await this.#persistence.getBundle(bundle.id);
    const curStatus = freshBundle?.status ?? bundle.status;
    if (isStatusAdvance(curStatus, "remote_created")) {
      await this.#persistence.saveBundle({
        ...(freshBundle ?? bundle),
        status: "remote_created",
        remoteEntryId: result.entryId
      });
    }

    job.state = "done";
    job.leaseExpiresAt = null;
    await this.#persistence.updateOutboundJob(job);
    await this.#persistence.addOutboundJob(
      createOutboundJob("poll_entry_status", bundle.id, { entryId: result.entryId }, this.#now(), `entry:${result.entryId}:poll`)
    );
  }

  async #handlePollEntry(job: OutboundJob): Promise<void> {
    const bundle = await this.#requireBundle(job.bundleId);
    const entryId = String(job.payload.entryId ?? bundle.remoteEntryId ?? "");
    if (!entryId) {
      throw new Error("Missing remote entry id");
    }

    const entry = await this.#api.fetchEntry(entryId);
    const terminal = entry.status === "filed";
    const needsReview = entry.reviewRequired;
    const bundleStatus = terminal ? "filed" : needsReview ? "review_required" : "parse_pending";

    await this.#persistence.saveBundle({
      ...bundle,
      remoteEntryId: entry.id,
      status: bundleStatus
    });

    if (terminal || needsReview) {
      job.state = "done";
      job.leaseExpiresAt = null;
      await this.#persistence.updateOutboundJob(job);
      return;
    }

    // Not terminal — keep polling or give up
    if (job.attemptCount + 1 >= MAX_POLL_ATTEMPTS) {
      job.state = "dead";
      job.payload = { ...job.payload, lastError: `Timed out polling after ${job.attemptCount + 1} attempts` };
      await this.#persistence.updateOutboundJob(job);
      await this.#failBundle(job.bundleId, String(job.payload.lastError));
      return;
    }

    job.attemptCount += 1;
    job.state = "queued";
    job.leaseExpiresAt = null;
    job.nextAttemptAt = nextRetryIso(this.#now(), job.attemptCount - 1, this.#random, POLL_SCHEDULE_MS);
    await this.#persistence.updateOutboundJob(job);
  }
}
