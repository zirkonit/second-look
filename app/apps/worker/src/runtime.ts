import type { JobRun } from "../../../packages/shared/src/domain/types.ts";
import { runWorkerJob, type WorkerProviders, type WorkerRepository } from "./pipeline.ts";

export interface QueueRuntimeRepository extends WorkerRepository {
  leaseNextJob(nowIso: string): Promise<JobRun | null>;
  requeueFailedJobs?(nowIso: string): Promise<number>;
}

export class WorkerRuntime {
  readonly #repository: QueueRuntimeRepository;
  readonly #providers: WorkerProviders;
  #lastRequeueAt = 0;

  constructor(repository: QueueRuntimeRepository, providers: WorkerProviders) {
    this.#repository = repository;
    this.#providers = providers;
  }

  async runPass(nowIso: string): Promise<JobRun | null> {
    // Every ten seconds, put failed jobs that are not yet given up on back in the queue.
    const now = Date.now();
    if (this.#repository.requeueFailedJobs && now - this.#lastRequeueAt > 10_000) {
      this.#lastRequeueAt = now;
      await this.#repository.requeueFailedJobs(nowIso);
    }

    const job = await this.#repository.leaseNextJob(nowIso);
    if (!job) {
      return null;
    }

    return runWorkerJob(this.#repository, this.#providers, job, nowIso);
  }
}
