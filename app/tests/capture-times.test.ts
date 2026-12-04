import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { accessToken } from "../apps/api/src/access.ts";
import { recordCaptureTimesCore, registerBundleCore } from "../apps/api/src/core.ts";
import { MemoryApiRepository, MemoryIdempotencyStore } from "../apps/api/src/memory-repo.ts";
import { createApiServer } from "../apps/api/src/server.ts";
import { reportCaptureTimes, type ReportedStore } from "../apps/client/src/domain/capture-times.ts";
import { CaptureCoordinator } from "../apps/client/src/domain/capture-store.ts";
import { InMemoryLocalPersistence } from "../apps/client/src/domain/local-store.ts";
import { HttpRemoteSyncApi } from "../apps/client/src/domain/remote-api.ts";
import { bundleRegisterSchema } from "../packages/shared/src/schema/api.ts";

const BOOK = "11111111-1111-4111-8111-111111111111";
const OTHER = "33333333-3333-4333-8333-333333333333";
const SESSION = "22222222-2222-4222-8222-222222222222";

/** A book as a client that predates `firstPhotoAt` registered it. */
function olderClientPayload(bundleId: string) {
  return {
    bundleId,
    sessionId: SESSION,
    bundleHash: "hash",
    finalizedAt: "2026-12-04T21:45:41.000Z",
    idempotencyKey: `bundle:${bundleId}`
  };
}

class MemoryReported implements ReportedStore {
  values = new Map<string, string>();
  getItem(key: string): string | null { return this.values.get(key) ?? null; }
  setItem(key: string, value: string): void { this.values.set(key, value); }
}

test("a book registered with its first-photograph time keeps it; an older client's book has none", async () => {
  const repository = new MemoryApiRepository();
  const withTime = bundleRegisterSchema.parse({ ...olderClientPayload(BOOK), firstPhotoAt: "2026-12-04T21:45:20.000Z" });
  const without = bundleRegisterSchema.parse(olderClientPayload(OTHER));
  assert.equal(without.firstPhotoAt, null);

  await registerBundleCore(repository, withTime, "2026-12-04T21:45:42.000Z");
  await registerBundleCore(repository, without, "2026-12-04T21:45:42.000Z");
  assert.equal((await repository.getBundle(BOOK))?.firstPhotoAt, "2026-12-04T21:45:20.000Z");
  assert.equal((await repository.getBundle(OTHER))?.firstPhotoAt, null);
  // The server's own clock still says when the book arrived.
  assert.equal((await repository.getBundle(BOOK))?.createdAt, "2026-12-04T21:45:42.000Z");
});

test("a reported time fills the gap and nothing else, once", async () => {
  const repository = new MemoryApiRepository();
  await registerBundleCore(repository, bundleRegisterSchema.parse(olderClientPayload(BOOK)), "2026-12-04T21:45:42.000Z");
  const before = await repository.getBundle(BOOK);

  const first = await recordCaptureTimesCore(repository, {
    bundles: [
      { bundleId: BOOK, firstPhotoAt: "2026-12-04T21:45:20.000Z" },
      { bundleId: OTHER, firstPhotoAt: "2026-12-04T21:44:00.000Z" } // never uploaded
    ]
  });
  assert.deepEqual(first, { recorded: [BOOK], alreadyHad: [], skipped: [OTHER] });
  assert.deepEqual(await repository.getBundle(BOOK), { ...before, firstPhotoAt: "2026-12-04T21:45:20.000Z" });

  const again = await recordCaptureTimesCore(repository, { bundles: [{ bundleId: BOOK, firstPhotoAt: "2026-12-04T21:00:00.000Z" }] });
  assert.deepEqual(again, { recorded: [], alreadyHad: [BOOK], skipped: [] });
  assert.equal((await repository.getBundle(BOOK))?.firstPhotoAt, "2026-12-04T21:45:20.000Z", "the first report stands");
});

