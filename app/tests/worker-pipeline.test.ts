import test from "node:test";
import assert from "node:assert/strict";
import { createEntryFromBundle } from "../packages/shared/src/domain/merge.ts";
import type { Entry, ExtractionResult, JobRun } from "../packages/shared/src/domain/types.ts";
import { runWorkerJob, type WorkerProviders, type WorkerRepository } from "../apps/worker/src/pipeline.ts";

class FakeRepository implements WorkerRepository {
  entry: Entry;
  enqueued: Array<{ jobType: JobRun["jobType"]; inputVersion: number }> = [];
  updates: Array<JobRun["state"]> = [];

  constructor(entry: Entry) {
    this.entry = entry;
  }
  async getEntry(): Promise<Entry | null> { return this.entry; }
  async saveEntry(entry: Entry): Promise<Entry> { this.entry = entry; return entry; }
  async listEntries(): Promise<Entry[]> { return [this.entry]; }
  async appendEvent(): Promise<void> {}
  async enqueueJob(_entryId: string, jobType: JobRun["jobType"], inputVersion: number): Promise<void> {
    this.enqueued.push({ jobType, inputVersion });
  }
  async updateJobState(jobId: string, state: JobRun["state"], lastError: string | null, nowIso: string): Promise<JobRun> {
    this.updates.push(state);
    return { id: jobId, entryId: this.entry.id, jobType: "file_entry", inputVersion: 1, state, attempts: 1, provider: "local", providerJobId: null, lastError, createdAt: nowIso, updatedAt: nowIso };
  }
}

function job(jobType: JobRun["jobType"], inputVersion: number): JobRun {
  return { id: `job-${jobType}`, entryId: "entry-1", jobType, inputVersion, state: "queued", attempts: 0, provider: "test", providerJobId: null, lastError: null, createdAt: "2026-11-20T00:00:00.000Z", updatedAt: "2026-11-20T00:00:00.000Z" };
}

const extraction: ExtractionResult = {
  title: "The Egyptians", subtitle: null, authors: ["Cyril Aldred"], publisher: "Thames and Hudson", publicationYear: 1984,
  isbn13: null, isbn10: null, issn: null, lccn: "83-50637", oclc: null, edition: null, notes: null,
  confidenceByField: {}, evidenceByField: {}, overallConfidence: 0.95
};

function providers(overrides: Partial<WorkerProviders> = {}): WorkerProviders {
  return {
    metadata: { async extract() { return extraction; } },
    identifiers: { async enrich() { return {}; } },
    ...overrides
  };
}

test("reading the pages queues the catalogue lookup and files the book, and nothing else", async () => {
  const entry = createEntryFromBundle("bundle-1", "entry-1", "2026-11-20T00:00:00.000Z");
  entry.status = "extracting";
  const repository = new FakeRepository(entry);
  const result = await runWorkerJob(repository, providers(), job("metadata_extract", 1), "2026-11-20T00:01:00.000Z");
  assert.equal(result.state, "done");
  assert.equal(repository.entry.title, "The Egyptians");
  assert.equal(repository.entry.status, "enriching");
  assert.equal(repository.entry.reviewRequired, false);
  assert.deepEqual(repository.enqueued.map((j) => j.jobType), ["identifier_enrich", "file_entry"]);
});

test("a low-confidence reading waits for a volunteer instead of being filed", async () => {
  const entry = createEntryFromBundle("bundle-1", "entry-1", "2026-11-20T00:00:00.000Z");
  const repository = new FakeRepository(entry);
  await runWorkerJob(
    repository,
    providers({ metadata: { async extract() { return { ...extraction, overallConfidence: 0.4 }; } } }),
    job("metadata_extract", 1),
    "2026-11-20T00:01:00.000Z"
  );
  assert.equal(repository.entry.reviewRequired, true);
  assert.deepEqual(repository.enqueued.map((j) => j.jobType), ["identifier_enrich"]);
});

test("a second copy of the same book is not held back as a duplicate", async () => {
  const entry = createEntryFromBundle("bundle-2", "entry-1", "2026-11-20T00:00:00.000Z");
  entry.title = "The Egyptians";
  entry.isbn13 = "9780500279748";
  entry.status = "enriching";
  const repository = new FakeRepository(entry);
  const twin = { ...entry, id: "entry-0" };
  repository.listEntries = async () => [twin, repository.entry];
  const result = await runWorkerJob(repository, providers(), job("identifier_enrich", entry.version), "2026-11-20T00:02:00.000Z");
  assert.equal(result.state, "done");
  assert.equal(repository.entry.reviewRequired, false);
});

test("a stale catalogue lookup is discarded and does not overwrite a volunteer's correction", async () => {
  const entry = createEntryFromBundle("bundle-1", "entry-1", "2026-11-20T00:00:00.000Z");
  entry.version = 2;
  entry.publisher = "Thames & Hudson";
  entry.manualLocks = ["publisher"];
  const repository = new FakeRepository(entry);
  const result = await runWorkerJob(
    repository,
    providers({ identifiers: { async enrich() { return { publisher: "T&H Ltd" }; } } }),
    job("identifier_enrich", 1),
    "2026-11-20T00:02:00.000Z"
  );
  assert.equal(result.state, "discarded_stale");
  assert.equal(repository.entry.publisher, "Thames & Hudson");
  assert.equal(repository.entry.version, 2);
  assert.deepEqual(repository.enqueued, [{ jobType: "identifier_enrich", inputVersion: 2 }]);
});

test("filing marks the book filed, and a stale filing job gives way to one for the current version", async () => {
  const entry = createEntryFromBundle("bundle-1", "entry-1", "2026-11-20T00:00:00.000Z");
  entry.version = 3;
  entry.status = "enriching";
  const repository = new FakeRepository(entry);
  const stale = await runWorkerJob(repository, providers(), job("file_entry", 2), "2026-11-20T00:03:00.000Z");
  assert.equal(stale.state, "discarded_stale");
  assert.equal(repository.entry.status, "enriching");
  assert.deepEqual(repository.enqueued, [{ jobType: "file_entry", inputVersion: 3 }]);

  const current = await runWorkerJob(repository, providers(), job("file_entry", 3), "2026-11-20T00:03:10.000Z");
  assert.equal(current.state, "done");
  assert.equal(repository.entry.status, "filed");
  assert.equal(repository.entry.version, 3);
});

test("reading the pages rebases onto a correction made while the model was reading", async () => {
  const entry = createEntryFromBundle("bundle-1", "entry-1", "2026-11-20T00:00:00.000Z");
  entry.version = 2;
  entry.status = "extracting";
  const repository = new FakeRepository(entry);
  const result = await runWorkerJob(
    repository,
    providers({
      metadata: {
        async extract() {
          repository.entry = { ...repository.entry, version: 3, publicationYear: 1998, manualLocks: ["publicationYear"] };
          return extraction;
        }
      }
    }),
    job("metadata_extract", 2),
    "2026-11-20T00:01:00.000Z"
  );
  assert.equal(result.state, "done");
  assert.equal(repository.entry.publicationYear, 1998);
  assert.equal(repository.entry.title, "The Egyptians");
  assert.equal(repository.entry.version, 4);
});
