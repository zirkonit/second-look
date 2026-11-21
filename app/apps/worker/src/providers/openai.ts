import type {
  Entry,
  EntryPatch,
  ExtractionResult
} from "../../../../packages/shared/src/domain/types.ts";

export interface MetadataExtractionInput {
  id: string;
  sourceBundleId: string;
  createdAt: string;
}

export interface MetadataProvider {
  extract(input: MetadataExtractionInput): Promise<ExtractionResult>;
}

export interface IdentifierEnrichmentProvider {
  enrich(entry: Entry): Promise<EntryPatch>;
}

export function createNoopMetadataProvider(): MetadataProvider {
  return {
    async extract(): Promise<ExtractionResult> {
      return {
        title: null,
        subtitle: null,
        authors: [],
        publisher: null,
        publicationYear: null,
        isbn13: null,
        isbn10: null,
        issn: null,
        lccn: null,
        oclc: null,
        edition: null,
        notes: null,
        confidenceByField: {},
        evidenceByField: {},
        overallConfidence: 0
      };
    }
  };
}

export function createNoopIdentifierProvider(): IdentifierEnrichmentProvider {
  return {
    async enrich(): Promise<EntryPatch> {
      return {};
    }
  };
}
