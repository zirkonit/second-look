import { z } from "zod";

const uuid = z.string().uuid();

export const sessionCreateSchema = z.object({
  deviceId: z.string().min(1),
  operatorId: z.string().min(1).nullable().default(null),
  // Second Look has one library; a request that names none gets it.
  libraryId: z.string().min(1).default("fopal")
});

export const bundleRegisterSchema = z.object({
  bundleId: uuid,
  sessionId: uuid,
  // Second Look has one library; a request that names none gets it.
  libraryId: z.string().min(1).default("fopal"),
  signed: z.boolean().default(false),
  bundleHash: z.string().min(1),
  finalizedAt: z.string().datetime(),
  idempotencyKey: z.string().min(1)
});

export const imageUploadCompleteSchema = z.object({
  bundleId: uuid,
  imageId: uuid,
  objectKey: z.string().min(1),
  sha256: z.string().min(1),
  orderIndex: z.number().int().nonnegative(),
  mimeType: z.string().min(1),
  width: z.number().int().nonnegative(),
  height: z.number().int().nonnegative(),
  bytes: z.number().int().nonnegative(),
  idempotencyKey: z.string().min(1)
});

export const finalizeRemoteSchema = z.object({
  bundleId: uuid,
  idempotencyKey: z.string().min(1)
});

export const reviewSaveSchema = z.object({
  entryId: uuid,
  patch: z.record(z.unknown()),
  manualLocks: z.array(z.string()).default([]),
  idempotencyKey: z.string().min(1)
});

export const signInSchema = z.object({
  code: z.string().min(1).max(200)
});

export const rerunSchema = z.object({
  entryId: uuid,
  jobs: z.array(z.enum(["metadata_extract", "identifier_enrich", "file_entry"])),
  idempotencyKey: z.string().min(1)
});
