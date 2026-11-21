import type { CaptureBundle, CaptureImage } from "../../../../packages/shared/src/domain/types.ts";
import { uuid } from "./local-store.ts";
import {
  createDraftBundle,
  createOutboundJob,
  createSessionRecord,
  deriveSnapshot
} from "./local-store.ts";
import type { LocalPersistence } from "./local-store.ts";

export interface CaptureInput {
  deviceId: string;
  operatorId: string | null;
  libraryId: string;
  bytes: Uint8Array;
  mimeType: string;
  width: number;
  height: number;
  /** The volunteer has marked the book in hand as signed by its author. */
  signed: boolean;
}

export interface CaptureCoordinatorSnapshot {
  currentSessionId: string | null;
  latestBundleId: string | null;
}

export class CaptureCoordinator {
  readonly #persistence: LocalPersistence;
  readonly #now: () => string;

  constructor(persistence: LocalPersistence, now: () => string = () => new Date().toISOString()) {
    this.#persistence = persistence;
    this.#now = now;
  }

  async #sha256(bytes: Uint8Array): Promise<string> {
    // crypto.subtle requires a secure context (HTTPS); fall back to a simple hash
    if (typeof globalThis.crypto?.subtle?.digest === "function") {
      const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest))
        .map((value) => value.toString(16).padStart(2, "0"))
        .join("");
    }
    // Non-cryptographic fallback — sufficient for dedup/cache-busting, not security
    let h = 0x811c9dc5;
    for (let i = 0; i < bytes.length; i++) {
      h = Math.imul(h ^ bytes[i]!, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0").repeat(8);
  }

  async ensureSession(deviceId: string, operatorId: string | null, libraryId: string = "fopal"): Promise<string> {
    const existing = await this.#persistence.getLatestSession();
    if (existing && existing.libraryId === libraryId) {
      return existing.id;
    }

    const session = createSessionRecord(deviceId, operatorId, this.#now(), libraryId);
    await this.#persistence.saveSession(session);
    return session.id;
  }

  async capture(input: CaptureInput): Promise<{ bundle: CaptureBundle; image: CaptureImage }> {
    const sessionId = await this.ensureSession(input.deviceId, input.operatorId, input.libraryId);
    const nowIso = this.#now();
    const existingDraft = await this.#persistence.getActiveDraftBundle(sessionId);
    const bundle = existingDraft ?? createDraftBundle(sessionId, nowIso, input.libraryId);
    const bundleToPersist = {
      ...bundle,
      signed: input.signed
    };

    await this.#persistence.saveBundle(bundleToPersist);

    const images = await this.#persistence.getBundleImages(bundleToPersist.id);
    const imageId = uuid();
    const sha256 = await this.#sha256(input.bytes);
    const image: CaptureImage = {
      id: imageId,
      bundleId: bundleToPersist.id,
      orderIndex: images.length,
      localUri: `local://${bundleToPersist.id}/${imageId}`,
      thumbUri: null,
      mimeType: input.mimeType,
      width: input.width,
      height: input.height,
      bytes: input.bytes.byteLength,
      sha256,
      uploadedAt: null,
      remoteObjectKey: null
    };

    await this.#persistence.saveImage(image, input.bytes);
    return { bundle: bundleToPersist, image };
  }

  async getBundleImageCount(bundleId: string): Promise<number> {
    const images = await this.#persistence.getBundleImages(bundleId);
    return images.length;
  }

  /**
   * Close the book being photographed and queue its upload. `signed` is the
   * state of the capture screen's toggle at that moment; left out, the book
   * keeps what its last photograph recorded.
   */
  async finalizeCurrentBundle(
    deviceId: string,
    operatorId: string | null,
    libraryId: string = "fopal",
    signed?: boolean
  ): Promise<CaptureBundle | null> {
    const sessionId = await this.ensureSession(deviceId, operatorId, libraryId);
    const draft = await this.#persistence.getActiveDraftBundle(sessionId);
    if (!draft) {
      return null;
    }

    const nowIso = this.#now();
    const finalized: CaptureBundle = {
      ...draft,
      signed: signed ?? draft.signed,
      status: "finalized",
      finalizedAt: nowIso
    };

    await this.#persistence.saveBundle(finalized);
    const images = await this.#persistence.getBundleImages(finalized.id);
    for (const image of images) {
      await this.#persistence.addOutboundJob(
        createOutboundJob(
          "upload_image",
          finalized.id,
          { imageId: image.id },
          nowIso,
          `bundle:${finalized.id}:image:${image.id}`
        )
      );
    }

    // finalize_bundle job is created lazily by sync-core when the last image uploads

    return finalized;
  }

  async loadBundleImages(bundleId: string): Promise<CaptureImage[]> {
    return this.#persistence.getBundleImages(bundleId);
  }

  async readImageBytes(localUri: string): Promise<Uint8Array> {
    return this.#persistence.readImageBytes(localUri);
  }

  async purgeAll(): Promise<void> {
    await this.#persistence.purgeAll();
  }

  async loadSnapshot(libraryId: string = "fopal"): Promise<ReturnType<typeof deriveSnapshot>> {
    const session = await this.#persistence.getLatestSession();
    const bundles = await this.#persistence.listBundles();
    const jobs = await this.#persistence.listOutboundJobs();
    const bundleImages = new Map<string, CaptureImage[]>();

    for (const bundle of bundles) {
      bundleImages.set(bundle.id, await this.#persistence.getBundleImages(bundle.id));
    }

    return deriveSnapshot(session, bundles, jobs, bundleImages, libraryId);
  }
}
