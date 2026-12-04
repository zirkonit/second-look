import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, resolve, sep } from "node:path";
import {
  bundleRegisterSchema,
  captureTimesSchema,
  finalizeRemoteSchema,
  imageUploadCompleteSchema,
  rerunSchema,
  reviewSaveSchema,
  sessionCreateSchema,
  signInSchema
} from "../../../packages/shared/src/schema/api.ts";
import type { CaptureImage, Entry, EntryEvent, EntryPatch, JobRun } from "../../../packages/shared/src/domain/types.ts";
import { storageRoot } from "../../../packages/db/src/paths.ts";
import { accessToken, codeMatches, signedIn, WrongCodeLimiter } from "./access.ts";
import { entriesToCsv } from "./export.ts";
import {
  createOrReuseSessionCore,
  finalizeRemoteBundleCore,
  imageUploadCompleteCore,
  recordCaptureTimesCore,
  registerBundleCore,
  rerunEntryCore,
  reviewEntryCore,
  type ApiRepository,
  repriceEntryCore
} from "./core.ts";
import { withIdempotency, type IdempotencyStore } from "./idempotency.ts";

/** What the store offers beyond the capture flow: the read side of a book's history. */
export interface HistoryRepository {
  listEntries(): Promise<Entry[]>;
  listEntryEvents(entryId: string): Promise<EntryEvent[]>;
  listJobRuns(entryId: string): Promise<JobRun[]>;
  getBundleImages(bundleId: string): Promise<CaptureImage[]>;
}

export interface ApiOptions {
  /** The sorting room's access code. Null or absent: the API is open. */
  accessCode?: string | null;
  /** The built client (`apps/client/dist`), served at `/` so one address is the whole app. */
  clientDir?: string | null;
  /** Where uploaded photographs are kept. */
  storageDir?: string;
}

const JSON_LIMIT = 1024 * 1024;
const PHOTO_LIMIT = 25 * 1024 * 1024;

async function readBody(request: IncomingMessage, limit: number): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > limit) throw new Error("Request body too large");
    chunks.push(buffer);
  }
  return Buffer.concat(chunks);
}

async function readJson(request: IncomingMessage): Promise<unknown> {
  const body = await readBody(request, JSON_LIMIT);
  return body.byteLength === 0 ? {} : JSON.parse(body.toString("utf8"));
}

function json(response: ServerResponse, status: number, body: unknown): void {
  response.statusCode = status;
  response.setHeader("content-type", "application/json");
  response.end(JSON.stringify(body));
}

function applyCors(response: ServerResponse): void {
  response.setHeader("access-control-allow-origin", "*");
  response.setHeader("access-control-allow-methods", "GET,POST,PUT,OPTIONS");
  response.setHeader("access-control-allow-headers", "content-type,authorization");
}

function idFromPath(pathname: string): string | null {
  return pathname.split("/").filter(Boolean)[2] ?? null;
}

/** `root/relative`, or null when the path would leave `root`. */
function inside(root: string, relative: string): string | null {
  const path = resolve(root, relative);
  return path === root || path.startsWith(root + sep) ? path : null;
}

const CLIENT_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};

/** Serve the built client. A path with no file behind it gets the app shell. */
function serveClient(clientDir: string, pathname: string, response: ServerResponse): boolean {
  let file = inside(clientDir, "." + decodeURIComponent(pathname));
  if (!file) return false;
  if (!existsSync(file) || statSync(file).isDirectory()) {
    if (extname(pathname) !== "") return false; // a missing asset is a 404, not the shell
    file = resolve(clientDir, "index.html");
    if (!existsSync(file)) return false;
  }
  const hashed = pathname.startsWith("/assets/");
  response.statusCode = 200;
  response.setHeader("content-type", CLIENT_TYPES[extname(file).toLowerCase()] ?? "application/octet-stream");
  response.setHeader("cache-control", hashed ? "public, max-age=31536000, immutable" : "no-cache");
  response.end(readFileSync(file));
  return true;
}

