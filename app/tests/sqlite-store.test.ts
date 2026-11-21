import assert from "node:assert/strict";
import test from "node:test";
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { databasePath, storageRoot } from "../packages/db/src/paths.ts";
import { SqliteStore } from "../packages/db/src/sqlite-store.ts";
import { createEntryFromBundle } from "../packages/shared/src/domain/merge.ts";

const run = promisify(execFile);

test("the store lives in the directory SECOND_LOOK_DATA names, and keeps a book as it was saved", async () => {
  const dir = mkdtempSync(join(tmpdir(), "second-look-data-"));
  const before = process.env.SECOND_LOOK_DATA;
  process.env.SECOND_LOOK_DATA = dir;
  try {
    assert.equal(databasePath(), join(dir, "second-look.sqlite"));
    assert.equal(storageRoot(), join(dir, "storage"));
    const store = new SqliteStore();
    assert.ok(existsSync(join(dir, "second-look.sqlite")));

    const entry = { ...createEntryFromBundle("bundle-1", "entry-1", "2026-11-20T10:00:00.000Z"), title: "Giving", signed: true };
    await store.saveEntry(entry);
    assert.deepEqual(await store.getEntry("entry-1"), entry);
    assert.deepEqual(await store.findEntryByBundleId("bundle-1"), entry);

    await store.enqueueJob("entry-1", "metadata_extract", 1, "test");
    await store.enqueueJob("entry-1", "metadata_extract", 1, "test"); // the same job twice is one job
    const leased = await store.leaseNextJob("2026-11-20T10:00:01.000Z");
    assert.equal(leased?.jobType, "metadata_extract");
    assert.equal(leased?.attempts, 1);
    assert.equal(await store.leaseNextJob("2026-11-20T10:00:02.000Z"), null);
  } finally {
    if (before === undefined) delete process.env.SECOND_LOOK_DATA;
    else process.env.SECOND_LOOK_DATA = before;
  }
});

test("the API, the worker and the pricer can all open a new database at the same moment", async () => {
  const dir = mkdtempSync(join(tmpdir(), "second-look-race-"));
  const module = pathToFileURL(resolve(import.meta.dirname, "../packages/db/src/sqlite-store.ts")).href;
  const script = `const { SqliteStore } = await import(${JSON.stringify(module)}); new SqliteStore(); console.log("opened");`;
  const opened = await Promise.all(
    Array.from({ length: 4 }, () =>
      run(process.execPath, ["--experimental-strip-types", "--no-warnings", "--input-type=module", "-e", script], {
        env: { ...process.env, SECOND_LOOK_DATA: dir }
      })
    )
  );
  for (const child of opened) assert.match(child.stdout, /opened/);
});
