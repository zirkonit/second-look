import { z } from "zod";

export const extractionResultSchema = z.object({
  title: z.string().nullable(),
  subtitle: z.string().nullable(),
  authors: z.array(z.string()),
  publisher: z.string().nullable(),
  publicationYear: z.number().int().nullable(),
  isbn13: z.string().nullable(),
  isbn10: z.string().nullable(),
  issn: z.string().nullable(),
  lccn: z.string().nullable(),
  oclc: z.string().nullable(),
  edition: z.string().nullable(),
  notes: z.string().nullable(),
  confidenceByField: z.record(z.number()),
  evidenceByField: z.record(
    z.array(
      z.object({
        imageIndex: z.number().int().nonnegative(),
        snippet: z.string()
      })
    )
  ),
  overallConfidence: z.number().min(0).max(1)
});
