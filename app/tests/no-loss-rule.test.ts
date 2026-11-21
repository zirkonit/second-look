import test from "node:test";
import assert from "node:assert/strict";
import { canPurgeBundle } from "../apps/client/src/domain/local-store.ts";
import type { CaptureBundle, CaptureImage } from "../packages/shared/src/domain/types.ts";

// The no-loss rule: a book leaves the phone only once the server has all of it.

function makeBundle(overrides: Partial<CaptureBundle> = {}): CaptureBundle {
  return {
    id: "bundle-1",
    sessionId: "session-1",
    libraryId: "fopal",
    status: "filed",
    signed: false,
    createdAt: "2025-01-01T00:00:00.000Z",
    finalizedAt: "2025-01-01T00:01:00.000Z",
    lastError: null,
    nextRetryAt: null,
    uploadAttempts: 1,
    remoteEntryId: "entry-1",
    bundleHash: "hash-1",
    ...overrides
  };
}

function makeImage(overrides: Partial<CaptureImage> = {}): CaptureImage {
  return {
    id: "image-1",
    bundleId: "bundle-1",
    orderIndex: 0,
    localUri: "local://bundle-1/image-1",
    thumbUri: null,
    mimeType: "image/jpeg",
    width: 1200,
    height: 1600,
    bytes: 1024,
    sha256: "abc",
    uploadedAt: "2025-01-01T00:02:00.000Z",
    remoteObjectKey: "bundles/bundle-1/image-1",
    ...overrides
  };
}

test("bundle can be purged when all conditions are met", () => {
  const bundle = makeBundle();
  const images = [makeImage()];
  assert.equal(canPurgeBundle(bundle, images), true);
});

test("bundle cannot be purged before the server has filed it", () => {
  assert.equal(canPurgeBundle(makeBundle({ status: "review_required" }), [makeImage()]), false);
  assert.equal(canPurgeBundle(makeBundle({ status: "uploaded" }), [makeImage()]), false);
  assert.equal(canPurgeBundle(makeBundle({ status: "failed" }), [makeImage()]), false);
});

test("bundle cannot be purged if remoteEntryId is missing", () => {
  const bundle = makeBundle({ remoteEntryId: null });
  assert.equal(canPurgeBundle(bundle, [makeImage()]), false);
});

test("bundle cannot be purged if any image is not uploaded", () => {
  const images = [
    makeImage({ id: "i1", uploadedAt: "2025-01-01T00:02:00.000Z" }),
    makeImage({ id: "i2", uploadedAt: null })
  ];
  assert.equal(canPurgeBundle(makeBundle(), images), false);
});
