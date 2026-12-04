import { stripGpsExif } from "../../../../packages/shared/src/domain/exif.ts";
import type { CaptureBundle, CaptureImage, Entry, EntryEvent, FieldName, JobRun } from "../../../../packages/shared/src/domain/types.ts";
import { uuid } from "./local-store.ts";

async function parseJsonOrThrow<T>(response: Response): Promise<T> {
  const body = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) {
    throw new Error(body.error ?? `${response.status} ${response.statusText}`);
  }
  return body as T;
}

export interface RemoteSyncApi {
  registerBundle(bundle: CaptureBundle): Promise<{ uploadPrefix: string }>;
  uploadImage(bundle: CaptureBundle, image: CaptureImage, bytes: Uint8Array): Promise<{ objectKey: string }>;
  completeImageUpload(bundle: CaptureBundle, image: CaptureImage, objectKey: string): Promise<void>;
  finalizeBundle(bundle: CaptureBundle): Promise<{ entryId: string }>;
  fetchEntry(entryId: string): Promise<Entry>;
}

export interface CaptureTimeReport {
  bundleId: string;
  firstPhotoAt: string;
}

export interface CaptureTimesReply {
  recorded: string[];
  alreadyHad: string[];
  skipped: string[];
}

export interface CaptureTimesApi {
  reportCaptureTimes(bundles: CaptureTimeReport[]): Promise<CaptureTimesReply>;
}

export interface ReviewApi {
  fetchEntryImages(entryId: string): Promise<CaptureImage[]>;
  fetchEntryEvents(entryId: string): Promise<EntryEvent[]>;
  fetchEntryJobs(entryId: string): Promise<JobRun[]>;
  submitReview(entryId: string, patch: Record<string, unknown>, manualLocks: FieldName[]): Promise<Entry>;
  rerunJobs(entryId: string, jobs: JobRun["jobType"][]): Promise<void>;
  /** Send the book back to be priced from scratch. */
  reprice(entryId: string): Promise<Entry>;
}

/** Where the browser keeps the sign-in token between visits. */
const TOKEN_KEY = "second-look.token";

function storedToken(): string | null {
  try {
    return globalThis.localStorage?.getItem(TOKEN_KEY) ?? null;
  } catch {
    return null; // private mode, or no storage at all
  }
}

function storeToken(token: string | null): void {
  try {
    if (token === null) globalThis.localStorage?.removeItem(TOKEN_KEY);
    else globalThis.localStorage?.setItem(TOKEN_KEY, token);
  } catch {
    // The token still works for this visit.
  }
}

export interface AccessState {
  /** The server wants an access code. */
  required: boolean;
  /** This browser has already given it. */
  signedIn: boolean;
}

export class HttpRemoteSyncApi implements RemoteSyncApi, ReviewApi, CaptureTimesApi {
  readonly baseUrl: string;
  #token: string | null = storedToken();
  /** Called when the server turns a request away for want of a valid sign-in. */
  onSignedOut: (() => void) | null = null;

  constructor(baseUrl = "http://localhost:8787") {
    this.baseUrl = baseUrl;
  }

