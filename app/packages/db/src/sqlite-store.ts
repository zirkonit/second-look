/**
 * The store: one SQLite file shared by the API, the worker and the pricer.
 * Each row keeps its record as JSON, with the few columns the queries need
 * beside it. For one FOPAL sorting room this is the production store, not a
 * stand-in for one.
 */
import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { databasePath } from "./paths.ts";
import type {
  CaptureBundle,
  CaptureImage,
  Entry,
  EntryEvent,
  JobRun,
  SessionRecord,
} from "../../shared/src/domain/types.ts";

const SCHEMA = `
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS idempotency_records (
    scope TEXT NOT NULL,
    key TEXT NOT NULL,
    response_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (scope, key)
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    device_id TEXT NOT NULL,
    library_id TEXT NOT NULL DEFAULT 'fopal',
    started_at TEXT NOT NULL,
    session_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS capture_bundles (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL,
    library_id TEXT NOT NULL DEFAULT 'fopal',
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    finalized_at TEXT NULL,
    remote_entry_id TEXT NULL,
    bundle_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS capture_images (
    id TEXT PRIMARY KEY,
    bundle_id TEXT NOT NULL,
    order_index INTEGER NOT NULL,
    uploaded_at TEXT NULL,
    image_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS entries (
    id TEXT PRIMARY KEY,
    source_bundle_id TEXT NOT NULL UNIQUE,
    library_id TEXT NOT NULL DEFAULT 'fopal',
    version INTEGER NOT NULL,
    status TEXT NOT NULL,
    review_required INTEGER NOT NULL,
    updated_at TEXT NOT NULL,
    entry_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS entry_events (
    id TEXT PRIMARY KEY,
    entry_id TEXT NOT NULL,
    event_type TEXT NOT NULL,
    created_at TEXT NOT NULL,
    event_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS job_runs (
    id TEXT PRIMARY KEY,
    entry_id TEXT NOT NULL,
    job_type TEXT NOT NULL,
    input_version INTEGER NOT NULL,
    state TEXT NOT NULL,
    attempts INTEGER NOT NULL,
    provider TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    job_json TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_entries_updated_at ON entries(updated_at);
  CREATE INDEX IF NOT EXISTS idx_job_runs_state_updated_at ON job_runs(state, updated_at);
  CREATE INDEX IF NOT EXISTS idx_capture_images_bundle_id ON capture_images(bundle_id, order_index);
`;

function parseJson<T>(value: string): T {
  return JSON.parse(value) as T;
}

function nowIso(): string {
  return new Date().toISOString();
}

/**
 * The three services start together and each creates the schema. Switching a
 * new file to WAL needs an exclusive lock that SQLite does not wait for, so
 * the losers of that race see "database is locked": wait and try again.
 */
function createSchema(db: DatabaseSync): void {
  const pause = new Int32Array(new SharedArrayBuffer(4));
  for (let attempt = 1; ; attempt += 1) {
    try {
      db.exec(SCHEMA);
      return;
    } catch (error) {
      const locked = error instanceof Error && /locked|busy/i.test(error.message);
      if (!locked || attempt >= 40) throw error;
      Atomics.wait(pause, 0, 0, 250);
    }
  }
}

export class SqliteStore {
  readonly #database: DatabaseSync;

