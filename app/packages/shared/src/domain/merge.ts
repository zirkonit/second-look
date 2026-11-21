import { fieldNames } from "./types.ts";
import type { Entry, EntryPatch, FieldName, FieldOwnership } from "./types.ts";

const SOURCE_PRECEDENCE: Record<FieldOwnership, number> = {
  manual: 5,
  printed_page: 4,
  identifier_enrichment: 3,
  heuristic: 2,
  none: 1
};

const MUTABLE_FIELDS = new Set<FieldName>(fieldNames);
const OPERATIONAL_FIELDS = new Set<FieldName>([
  "status",
  "reviewRequired",
  "parseConfidence"
]);

export interface MergeOptions {
  source: FieldOwnership;
  nowIso: string;
  inputVersion?: number;
}

export interface MergeResult {
  entry: Entry;
  changedFields: FieldName[];
  stale: boolean;
}

function arraysEqual(left: unknown[], right: unknown[]): boolean {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}

function valuesEqual(left: unknown, right: unknown): boolean {
  if (Array.isArray(left) && Array.isArray(right)) {
    return arraysEqual(left, right);
  }
  return left === right;
}

function currentFieldSource(entry: Entry, field: FieldName): FieldOwnership {
  return entry.fieldSources[field] ?? "none";
}

function patchKeys(patch: EntryPatch): FieldName[] {
  return Object.keys(patch).filter((key): key is FieldName => MUTABLE_FIELDS.has(key as FieldName));
}

export function createEntryFromBundle(
  bundleId: string,
  entryId: string,
  nowIso: string,
  libraryId: string = "fopal"
): Entry {
  return {
    id: entryId,
    sourceBundleId: bundleId,
    libraryId,
    version: 1,
    status: "created",
    reviewRequired: false,
    title: null,
    subtitle: null,
    authors: [],
    authorDisplay: null,
    publisher: null,
    publicationYear: null,
    isbn13: null,
    isbn10: null,
    issn: null,
    lccn: null,
    oclc: null,
    signed: false,
    price: null,
    priceCurrency: "USD",
    priceSource: null,
    priceCheckedAt: null,
    parseConfidence: null,
    manualLocks: [],
    sourceSummary: {},
    fieldSources: {},
    createdAt: nowIso,
    updatedAt: nowIso
  };
}

export function mergeEntry(existing: Entry, patch: EntryPatch, options: MergeOptions): MergeResult {
  if (options.inputVersion !== undefined && options.source !== "manual" && existing.version !== options.inputVersion) {
    return { entry: existing, changedFields: [], stale: true };
  }

  const next: Entry = {
    ...existing,
    manualLocks: [...existing.manualLocks],
    authors: [...existing.authors],
    sourceSummary: {
      ...existing.sourceSummary,
      ...(patch.sourceSummary ?? {})
    },
    fieldSources: {
      ...existing.fieldSources
    }
  };

  const changedFields: FieldName[] = [];

  for (const field of patchKeys(patch)) {
    const incomingValue = patch[field];
    if (incomingValue === undefined) {
      continue;
    }

    if (!OPERATIONAL_FIELDS.has(field) && next.manualLocks.includes(field) && options.source !== "manual") {
      continue;
    }

    const currentSource = currentFieldSource(next, field);
    if (!OPERATIONAL_FIELDS.has(field) && SOURCE_PRECEDENCE[options.source] < SOURCE_PRECEDENCE[currentSource]) {
      continue;
    }

    const currentValue = next[field];
    if (valuesEqual(currentValue, incomingValue)) {
      continue;
    }

    next[field] = Array.isArray(incomingValue) ? [...incomingValue] : incomingValue;
    next.fieldSources[field] = options.source;
    changedFields.push(field);
  }

  const requestedLocks = patch.manualLocks ?? [];
  let addedLocks = 0;
  for (const field of requestedLocks) {
    if (!next.manualLocks.includes(field)) {
      next.manualLocks.push(field);
      addedLocks += 1;
    }
  }

  if (changedFields.length > 0 || addedLocks > 0) {
    next.version = existing.version + 1;
    next.updatedAt = options.nowIso;
  }

  return { entry: next, changedFields, stale: false };
}
