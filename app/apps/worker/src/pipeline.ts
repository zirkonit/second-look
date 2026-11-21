import { mergeEntry } from "../../../packages/shared/src/domain/merge.ts";
import type { Entry, JobRun } from "../../../packages/shared/src/domain/types.ts";
import {
  createNoopIdentifierProvider,
  createNoopMetadataProvider,
  type IdentifierEnrichmentProvider,
  type MetadataProvider
} from "./providers/openai.ts";

/** Attempts per job before it is given up on. */
const MAX_ATTEMPTS: Record<JobRun["jobType"], number> = {
  metadata_extract: 5,
  identifier_enrich: 5,
  file_entry: 10
};

export interface WorkerRepository {
  getEntry(entryId: string): Promise<Entry | null>;
  saveEntry(entry: Entry): Promise<Entry>;
  listEntries(): Promise<Entry[]>;
  appendEvent(entryId: string, eventType: string, payload: Record<string, unknown>, actorType?: "system" | "provider"): Promise<void>;
  enqueueJob(entryId: string, jobType: JobRun["jobType"], inputVersion: number, provider: string): Promise<void>;
  updateJobState(jobId: string, state: JobRun["state"], lastError: string | null, nowIso: string): Promise<JobRun>;
}

export interface WorkerProviders {
  metadata: MetadataProvider;
  identifiers: IdentifierEnrichmentProvider;
}

export function createDefaultProviders(): WorkerProviders {
  return {
    metadata: createNoopMetadataProvider(),
    identifiers: createNoopIdentifierProvider()
  };
}

/**
 * One stage of a book's pipeline: read the photographed pages, look the book
 * up in public catalogues, write its row. Pricing is not a stage here: the
 * pricer (apps/pricer) picks a book up once it is identified and runs the
 * learned cascade on it.
 */
export async function runWorkerJob(
  repository: WorkerRepository,
  providers: WorkerProviders,
  job: JobRun,
  nowIso: string
): Promise<JobRun> {
  try {
    const entry = await repository.getEntry(job.entryId);
    if (!entry) {
      return repository.updateJobState(job.id, "failed", `Unknown entry ${job.entryId}`, nowIso);
    }

    async function requeueStale(jobType: JobRun["jobType"], currentVersion: number, message: string): Promise<JobRun> {
      const discarded = await repository.updateJobState(job.id, "discarded_stale", message, nowIso);
      await repository.enqueueJob(entry.id, jobType, currentVersion, job.provider);
      return discarded;
    }

    if (job.jobType === "metadata_extract") {
      await repository.appendEvent(entry.id, "parse.started", { provider: job.provider });
      const result = await providers.metadata.extract({
        id: entry.id,
        sourceBundleId: entry.sourceBundleId,
        createdAt: entry.createdAt
      });
      const mergeBase = await repository.getEntry(entry.id);
      if (!mergeBase) {
        return repository.updateJobState(job.id, "failed", `Unknown entry ${job.entryId}`, nowIso);
      }
      const merged = mergeEntry(
        mergeBase,
        {
          status: "enriching",
          reviewRequired: result.overallConfidence < 0.75,
          title: result.title,
          subtitle: result.subtitle,
          authors: result.authors,
          authorDisplay: result.authors.join(", "),
          publisher: result.publisher,
          publicationYear: result.publicationYear,
          isbn13: result.isbn13,
          isbn10: result.isbn10,
          issn: result.issn,
          lccn: result.lccn,
          oclc: result.oclc,
          parseConfidence: result.overallConfidence,
          sourceSummary: {
            extraction: result
          }
        },
        {
          source: "printed_page",
          nowIso
        }
      );

      const saved = await repository.saveEntry(merged.entry);
      await repository.appendEvent(saved.id, "parse.completed", { confidence: result.overallConfidence });
      await repository.enqueueJob(saved.id, "identifier_enrich", saved.version, "open_library_google_books");
      if (!saved.reviewRequired) {
        await repository.enqueueJob(saved.id, "file_entry", saved.version, "local");
      }
      return repository.updateJobState(job.id, "done", null, nowIso);
    }

    if (job.jobType === "identifier_enrich") {
      const patch = await providers.identifiers.enrich(entry);
      const mergeBase = await repository.getEntry(entry.id);
      if (!mergeBase) {
        return repository.updateJobState(job.id, "failed", `Unknown entry ${job.entryId}`, nowIso);
      }
      const merged = mergeEntry(mergeBase, patch, {
        source: "identifier_enrichment",
        nowIso,
        inputVersion: job.inputVersion
      });

      if (merged.stale) {
        return requeueStale("identifier_enrich", mergeBase.version, "Entry version changed before identifier merge");
      }

      // No duplicate check: FOPAL is given many copies of the same book, and
      // each copy is priced on its own.
      const saved = await repository.saveEntry(merged.entry);
      await repository.appendEvent(saved.id, "enrichment.completed", {});
      if (!saved.reviewRequired) {
        await repository.enqueueJob(saved.id, "file_entry", saved.version, "local");
      }
      return repository.updateJobState(job.id, "done", null, nowIso);
    }

    if (job.jobType === "file_entry") {
      // The last stage: the book is read and looked up, and nobody has to
      // review it. Mark it filed. A job queued against an older version of
      // the entry gives way to one for the current version.
      if (job.inputVersion !== entry.version) {
        return requeueStale("file_entry", entry.version, "Entry version changed before it was filed");
      }
      const saved = await repository.saveEntry({
        ...entry,
        status: "filed",
        updatedAt: nowIso
      });
      await repository.appendEvent(saved.id, "entry.filed", {});
      return repository.updateJobState(job.id, "done", null, nowIso);
    }

    return repository.updateJobState(job.id, "failed", `Unsupported job ${job.jobType}`, nowIso);
  } catch (error) {
    const maxAttempts = MAX_ATTEMPTS[job.jobType] ?? 5;
    const errorMessage = error instanceof Error ? error.message : "Unknown worker error";
    const state: JobRun["state"] = job.attempts >= maxAttempts ? "dead" : "failed";
    await repository.appendEvent(job.entryId, `${job.jobType}.failed`, {
      error: errorMessage,
      attempts: job.attempts,
      state
    }).catch(() => {/* best-effort */});
    return repository.updateJobState(job.id, state, errorMessage, nowIso);
  }
}
