import test from "node:test";
import assert from "node:assert/strict";
import { bundleRegisterSchema, sessionCreateSchema } from "../packages/shared/src/schema/api.ts";
import { registerBundleCore, createOrReuseSessionCore } from "../apps/api/src/core.ts";
import { MemoryApiRepository } from "../apps/api/src/memory-repo.ts";

// Zod strips any field a schema does not declare, silently. A field the API
// needs but the schema forgot arrives as undefined and fails far from its
// cause (once, a NOT NULL column in the store). These tests pin the schemas
// to the fields the API consumes.

test("bundleRegisterSchema preserves libraryId end-to-end into the stored bundle", async () => {
  // The exact JSON the client posts in HttpRemoteSyncApi.registerBundle.
  const clientPayload = {
    bundleId: "11111111-1111-4111-8111-111111111111",
    sessionId: "22222222-2222-4222-8222-222222222222",
    libraryId: "home",
    signed: true,
    bundleHash: "hash-abc",
    finalizedAt: "2026-04-07T12:00:00.000Z",
    idempotencyKey: "bundle:11111111-1111-4111-8111-111111111111"
  };

  const parsed = bundleRegisterSchema.parse(clientPayload);
  assert.equal(parsed.libraryId, "home", "Zod must not strip libraryId");
  assert.equal(parsed.signed, true, "Zod must not strip signed");

  const repository = new MemoryApiRepository();
  const result = await registerBundleCore(repository, parsed, "2026-04-07T12:00:01.000Z");

  assert.equal(result.bundle.libraryId, "home");
  assert.equal(result.bundle.id, clientPayload.bundleId);

  const stored = await repository.getBundle(clientPayload.bundleId);
  assert.ok(stored, "bundle must be persisted");
  assert.equal(stored.libraryId, "home");
  assert.equal(stored.signed, true);
});

test("bundleRegisterSchema defaults libraryId to fopal, and signed to false", () => {
  const bare = {
    bundleId: "33333333-3333-4333-8333-333333333333",
    sessionId: "44444444-4444-4444-8444-444444444444",
    bundleHash: "hash-def",
    finalizedAt: "2026-04-07T12:00:00.000Z",
    idempotencyKey: "bundle:33333333-3333-4333-8333-333333333333"
  };

  const parsed = bundleRegisterSchema.parse(bare);
  assert.equal(parsed.libraryId, "fopal");
  assert.equal(parsed.signed, false);
});

test("sessionCreateSchema preserves libraryId and defaults to fopal", async () => {
  const payload = {
    deviceId: "device-xyz",
    operatorId: null,
    libraryId: "home"
  };
  const parsed = sessionCreateSchema.parse(payload);
  assert.equal(parsed.libraryId, "home");

  const repository = new MemoryApiRepository();
  const session = await createOrReuseSessionCore(repository, parsed, "2026-04-07T12:00:00.000Z");
  assert.equal(session.libraryId, "home");

  // A payload without libraryId still validates and falls back.
  const bare = sessionCreateSchema.parse({ deviceId: "phone-1", operatorId: null });
  assert.equal(bare.libraryId, "fopal");
});
