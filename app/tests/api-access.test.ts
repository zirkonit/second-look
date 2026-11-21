import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { accessToken, WrongCodeLimiter } from "../apps/api/src/access.ts";
import { MemoryApiRepository, MemoryIdempotencyStore } from "../apps/api/src/memory-repo.ts";
import { createApiServer, type ApiOptions } from "../apps/api/src/server.ts";

async function start(options: ApiOptions): Promise<{ base: string; close: () => Promise<void> }> {
  const storageDir = mkdtempSync(join(tmpdir(), "second-look-storage-"));
  const server = createApiServer(new MemoryApiRepository(), new MemoryIdempotencyStore(), { storageDir, ...options });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return {
    base: `http://127.0.0.1:${port}`,
    close: () => new Promise<void>((resolve) => { server.closeAllConnections(); server.close(() => resolve()); })
  };
}

test("without an access code the API is open", async () => {
  const api = await start({});
  try {
    assert.deepEqual(await (await fetch(`${api.base}/v1/access`)).json(), { required: false, signedIn: true });
    assert.equal((await fetch(`${api.base}/v1/export.csv`)).status, 200);
  } finally {
    await api.close();
  }
});

test("with an access code, nothing but the sign-in is reachable until the code is given", async () => {
  const api = await start({ accessCode: "blue heron 42" });
  try {
    assert.deepEqual(await (await fetch(`${api.base}/v1/access`)).json(), { required: true, signedIn: false });
    assert.equal((await fetch(`${api.base}/health`)).status, 200);
    assert.equal((await fetch(`${api.base}/v1/export.csv`)).status, 401);
    assert.equal((await fetch(`${api.base}/v1/entries/status`)).status, 401);
    assert.equal((await fetch(`${api.base}/v1/storage/bundles/b/i`, { method: "PUT", body: "x" })).status, 401);

    const signIn = (code: string) => fetch(`${api.base}/v1/sign-in`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code })
    });
    const wrong = await signIn("blue heron 43");
    assert.equal(wrong.status, 401);
    assert.match(((await wrong.json()) as { error: string }).error, /not the access code/);

    // A phone keyboard may add a space; the code itself has to match exactly.
    const right = await signIn(" blue heron 42 ");
    assert.equal(right.status, 200);
    const { token } = (await right.json()) as { token: string };
    assert.equal(token, accessToken("blue heron 42"));
    assert.notEqual(token, "blue heron 42", "the token is not the code");

    const headers = { authorization: `Bearer ${token}` };
    assert.deepEqual(await (await fetch(`${api.base}/v1/access`, { headers })).json(), { required: true, signedIn: true });
    const csv = await fetch(`${api.base}/v1/export.csv`, { headers });
    assert.equal(csv.status, 200);
    assert.match(await csv.text(), /^added,title,/);

    // A token made from another code, or the code itself as a token, opens nothing.
    for (const bad of [accessToken("another code"), "blue heron 42"]) {
      assert.equal((await fetch(`${api.base}/v1/export.csv`, { headers: { authorization: `Bearer ${bad}` } })).status, 401);
    }
  } finally {
    await api.close();
  }
});

test("ten wrong codes from one address lock it out for the rest of ten minutes", () => {
  const limiter = new WrongCodeLimiter();
  const start = Date.parse("2026-11-20T12:00:00.000Z");
  for (let i = 0; i < 9; i += 1) limiter.note("10.0.0.1", start + i * 1000);
  assert.equal(limiter.blocked("10.0.0.1", start + 10_000), false);
  limiter.note("10.0.0.1", start + 10_000);
  assert.equal(limiter.blocked("10.0.0.1", start + 11_000), true);
  assert.equal(limiter.blocked("10.0.0.2", start + 11_000), false, "another phone is not affected");
  assert.equal(limiter.blocked("10.0.0.1", start + 10 * 60_000 + 10_001), false);
});

test("the built client is served from the same address, without the code, and photographs are stored", async () => {
  const clientDir = mkdtempSync(join(tmpdir(), "second-look-client-"));
  mkdirSync(join(clientDir, "assets"));
  writeFileSync(join(clientDir, "index.html"), "<!doctype html><title>Second Look</title>");
  writeFileSync(join(clientDir, "assets", "app-abc123.js"), "console.log(1)");
  writeFileSync(join(clientDir, "..", "second-look-secret.txt"), "not for serving");
  const api = await start({ accessCode: "blue heron 42", clientDir });
  try {
    const shell = await fetch(`${api.base}/`);
    assert.equal(shell.status, 200);
    assert.match(shell.headers.get("content-type") ?? "", /text\/html/);
    assert.equal(shell.headers.get("cache-control"), "no-cache");
    const asset = await fetch(`${api.base}/assets/app-abc123.js`);
    assert.equal(asset.status, 200);
    assert.match(asset.headers.get("cache-control") ?? "", /immutable/);
    // A path with no file behind it is the app's to route; a missing asset is not found.
    assert.match(await (await fetch(`${api.base}/books/123`)).text(), /Second Look/);
    assert.equal((await fetch(`${api.base}/assets/gone.js`)).status, 404);
    // Nothing outside the client directory is served.
    assert.equal((await fetch(`${api.base}/%2e%2e%2fsecond-look-secret.txt`)).status, 404);
    // The API behind it still wants the code.
    assert.equal((await fetch(`${api.base}/v1/export.csv`)).status, 401);

    const headers = { authorization: `Bearer ${accessToken("blue heron 42")}` };
    const put = await fetch(`${api.base}/v1/storage/bundles/b1/i1`, { method: "PUT", headers, body: new Uint8Array([1, 2, 3]) });
    assert.equal(put.status, 200);
    const got = await fetch(`${api.base}/v1/storage/bundles/b1/i1`, { headers });
    assert.deepEqual([...new Uint8Array(await got.arrayBuffer())], [1, 2, 3]);
    assert.equal((await fetch(`${api.base}/v1/storage/bundles/b1/none`, { headers })).status, 404);
  } finally {
    await api.close();
  }
});