  async #fetchWithTimeout(input: RequestInfo | URL, init: RequestInit | undefined, timeoutMs: number): Promise<Response> {
    const headers = new Headers(init?.headers);
    if (this.#token) headers.set("authorization", `Bearer ${this.#token}`);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(input, { ...init, headers, signal: controller.signal });
      if (response.status === 401) {
        this.#token = null;
        storeToken(null);
        this.onSignedOut?.();
      }
      return response;
    } finally {
      clearTimeout(timer);
    }
  }

  /** Does this server want an access code, and has this browser given it? */
  async access(): Promise<AccessState> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/access`, undefined, 10_000);
    return parseJsonOrThrow(response);
  }

  async signIn(code: string): Promise<void> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/sign-in`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code })
    }, 15_000);
    const body = await parseJsonOrThrow<{ token: string | null }>(response);
    this.#token = body.token;
    storeToken(body.token);
  }

  /** Every book in the record, as the CSV a section manager opens in a spreadsheet. */
  async exportCsv(): Promise<Blob> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/export.csv`, undefined, 60_000);
    if (!response.ok) {
      throw new Error(`Export failed: ${response.status} ${response.statusText}`);
    }
    return response.blob();
  }

  async fetchEntryImages(entryId: string): Promise<CaptureImage[]> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}/images`, undefined, 15_000);
    return parseJsonOrThrow(response);
  }

  async fetchEntryEvents(entryId: string): Promise<EntryEvent[]> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}/events`, undefined, 15_000);
    return parseJsonOrThrow(response);
  }

  async fetchEntryJobs(entryId: string): Promise<JobRun[]> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}/jobs`, undefined, 15_000);
    return parseJsonOrThrow(response);
  }

  async submitReview(entryId: string, patch: Record<string, unknown>, manualLocks: FieldName[]): Promise<Entry> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}/review`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        entryId,
        patch,
        manualLocks,
        idempotencyKey: `entry:${entryId}:review:${uuid()}`
      })
    }, 30_000);
    return parseJsonOrThrow(response);
  }

  async reprice(entryId: string): Promise<Entry> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}/reprice`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}"
    }, 30_000);
    return parseJsonOrThrow(response);
  }

  async rerunJobs(entryId: string, jobs: JobRun["jobType"][]): Promise<void> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}/rerun`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        entryId,
        jobs,
        idempotencyKey: `entry:${entryId}:rerun:${uuid()}`
      })
    }, 30_000);
    await parseJsonOrThrow(response);
  }

  async registerBundle(bundle: CaptureBundle): Promise<{ uploadPrefix: string }> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/bundles/${bundle.id}/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        bundleId: bundle.id,
        sessionId: bundle.sessionId,
        libraryId: bundle.libraryId,
        signed: bundle.signed,
        bundleHash: bundle.bundleHash,
        finalizedAt: bundle.finalizedAt,
        // On the phone a book's record begins with its first photograph.
        firstPhotoAt: bundle.createdAt,
        idempotencyKey: `bundle:${bundle.id}`
      })
    }, 30_000);

    return parseJsonOrThrow(response);
  }

  /** Tell the server when this phone saved the first photograph of books it has already sent. */
  async reportCaptureTimes(bundles: CaptureTimeReport[]): Promise<CaptureTimesReply> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/bundles/capture-times`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ bundles })
    }, 30_000);

    return parseJsonOrThrow(response);
  }

  async uploadImage(bundle: CaptureBundle, image: CaptureImage, bytes: Uint8Array): Promise<{ objectKey: string }> {
    const objectKey = `bundles/${bundle.id}/${image.id}`;
    const stripped = stripGpsExif(bytes);

    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/storage/${objectKey}`, {
      method: "PUT",
      headers: {
        "content-type": image.mimeType,
        "content-length": String(stripped.byteLength)
      },
      body: stripped
    }, 60_000);

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
    }

    return { objectKey };
  }

  async completeImageUpload(bundle: CaptureBundle, image: CaptureImage, objectKey: string): Promise<void> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/bundles/${bundle.id}/images/${image.id}/upload-complete`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        bundleId: bundle.id,
        imageId: image.id,
        objectKey,
        sha256: image.sha256,
        orderIndex: image.orderIndex,
        mimeType: image.mimeType,
        width: image.width,
        height: image.height,
        bytes: image.bytes,
        idempotencyKey: `bundle:${bundle.id}:image:${image.id}`
      })
    }, 30_000);
    await parseJsonOrThrow(response);
  }

  async finalizeBundle(bundle: CaptureBundle): Promise<{ entryId: string }> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/bundles/${bundle.id}/finalize-remote`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        bundleId: bundle.id,
        idempotencyKey: `bundle:${bundle.id}:finalize`
      })
    }, 30_000);
    const body = await parseJsonOrThrow<Entry>(response);
    return { entryId: body.id };
  }

  async fetchEntry(entryId: string): Promise<Entry> {
    const response = await this.#fetchWithTimeout(`${this.baseUrl}/v1/entries/${entryId}`, undefined, 15_000);
    return parseJsonOrThrow(response);
  }
}
