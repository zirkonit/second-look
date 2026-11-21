import type {
  CaptureBundle,
  CaptureImage,
  OutboundJob,
  SessionRecord
} from "../../../../packages/shared/src/domain/types.ts";
import { InMemoryLocalPersistence, type LocalPersistence } from "./local-store.ts";

const DATABASE_NAME = "second-look";
const DATABASE_VERSION = 1;

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("sessions")) {
        database.createObjectStore("sessions", { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains("bundles")) {
        database.createObjectStore("bundles", { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains("images")) {
        database.createObjectStore("images", { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains("imageBytes")) {
        database.createObjectStore("imageBytes", { keyPath: "localUri" });
      }
      if (!database.objectStoreNames.contains("jobs")) {
        database.createObjectStore("jobs", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export class IndexedDbLocalPersistence implements LocalPersistence {
  #databasePromise: Promise<IDBDatabase> | null = null;

  #db(): Promise<IDBDatabase> {
    this.#databasePromise ??= openDatabase();
    return this.#databasePromise;
  }

  /** Run `fn` against the database, reconnecting once if iOS closed the connection. */
  async #run<R>(fn: (db: IDBDatabase) => R | Promise<R>): Promise<R> {
    try {
      return await fn(await this.#db());
    } catch (error) {
      if (error instanceof DOMException && error.name === "InvalidStateError") {
        this.#databasePromise = null;
        return await fn(await this.#db());
      }
      throw error;
    }
  }

  async #put(storeName: string, value: unknown): Promise<void> {
    await this.#run((db) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(value);
      return transactionDone(tx);
    });
  }

  async #get<T>(storeName: string, key: IDBValidKey): Promise<T | null> {
    return this.#run(async (db) => {
      const tx = db.transaction(storeName, "readonly");
      const value = await requestToPromise(tx.objectStore(storeName).get(key));
      return (value as T | undefined) ?? null;
    });
  }

  async #getAll<T>(storeName: string): Promise<T[]> {
    return this.#run((db) => {
      const tx = db.transaction(storeName, "readonly");
      return requestToPromise(tx.objectStore(storeName).getAll()) as Promise<T[]>;
    });
  }

  async getLatestSession(): Promise<SessionRecord | null> {
    const sessions = await this.#getAll<SessionRecord>("sessions");
    return sessions.sort((left, right) => right.startedAt.localeCompare(left.startedAt))[0] ?? null;
  }

  async saveSession(session: SessionRecord): Promise<void> {
    await this.#put("sessions", session);
  }

  async getBundle(bundleId: string): Promise<CaptureBundle | null> {
    return this.#get("bundles", bundleId);
  }

  async getActiveDraftBundle(sessionId: string): Promise<CaptureBundle | null> {
    const bundles = await this.#getAll<CaptureBundle>("bundles");
    return bundles.find((bundle) => bundle.sessionId === sessionId && bundle.status === "draft") ?? null;
  }

  async listBundles(): Promise<CaptureBundle[]> {
    return this.#getAll("bundles");
  }

  async saveBundle(bundle: CaptureBundle): Promise<void> {
    await this.#put("bundles", bundle);
  }

  async saveImage(image: CaptureImage, bytes: Uint8Array): Promise<void> {
    await this.#put("images", image);
    await this.#put("imageBytes", { localUri: image.localUri, bytes });
  }

  async getImage(imageId: string): Promise<CaptureImage | null> {
    return this.#get("images", imageId);
  }

  async getBundleImages(bundleId: string): Promise<CaptureImage[]> {
    const images = await this.#getAll<CaptureImage>("images");
    return images.filter((image) => image.bundleId === bundleId).sort((left, right) => left.orderIndex - right.orderIndex);
  }

  async updateImage(image: CaptureImage): Promise<void> {
    await this.#put("images", image);
  }

  async readImageBytes(localUri: string): Promise<Uint8Array> {
    const value = await this.#get<{ localUri: string; bytes: Uint8Array }>("imageBytes", localUri);
    if (!value) {
      throw new Error(`Missing local image bytes for ${localUri}`);
    }
    return value.bytes;
  }

  async addOutboundJob(job: OutboundJob): Promise<void> {
    await this.#put("jobs", job);
  }

  async leaseNextOutboundJob(nowIso: string, leaseDurationMs: number): Promise<OutboundJob | null> {
    const jobs = await this.#getAll<OutboundJob>("jobs");
    const candidate = jobs
      .filter((job) =>
        (job.state === "queued" && job.nextAttemptAt <= nowIso) ||
        (job.state === "leased" && job.leaseExpiresAt !== null && job.leaseExpiresAt <= nowIso)
      )
      .sort((left, right) => left.nextAttemptAt.localeCompare(right.nextAttemptAt))[0];
    if (!candidate) {
      return null;
    }

    const leased: OutboundJob = {
      ...candidate,
      state: "leased",
      leaseExpiresAt: new Date(Date.parse(nowIso) + leaseDurationMs).toISOString()
    };
    await this.#put("jobs", leased);
    return leased;
  }

  async updateOutboundJob(job: OutboundJob): Promise<void> {
    await this.#put("jobs", job);
  }

  async listOutboundJobs(): Promise<OutboundJob[]> {
    return this.#getAll("jobs");
  }

  async purgeAll(): Promise<void> {
    await this.#run((db) => {
      const storeNames = ["sessions", "bundles", "images", "imageBytes", "jobs"] as const;
      const tx = db.transaction([...storeNames], "readwrite");
      for (const name of storeNames) {
        tx.objectStore(name).clear();
      }
      return transactionDone(tx);
    });
  }
}

export function createBrowserLocalPersistence(): LocalPersistence {
  if (typeof indexedDB === "undefined") {
    return new InMemoryLocalPersistence();
  }
  return new IndexedDbLocalPersistence();
}