export function createApiServer(
  repository: ApiRepository & Partial<HistoryRepository>,
  idempotencyStore: IdempotencyStore,
  options: ApiOptions = {}
) {
  const accessCode = options.accessCode || null;
  const clientDir = options.clientDir ? resolve(options.clientDir) : null;
  const storageDir = resolve(options.storageDir ?? storageRoot());
  const wrongCodes = new WrongCodeLimiter();

  return createServer(async (request: IncomingMessage, response: ServerResponse) => {
    try {
      applyCors(response);
      const method = request.method ?? "GET";
      const url = new URL(request.url ?? "/", "http://localhost");
      const nowIso = new Date().toISOString();

      if (method === "OPTIONS") {
        response.statusCode = 204;
        response.end();
        return;
      }

      if (method === "GET" && url.pathname === "/health") {
        json(response, 200, { ok: true, now: nowIso });
        return;
      }

      // ---- sign-in -------------------------------------------------------

      if (method === "GET" && url.pathname === "/v1/access") {
        json(response, 200, { required: accessCode !== null, signedIn: signedIn(accessCode, request) });
        return;
      }

      if (method === "POST" && url.pathname === "/v1/sign-in") {
        if (!accessCode) {
          json(response, 200, { token: null });
          return;
        }
        const address = request.socket.remoteAddress ?? "unknown";
        if (wrongCodes.blocked(address, Date.now())) {
          json(response, 429, { error: "Too many wrong codes. Wait ten minutes and try again." });
          return;
        }
        const input = signInSchema.parse(await readJson(request));
        if (!codeMatches(accessCode, input.code)) {
          wrongCodes.note(address, Date.now());
          await new Promise((done) => setTimeout(done, 750));
          json(response, 401, { error: "That is not the access code." });
          return;
        }
        json(response, 200, { token: accessToken(accessCode) });
        return;
      }

      // The client itself is public: it is the page that asks for the code.
      if (clientDir && method === "GET" && !url.pathname.startsWith("/v1/")) {
        if (serveClient(clientDir, url.pathname, response)) return;
        json(response, 404, { error: "Not found" });
        return;
      }

      if (!signedIn(accessCode, request)) {
        json(response, 401, { error: "Sign in with the access code first." });
        return;
      }

      // ---- the record ----------------------------------------------------

      if (method === "GET" && url.pathname === "/v1/export.csv") {
        const csv = entriesToCsv(await repository.listEntriesSince("1970-01-01T00:00:00.000Z"));
        response.statusCode = 200;
        response.setHeader("content-type", "text/csv; charset=utf-8");
        response.setHeader("content-disposition", 'attachment; filename="second-look.csv"');
        response.end(csv);
        return;
      }

      // ---- capture -------------------------------------------------------

      if (method === "POST" && url.pathname === "/v1/sessions") {
        const input = sessionCreateSchema.parse(await readJson(request));
        json(response, 200, await createOrReuseSessionCore(repository, input, nowIso));
        return;
      }

      if (method === "POST" && url.pathname === "/v1/bundles/capture-times") {
        const input = captureTimesSchema.parse(await readJson(request));
        json(response, 200, await recordCaptureTimesCore(repository, input));
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/register")) {
        const input = bundleRegisterSchema.parse(await readJson(request));
        if (idFromPath(url.pathname) !== input.bundleId) {
          throw new Error("Bundle ID mismatch");
        }
        const result = await withIdempotency(idempotencyStore, "bundle.register", input.idempotencyKey, () =>
          registerBundleCore(repository, input, nowIso)
        );
        json(response, 200, result);
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/upload-complete")) {
        const input = imageUploadCompleteSchema.parse(await readJson(request));
        const result = await withIdempotency(idempotencyStore, "image.upload_complete", input.idempotencyKey, () =>
          imageUploadCompleteCore(repository, input, nowIso)
        );
        json(response, 200, result);
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/finalize-remote")) {
        const input = finalizeRemoteSchema.parse(await readJson(request));
        const result = await withIdempotency(idempotencyStore, "bundle.finalize", input.idempotencyKey, () =>
          finalizeRemoteBundleCore(repository, input, nowIso, randomUUID)
        );
        json(response, 200, result);
        return;
      }

      // ---- books ---------------------------------------------------------

      if (method === "GET" && url.pathname === "/v1/entries/status") {
        const since = url.searchParams.get("since") ?? "1970-01-01T00:00:00.000Z";
        json(response, 200, await repository.listEntriesSince(since));
        return;
      }

      if (method === "GET" && /^\/v1\/entries\/[^/]+$/.test(url.pathname)) {
        const entryId = idFromPath(url.pathname);
        const entry = entryId ? await repository.getEntry(entryId) : null;
        json(response, entry ? 200 : 404, entry ?? { error: "Not found" });
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/review")) {
        const input = reviewSaveSchema.parse(await readJson(request));
        if (idFromPath(url.pathname) !== input.entryId) {
          throw new Error("Entry ID mismatch");
        }
        const result = await withIdempotency(idempotencyStore, "entry.review", input.idempotencyKey, () =>
          reviewEntryCore(repository, {
            entryId: input.entryId,
            patch: input.patch as EntryPatch,
            manualLocks: input.manualLocks
          }, nowIso)
        );
        json(response, 200, result);
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/reprice")) {
        const entryId = idFromPath(url.pathname);
        if (!entryId) {
          throw new Error("Missing entry id");
        }
        json(response, 200, await repriceEntryCore(repository, entryId, nowIso));
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/rerun")) {
        const input = rerunSchema.parse(await readJson(request));
        if (idFromPath(url.pathname) !== input.entryId) {
          throw new Error("Entry ID mismatch");
        }
        await withIdempotency(idempotencyStore, "entry.rerun", input.idempotencyKey, async () => {
          await rerunEntryCore(repository, input);
          return { ok: true };
        });
        json(response, 200, { ok: true });
        return;
      }

      if (method === "GET" && /^\/v1\/entries\/[^/]+\/images$/.test(url.pathname)) {
        const entryId = idFromPath(url.pathname);
        const entry = entryId ? await repository.getEntry(entryId) : null;
        if (!entry) {
          json(response, 404, { error: "Not found" });
          return;
        }
        json(response, 200, await repository.getBundleImages(entry.sourceBundleId));
        return;
      }

      if (method === "GET" && /^\/v1\/entries\/[^/]+\/events$/.test(url.pathname)) {
        const entryId = idFromPath(url.pathname);
        if (!entryId || !repository.listEntryEvents) {
          json(response, 404, { error: "Not found" });
          return;
        }
        json(response, 200, await repository.listEntryEvents(entryId));
        return;
      }

      if (method === "GET" && /^\/v1\/entries\/[^/]+\/jobs$/.test(url.pathname)) {
        const entryId = idFromPath(url.pathname);
        if (!entryId || !repository.listJobRuns) {
          json(response, 404, { error: "Not found" });
          return;
        }
        json(response, 200, await repository.listJobRuns(entryId));
        return;
      }

      if (method === "GET" && url.pathname === "/v1/diagnostics/queue") {
        if (!repository.listEntries) {
          json(response, 200, { totalEntries: 0, note: "diagnostics unavailable" });
          return;
        }
        const entries = await repository.listEntries();
        json(response, 200, {
          totalEntries: entries.length,
          reviewRequired: entries.filter((e) => e.reviewRequired).length,
          failed: entries.filter((e) => e.status === "failed").length,
          awaitingPrice: entries.filter((e) => e.priceCheckedAt === null && e.status !== "failed").length
        });
        return;
      }

      // ---- photographs ---------------------------------------------------

      if (method === "PUT" && url.pathname.startsWith("/v1/storage/")) {
        const objectKey = url.pathname.slice("/v1/storage/".length);
        const filePath = inside(storageDir, objectKey);
        if (!filePath || filePath === storageDir) {
          json(response, 400, { error: "Invalid storage key" });
          return;
        }
        const data = await readBody(request, PHOTO_LIMIT);
        mkdirSync(dirname(filePath), { recursive: true });
        writeFileSync(filePath, data);
        console.log(`[storage] stored ${data.byteLength} bytes at ${objectKey}`);
        json(response, 200, { objectKey });
        return;
      }

      if (method === "GET" && url.pathname.startsWith("/v1/storage/")) {
        const objectKey = url.pathname.slice("/v1/storage/".length);
        const filePath = inside(storageDir, objectKey);
        if (!filePath || !existsSync(filePath) || statSync(filePath).isDirectory()) {
          json(response, 404, { error: "Not found" });
          return;
        }
        const ext = extname(filePath).toLowerCase();
        response.statusCode = 200;
        response.setHeader("content-type", ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg");
        response.end(readFileSync(filePath));
        return;
      }

      json(response, 404, { error: "Not found" });
    } catch (error) {
      applyCors(response);
      json(response, 400, {
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });
}
