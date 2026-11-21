import {
  metadataExtractionPrompt,
  metadataExtractionJsonSchema
} from "../../../../packages/prompts/src/metadata.ts";
import { extractionResultSchema } from "../../../../packages/shared/src/schema/entry.ts";
import type { ExtractionResult } from "../../../../packages/shared/src/domain/types.ts";
import type { MetadataExtractionInput, MetadataProvider } from "./openai.ts";

export interface OpenAiConfig {
  apiKey: string;
  baseUrl?: string;
  /** Model that reads the photographed pages (default "gpt-5.6-sol"). */
  model?: string;
  /** Reasoning effort level (default "low"). */
  reasoningEffort?: "none" | "low" | "medium" | "high" | "xhigh" | "max";
}

export interface EntryImageRef {
  objectKey: string;
  signedUrl: string;
  mimeType: string;
}

export interface ImageUrlResolver {
  resolveEntryImages(entryId: string): Promise<EntryImageRef[]>;
}

async function callResponsesApi(
  config: OpenAiConfig,
  systemPrompt: string,
  userContent: unknown[],
  jsonSchema: Record<string, unknown>,
  schemaName: string,
  tools?: Array<Record<string, unknown>>
): Promise<unknown> {
  const baseUrl = config.baseUrl ?? "https://api.openai.com";
  const model = config.model ?? "gpt-5.6-sol";
  const effort = config.reasoningEffort ?? "low";
  const body: Record<string, unknown> = {
    model,
    input: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userContent }
    ],
    text: {
      format: {
        type: "json_schema",
        name: schemaName,
        schema: jsonSchema,
        strict: true
      }
    }
  };
  if (effort !== "none") {
    body.reasoning = { effort };
  }
  if (tools && tools.length > 0) {
    body.tools = tools;
  }
  const response = await fetch(`${baseUrl}/v1/responses`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${config.apiKey}`
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`OpenAI Responses API ${response.status}: ${body}`);
  }

  const result = (await response.json()) as {
    output?: Array<{ type: string; content?: Array<{ type: string; text?: string }> }>;
  };

  const message = result.output?.find((item) => item.type === "message");
  const textBlock = message?.content?.find((block) => block.type === "output_text");
  if (!textBlock?.text) {
    throw new Error("OpenAI Responses API returned no text output");
  }

  return JSON.parse(textBlock.text);
}

export function createOpenAiMetadataProvider(
  config: OpenAiConfig,
  imageResolver: ImageUrlResolver
): MetadataProvider {
  return {
    async extract(input: MetadataExtractionInput): Promise<ExtractionResult> {
      const images = await imageResolver.resolveEntryImages(input.id);
      if (images.length === 0) {
        throw new Error(`No images available for entry ${input.id}`);
      }

      const userContent: unknown[] = images.map((img) => ({
        type: "input_image",
        image_url: img.signedUrl
      }));
      userContent.push({
        type: "input_text",
        text: "Extract all bibliographic metadata from these book photos. Return structured JSON."
      });

      const raw = await callResponsesApi(
        config,
        metadataExtractionPrompt,
        userContent,
        metadataExtractionJsonSchema as unknown as Record<string, unknown>,
        "extraction_result"
      );

      return extractionResultSchema.parse(raw);
    }
  };
}