  constructor(path = databasePath()) {
    mkdirSync(dirname(path), { recursive: true });
    this.#database = new DatabaseSync(path);
    this.#database.exec("PRAGMA busy_timeout = 10000");
    createSchema(this.#database);
  }

  async read<T>(scope: string, key: string): Promise<T | null> {
    const row = this.#database
      .prepare("SELECT response_json FROM idempotency_records WHERE scope = ? AND key = ?")
      .get(scope, key) as { response_json: string } | undefined;

    return row ? parseJson<T>(row.response_json) : null;
  }

  async write<T>(scope: string, key: string, value: T): Promise<void> {
    this.#database
      .prepare(`
        INSERT INTO idempotency_records (scope, key, response_json, created_at)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(scope, key) DO UPDATE
          SET response_json = excluded.response_json,
              created_at = excluded.created_at
      `)
      .run(scope, key, JSON.stringify(value), nowIso());
  }

  async createOrReuseSession(
    input: { deviceId: string; operatorId: string | null; libraryId: string },
    currentNowIso: string
  ): Promise<SessionRecord> {
    const row = this.#database
      .prepare("SELECT session_json FROM sessions WHERE device_id = ? AND library_id = ? ORDER BY started_at DESC LIMIT 1")
      .get(input.deviceId, input.libraryId) as { session_json: string } | undefined;

    if (row) {
      return parseJson<SessionRecord>(row.session_json);
    }

    const session: SessionRecord = {
      id: randomUUID(),
      libraryId: input.libraryId,
      startedAt: currentNowIso,
      operatorId: input.operatorId,
      deviceId: input.deviceId,
      stats: {
        captured: 0,
        pendingUpload: 0,
        pendingReview: 0,
        filed: 0,
        failed: 0
      }
    };

    this.#database
      .prepare("INSERT INTO sessions (id, device_id, library_id, started_at, session_json) VALUES (?, ?, ?, ?, ?)")
      .run(session.id, session.deviceId, session.libraryId, session.startedAt, JSON.stringify(session));

    return session;
  }

  async upsertBundle(bundle: CaptureBundle): Promise<CaptureBundle> {
    this.#database
      .prepare(`
        INSERT INTO capture_bundles (id, session_id, library_id, status, created_at, finalized_at, remote_entry_id, bundle_json)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE
          SET session_id = excluded.session_id,
              library_id = excluded.library_id,
              status = excluded.status,
              created_at = excluded.created_at,
              finalized_at = excluded.finalized_at,
              remote_entry_id = excluded.remote_entry_id,
              bundle_json = excluded.bundle_json
      `)
      .run(
        bundle.id,
        bundle.sessionId,
        bundle.libraryId,
        bundle.status,
        bundle.createdAt,
        bundle.finalizedAt,
        bundle.remoteEntryId,
        JSON.stringify(bundle)
      );

    return bundle;
  }

  async getBundle(bundleId: string): Promise<CaptureBundle | null> {
    const row = this.#database
      .prepare("SELECT bundle_json FROM capture_bundles WHERE id = ?")
      .get(bundleId) as { bundle_json: string } | undefined;
    return row ? parseJson<CaptureBundle>(row.bundle_json) : null;
  }

  async getBundleImages(bundleId: string): Promise<CaptureImage[]> {
    const rows = this.#database
      .prepare("SELECT image_json FROM capture_images WHERE bundle_id = ? ORDER BY order_index ASC")
      .all(bundleId) as Array<{ image_json: string }>;
    return rows.map((row) => parseJson<CaptureImage>(row.image_json));
  }

  async markImageUploaded(
    input: {
      bundleId: string;
      imageId: string;
      objectKey: string;
      sha256: string;
      orderIndex: number;
      mimeType: string;
      width: number;
      height: number;
      bytes: number;
    },
    currentNowIso: string
  ): Promise<CaptureImage | null> {
    const existing = this.#database
      .prepare("SELECT image_json FROM capture_images WHERE id = ?")
      .get(input.imageId) as { image_json: string } | undefined;

    const image: CaptureImage = existing
      ? {
          ...parseJson<CaptureImage>(existing.image_json),
          sha256: input.sha256,
          uploadedAt: currentNowIso,
          remoteObjectKey: input.objectKey
        }
      : {
          id: input.imageId,
          bundleId: input.bundleId,
          orderIndex: input.orderIndex,
          localUri: input.objectKey,
          thumbUri: null,
          mimeType: input.mimeType,
          width: input.width,
          height: input.height,
          bytes: input.bytes,
          sha256: input.sha256,
          uploadedAt: currentNowIso,
          remoteObjectKey: input.objectKey
        };

    this.#database
      .prepare(`
        INSERT INTO capture_images (id, bundle_id, order_index, uploaded_at, image_json)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE
          SET bundle_id = excluded.bundle_id,
              order_index = excluded.order_index,
              uploaded_at = excluded.uploaded_at,
              image_json = excluded.image_json
      `)
      .run(image.id, image.bundleId, image.orderIndex, image.uploadedAt, JSON.stringify(image));

    return image;
  }

  async getEntry(entryId: string): Promise<Entry | null> {
    const row = this.#database
      .prepare("SELECT entry_json FROM entries WHERE id = ?")
      .get(entryId) as { entry_json: string } | undefined;
    return row ? parseJson<Entry>(row.entry_json) : null;
  }

  async findEntryByBundleId(bundleId: string): Promise<Entry | null> {
    const row = this.#database
      .prepare("SELECT entry_json FROM entries WHERE source_bundle_id = ?")
      .get(bundleId) as { entry_json: string } | undefined;
    return row ? parseJson<Entry>(row.entry_json) : null;
  }

  async saveEntry(entry: Entry): Promise<Entry> {
    this.#database
      .prepare(`
        INSERT INTO entries (id, source_bundle_id, library_id, version, status, review_required, updated_at, entry_json)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE
          SET source_bundle_id = excluded.source_bundle_id,
              library_id = excluded.library_id,
              version = excluded.version,
              status = excluded.status,
              review_required = excluded.review_required,
              updated_at = excluded.updated_at,
              entry_json = excluded.entry_json
      `)
      .run(
        entry.id,
        entry.sourceBundleId,
        entry.libraryId,
        entry.version,
        entry.status,
        entry.reviewRequired ? 1 : 0,
        entry.updatedAt,
        JSON.stringify(entry)
      );

    return entry;
  }

  async listEntriesSince(sinceIso: string): Promise<Entry[]> {
    const rows = this.#database
      .prepare("SELECT entry_json FROM entries WHERE updated_at >= ? ORDER BY updated_at ASC")
      .all(sinceIso) as Array<{ entry_json: string }>;
    return rows.map((row) => parseJson<Entry>(row.entry_json));
  }

  async listEntries(): Promise<Entry[]> {
    const rows = this.#database.prepare("SELECT entry_json FROM entries ORDER BY updated_at ASC").all() as Array<{
      entry_json: string;
    }>;
    return rows.map((row) => parseJson<Entry>(row.entry_json));
  }

