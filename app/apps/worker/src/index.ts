import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { storageRoot } from "../../../packages/db/src/paths.ts";
import { SqliteStore } from "../../../packages/db/src/sqlite-store.ts";
import { WorkerRuntime } from "./runtime.ts";
import { createDevelopmentIdentifierProvider, createDevelopmentMetadataProvider } from "./providers/dev.ts";
import { createOpenAiMetadataProvider, type ImageUrlResolver } from "./providers/openai-live.ts";
import { createIdentifierEnrichmentProvider } from "./providers/identifier-enrichment.ts";
import type { WorkerProviders } from "./pipeline.ts";

const STORAGE_ROOT = storageRoot();
const repository = new SqliteStore();

function buildProviders(): WorkerProviders {
  const openaiKey = process.env.OPENAI_API_KEY;

  // Metadata extraction: use OpenAI when configured, else dev stubs
  const openaiConfig = { apiKey: openaiKey ?? "" };
  const metadata = openaiKey
    ? createOpenAiMetadataProvider(
        openaiConfig,
        {
          async resolveEntryImages(entryId) {
            const entry = await repository.getEntry(entryId);
            if (!entry) return [];
            const images = await repository.getBundleImages(entry.sourceBundleId);
            return images.map((img) => {
              const objectKey = img.remoteObjectKey ?? img.localUri;
              const filePath = resolve(STORAGE_ROOT, objectKey);
              const bytes = readFileSync(filePath);
              const base64 = bytes.toString("base64");
              const mime = img.mimeType || "image/jpeg";
              return {
                objectKey,
                signedUrl: `data:${mime};base64,${base64}`,
                mimeType: mime
              };
            });
          }
        } satisfies ImageUrlResolver
      )
    : createDevelopmentMetadataProvider();

  // Identifier enrichment: always use live provider (free public APIs)
  const identifiers = openaiKey
    ? createIdentifierEnrichmentProvider()
    : createDevelopmentIdentifierProvider();

  return { metadata, identifiers };
}

const runtime = new WorkerRuntime(repository, buildProviders());

let shuttingDown = false;

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function loop(): Promise<void> {
  while (!shuttingDown) {
    const result = await runtime.runPass(new Date().toISOString());
    if (!result) {
      await sleep(750);
      continue;
    }

    console.log(`[worker] ${result.jobType} ${result.entryId} -> ${result.state}`);
  }
}

process.on("SIGINT", () => {
  shuttingDown = true;
});

process.on("SIGTERM", () => {
  shuttingDown = true;
});

console.log("Second Look worker running.");
void loop();
