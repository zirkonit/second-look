import type { EntryPatch, ExtractionResult } from "../../../../packages/shared/src/domain/types.ts";
import type { IdentifierEnrichmentProvider, MetadataExtractionInput, MetadataProvider } from "./openai.ts";

export function createDevelopmentMetadataProvider(): MetadataProvider {
  return {
    async extract(input: MetadataExtractionInput): Promise<ExtractionResult> {
      const shortId = input.sourceBundleId.slice(0, 8);
      return {
        title: `Captured bundle ${shortId}`,
        subtitle: null,
        authors: [],
        publisher: "Second Look Dev",
        publicationYear: new Date(input.createdAt).getUTCFullYear(),
        isbn13: null,
        isbn10: null,
        issn: null,
        lccn: null,
        oclc: null,
        edition: null,
        notes: "Development fallback extraction. Replace with OpenAI provider for production metadata.",
        confidenceByField: {
          title: 0.42,
          publisher: 0.2,
          publicationYear: 0.3
        },
        evidenceByField: {},
        overallConfidence: 0.42
      };
    }
  };
}

export function createDevelopmentIdentifierProvider(): IdentifierEnrichmentProvider {
  return {
    async enrich(): Promise<EntryPatch> {
      return {};
    }
  };
}