  async enqueueJob(entryId: string, jobType: JobRun["jobType"], inputVersion: number, provider: string): Promise<void> {
    const existing = this.#database
      .prepare(`
        SELECT id
        FROM job_runs
        WHERE entry_id = ? AND job_type = ? AND input_version = ? AND state IN ('queued', 'leased')
        LIMIT 1
      `)
      .get(entryId, jobType, inputVersion) as { id: string } | undefined;

    if (existing) {
      return;
    }

    const job: JobRun = {
      id: randomUUID(),
      entryId,
      jobType,
      inputVersion,
      state: "queued",
      attempts: 0,
      provider,
      providerJobId: null,
      lastError: null,
      createdAt: nowIso(),
      updatedAt: nowIso()
    };

    this.#database
      .prepare(`
        INSERT INTO job_runs (id, entry_id, job_type, input_version, state, attempts, provider, updated_at, job_json)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(job.id, job.entryId, job.jobType, job.inputVersion, job.state, job.attempts, job.provider, job.updatedAt, JSON.stringify(job));
  }

  async appendEvent(
    entryId: string,
    eventType: string,
    payload: Record<string, unknown>,
    actorType: EntryEvent["actorType"] = "system"
  ): Promise<void> {
    const event: EntryEvent = {
      id: randomUUID(),
      entryId,
      eventType,
      actorType,
      actorId: null,
      payload,
      createdAt: nowIso()
    };

    this.#database
      .prepare("INSERT INTO entry_events (id, entry_id, event_type, created_at, event_json) VALUES (?, ?, ?, ?, ?)")
      .run(event.id, event.entryId, event.eventType, event.createdAt, JSON.stringify(event));
  }

  async updateJobState(jobId: string, state: JobRun["state"], lastError: string | null, currentNowIso: string): Promise<JobRun> {
    const row = this.#database
      .prepare("SELECT job_json FROM job_runs WHERE id = ?")
      .get(jobId) as { job_json: string } | undefined;
    if (!row) {
      throw new Error(`Unknown job ${jobId}`);
    }

    const job = parseJson<JobRun>(row.job_json);
    const updated: JobRun = {
      ...job,
      state,
      lastError,
      updatedAt: currentNowIso
    };

    this.#database
      .prepare(`
        UPDATE job_runs
        SET state = ?, updated_at = ?, job_json = ?
        WHERE id = ?
      `)
      .run(updated.state, updated.updatedAt, JSON.stringify(updated), updated.id);

    return updated;
  }

  async requeueFailedJobs(currentNowIso: string): Promise<number> {
    const result = this.#database
      .prepare(`
        UPDATE job_runs
        SET state = 'queued', updated_at = ?
        WHERE state = 'failed'
      `)
      .run(currentNowIso);
    return result.changes;
  }

  async leaseNextJob(currentNowIso: string): Promise<JobRun | null> {
    this.#database.exec("BEGIN IMMEDIATE");
    try {
      const row = this.#database
        .prepare(`
          SELECT id, job_json
          FROM job_runs
          WHERE state = 'queued'
          ORDER BY updated_at ASC, id ASC
          LIMIT 1
        `)
        .get() as { id: string; job_json: string } | undefined;

      if (!row) {
        this.#database.exec("COMMIT");
        return null;
      }

      const leased: JobRun = {
        ...parseJson<JobRun>(row.job_json),
        state: "leased",
        attempts: parseJson<JobRun>(row.job_json).attempts + 1,
        updatedAt: currentNowIso
      };

      this.#database
        .prepare("UPDATE job_runs SET state = ?, attempts = ?, updated_at = ?, job_json = ? WHERE id = ?")
        .run(leased.state, leased.attempts, leased.updatedAt, JSON.stringify(leased), leased.id);

      this.#database.exec("COMMIT");
      return leased;
    } catch (error) {
      this.#database.exec("ROLLBACK");
      throw error;
    }
  }

  async listEntryEvents(entryId: string): Promise<EntryEvent[]> {
    const rows = this.#database
      .prepare("SELECT event_json FROM entry_events WHERE entry_id = ? ORDER BY created_at ASC")
      .all(entryId) as Array<{ event_json: string }>;
    return rows.map((row) => parseJson<EntryEvent>(row.event_json));
  }

  async listJobRuns(entryId: string): Promise<JobRun[]> {
    const rows = this.#database
      .prepare("SELECT job_json FROM job_runs WHERE entry_id = ? ORDER BY updated_at ASC")
      .all(entryId) as Array<{ job_json: string }>;
    return rows.map((row) => parseJson<JobRun>(row.job_json));
  }
}
