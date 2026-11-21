import test from "node:test";
import assert from "node:assert/strict";
import { CaptureCoordinator } from "../apps/client/src/domain/capture-store.ts";
import { InMemoryLocalPersistence } from "../apps/client/src/domain/local-store.ts";
import { ForegroundSyncEngine } from "../apps/client/src/domain/sync-core.ts";
import { createEntryFromBundle } from "../packages/shared/src/domain/merge.ts";
import type { CaptureBundle, CaptureImage, Entry } from "../packages/shared/src/domain/types.ts";

class FakeRemoteApi {
  online = false;
  uploads: string[] = [];
  finalizeCount = 0;
  registeredSigned: boolean | null = null;

  async registerBundle(bundle: CaptureBundle): Promise<{ uploadPrefix: string }> {
    if (!this.online) {
      throw new Error("network offline");
    }
    this.registeredSigned = bundle.signed;
    return { uploadPrefix: `bundles/${bundle.id}` };
  }

  async uploadImage(_bundle: CaptureBundle, image: CaptureImage): Promise<{ objectKey: string }> {
    if (!this.online) {
      throw new Error("network offline");
    }
    this.uploads.push(image.id);
    return { objectKey: `bundles/object/${image.id}` };
  }

  async completeImageUpload(): Promise<void> {
    if (!this.online) {
      throw new Error("network offline");
    }
  }

  async finalizeBundle(bundle: CaptureBundle): Promise<{ entryId: string }> {
    if (!this.online) {
      throw new Error("network offline");
    }
    this.finalizeCount += 1;
    return { entryId: `entry-${bundle.id}` };
  }

  async fetchEntry(entryId: string): Promise<Entry> {
    if (!this.online) {
      throw new Error("network offline");
    }
    const entry = createEntryFromBundle("bundle-1", entryId, "2025-01-01T00:00:00.000Z");
    return {
      ...entry,
      status: "filed",
      updatedAt: "2025-01-01T00:10:00.000Z"
    };
  }
}

test("offline capture survives and syncs after connectivity returns", async () => {
  const persistence = new InMemoryLocalPersistence();
  let nowMs = Date.parse("2025-01-01T00:00:00.000Z");
  const now = () => new Date(nowMs).toISOString();
  const coordinator = new CaptureCoordinator(persistence, now);
  const api = new FakeRemoteApi();
  const engine = new ForegroundSyncEngine(persistence, api, now, () => 0);

  await coordinator.capture({
    deviceId: "device-1",
    operatorId: "operator-1",
    bytes: new Uint8Array([1, 2, 3]),
    mimeType: "image/jpeg",
    width: 1200,
    height: 1600,
    libraryId: "fopal",
    signed: false
  });

  // The volunteer notices the signature before the second photograph.
  await coordinator.capture({
    deviceId: "device-1",
    operatorId: "operator-1",
    bytes: new Uint8Array([4, 5, 6]),
    mimeType: "image/jpeg",
    width: 1200,
    height: 1600,
    libraryId: "fopal",
    signed: true
  });

  const finalized = await coordinator.finalizeCurrentBundle("device-1", "operator-1");
  assert.ok(finalized);
  assert.equal(finalized.signed, true);

  const firstJob = await engine.runPass();
  assert.equal(firstJob?.type, "upload_image");
  assert.equal(firstJob?.state, "queued");
  assert.equal(firstJob?.attemptCount, 1);

  api.online = true;
  for (let index = 0; index < 8; index += 1) {
    nowMs += 60_000;
    await engine.runPass();
  }

  const bundle = await persistence.getBundle(finalized!.id);
  const jobs = await persistence.listOutboundJobs();
  const images = await persistence.getBundleImages(finalized!.id);

  assert.equal(bundle?.status, "filed");
  assert.equal(api.registeredSigned, true);
  assert.equal(images.every((image) => image.uploadedAt !== null), true);
  assert.equal(api.finalizeCount, 1);
  assert.equal(jobs.every((job) => job.state === "done"), true);
});
