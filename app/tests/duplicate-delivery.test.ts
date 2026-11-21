import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { finalizeRemoteBundleCore } from "../apps/api/src/core.ts";
import { MemoryApiRepository } from "../apps/api/src/memory-repo.ts";
import type { CaptureImage } from "../packages/shared/src/domain/types.ts";

test("duplicate finalize requests create exactly one entry", async () => {
  const repository = new MemoryApiRepository();
  const nowIso = "2025-01-01T00:00:00.000Z";
  const bundle = repository.seedBundle(
    {
      bundleId: "bundle-1",
      sessionId: "session-1",
      libraryId: "fopal",
      signed: true,
      bundleHash: "hash-1",
      finalizedAt: nowIso
    },
    nowIso
  );

  const image: CaptureImage = {
    id: "image-1",
    bundleId: bundle.id,
    orderIndex: 0,
    localUri: "local://bundle-1/image-1",
    thumbUri: null,
    mimeType: "image/jpeg",
    width: 1200,
    height: 1600,
    bytes: 1024,
    sha256: "sha",
    uploadedAt: nowIso,
    remoteObjectKey: "bundles/bundle-1/image-1"
  };

  repository.seedImage(image);

  const first = await finalizeRemoteBundleCore(repository, { bundleId: bundle.id }, nowIso, randomUUID);
  const second = await finalizeRemoteBundleCore(repository, { bundleId: bundle.id }, nowIso, randomUUID);

  assert.equal(first.id, second.id);
  // What the volunteer marked at capture is on the entry, as a volunteer's word.
  assert.equal(first.signed, true);
  assert.equal(first.fieldSources.signed, "manual");
  assert.equal(repository.entries.size, 1);
  assert.equal(repository.jobs.length, 1);
});