test("a first photograph later than the book's closing is not believed", async () => {
  const repository = new MemoryApiRepository();
  await registerBundleCore(repository, bundleRegisterSchema.parse(olderClientPayload(BOOK)), "2026-12-04T21:45:42.000Z");
  const reply = await recordCaptureTimesCore(repository, { bundles: [{ bundleId: BOOK, firstPhotoAt: "2026-12-04T21:46:00.000Z" }] });
  assert.deepEqual(reply, { recorded: [], alreadyHad: [], skipped: [BOOK] });
  assert.equal((await repository.getBundle(BOOK))?.firstPhotoAt, null);
});

test("the phone reports the books it has closed, over HTTP, behind the sign-in, and only once", async () => {
  const repository = new MemoryApiRepository();
  const server = createApiServer(repository, new MemoryIdempotencyStore(), {
    storageDir: mkdtempSync(join(tmpdir(), "second-look-storage-")),
    accessCode: "blue heron 42"
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    // The phone: one book closed, a second still open in front of the camera.
    const persistence = new InMemoryLocalPersistence();
    // The clock is read for: the session, the first photograph, the second, the closing, the next book.
    const clock = ["2026-12-04T21:45:19.000Z", "2026-12-04T21:45:20.000Z", "2026-12-04T21:45:30.000Z", "2026-12-04T21:45:41.000Z", "2026-12-04T21:46:05.000Z"];
    const coordinator = new CaptureCoordinator(persistence, () => clock.shift() ?? "2026-12-04T21:50:00.000Z");
    const photo = { deviceId: "phone", operatorId: null, libraryId: "fopal", bytes: new Uint8Array([1]), mimeType: "image/jpeg", width: 1, height: 1, signed: false };
    const closed = (await coordinator.capture(photo)).bundle;
    await coordinator.capture(photo);
    await coordinator.finalizeCurrentBundle("phone", null);
    const open = (await coordinator.capture(photo)).bundle;
    assert.equal(closed.createdAt, "2026-12-04T21:45:20.000Z");

    // The server knows the closed book the way an older client registered it.
    await registerBundleCore(repository, bundleRegisterSchema.parse({ ...olderClientPayload(closed.id), sessionId: closed.sessionId }), "2026-12-04T21:45:42.000Z");

    const signedOut = await fetch(`${base}/v1/bundles/capture-times`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ bundles: [] })
    });
    assert.equal(signedOut.status, 401);

    const calls: number[] = [];
    const realFetch = globalThis.fetch;
    globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      headers.set("authorization", `Bearer ${accessToken("blue heron 42")}`);
      if (String(input).endsWith("/v1/bundles/capture-times")) calls.push(JSON.parse(String(init?.body)).bundles.length);
      return realFetch(input, { ...init, headers });
    }) as typeof fetch;
    try {
      const api = new HttpRemoteSyncApi(base);
      const reported = new MemoryReported();
      assert.equal(await reportCaptureTimes(persistence, api, reported), 1);
      assert.equal((await repository.getBundle(closed.id))?.firstPhotoAt, "2026-12-04T21:45:20.000Z");
      assert.equal(await repository.getBundle(open.id), null, "a book still being photographed is not reported");

      assert.equal(await reportCaptureTimes(persistence, api, reported), 0);
      assert.deepEqual(calls, [1], "nothing is sent the second time");

      // A phone that lost its note of what it reported asks again; the server keeps what it has.
      assert.equal(await reportCaptureTimes(persistence, api, new MemoryReported()), 0);
      assert.equal((await repository.getBundle(closed.id))?.firstPhotoAt, "2026-12-04T21:45:20.000Z");
    } finally {
      globalThis.fetch = realFetch;
    }
    // The phone's own record is as it was.
    assert.equal((await persistence.getBundle(closed.id))?.createdAt, "2026-12-04T21:45:20.000Z");
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
