import type { Entry, EntryPatch } from "../../../../packages/shared/src/domain/types.ts";
import type { IdentifierEnrichmentProvider } from "./openai.ts";

interface OpenLibraryDoc {
  title?: string;
  subtitle?: string;
  publishers?: Array<{ name: string }>;
  publish_date?: string;
  authors?: Array<{ name: string }>;
  subjects?: Array<{ name: string }>;
  identifiers?: {
    isbn_13?: string[];
    isbn_10?: string[];
    lccn?: string[];
    oclc?: string[];
  };
  number_of_pages?: number;
}

interface GoogleBooksVolumeInfo {
  title?: string;
  subtitle?: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  industryIdentifiers?: Array<{ type: string; identifier: string }>;
  categories?: string[];
}

async function fetchOpenLibrary(entry: Entry): Promise<EntryPatch> {
  const bibkeys: string[] = [];
  if (entry.isbn13) bibkeys.push(`ISBN:${entry.isbn13}`);
  if (entry.isbn10) bibkeys.push(`ISBN:${entry.isbn10}`);
  if (entry.lccn) bibkeys.push(`LCCN:${entry.lccn}`);
  if (entry.oclc) bibkeys.push(`OCLC:${entry.oclc}`);

  if (bibkeys.length === 0) return {};

  const url = `https://openlibrary.org/api/books?bibkeys=${encodeURIComponent(bibkeys.join(","))}&jscmd=data&format=json`;
  const response = await fetch(url);
  if (!response.ok) return {};

  const data = (await response.json()) as Record<string, OpenLibraryDoc>;
  const doc = Object.values(data)[0];
  if (!doc) return {};

  const patch: EntryPatch = {};

  if (!entry.publisher && doc.publishers?.[0]?.name) {
    patch.publisher = doc.publishers[0].name;
  }

  if (!entry.publicationYear && doc.publish_date) {
    const yearMatch = doc.publish_date.match(/\d{4}/);
    if (yearMatch) {
      patch.publicationYear = Number(yearMatch[0]);
    }
  }

  if (entry.authors.length === 0 && doc.authors && doc.authors.length > 0) {
    patch.authors = doc.authors.map((a) => a.name);
    patch.authorDisplay = doc.authors.map((a) => a.name).join(", ");
  }

  if (!entry.oclc && doc.identifiers?.oclc?.[0]) {
    patch.oclc = doc.identifiers.oclc[0];
  }

  if (!entry.lccn && doc.identifiers?.lccn?.[0]) {
    patch.lccn = doc.identifiers.lccn[0];
  }

  if (!entry.isbn13 && doc.identifiers?.isbn_13?.[0]) {
    patch.isbn13 = doc.identifiers.isbn_13[0];
  }

  return patch;
}

async function fetchGoogleBooks(entry: Entry): Promise<EntryPatch> {
  let query = "";
  if (entry.isbn13) {
    query = `isbn:${entry.isbn13}`;
  } else if (entry.isbn10) {
    query = `isbn:${entry.isbn10}`;
  } else if (entry.title) {
    const parts = [entry.title];
    if (entry.authorDisplay) parts.push(`inauthor:${entry.authorDisplay}`);
    query = parts.join("+");
  }

  if (!query) return {};

  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=1`;
  const response = await fetch(url);
  if (!response.ok) return {};

  const data = (await response.json()) as { items?: Array<{ volumeInfo: GoogleBooksVolumeInfo }> };
  const volume = data.items?.[0]?.volumeInfo;
  if (!volume) return {};

  const patch: EntryPatch = {};

  if (!entry.publisher && volume.publisher) {
    patch.publisher = volume.publisher;
  }

  if (!entry.publicationYear && volume.publishedDate) {
    const yearMatch = volume.publishedDate.match(/\d{4}/);
    if (yearMatch) {
      patch.publicationYear = Number(yearMatch[0]);
    }
  }

  if (entry.authors.length === 0 && volume.authors && volume.authors.length > 0) {
    patch.authors = volume.authors;
    patch.authorDisplay = volume.authors.join(", ");
  }

  if (!entry.isbn13) {
    const isbn13 = volume.industryIdentifiers?.find((id) => id.type === "ISBN_13");
    if (isbn13) patch.isbn13 = isbn13.identifier;
  }

  if (!entry.isbn10) {
    const isbn10 = volume.industryIdentifiers?.find((id) => id.type === "ISBN_10");
    if (isbn10) patch.isbn10 = isbn10.identifier;
  }

  return patch;
}

export function createIdentifierEnrichmentProvider(): IdentifierEnrichmentProvider {
  return {
    async enrich(entry: Entry): Promise<EntryPatch> {
      const merged: EntryPatch = {};

      try {
        const olPatch = await fetchOpenLibrary(entry);
        Object.assign(merged, olPatch);
      } catch {
        // Open Library unavailable; continue with Google Books
      }

      try {
        const gbPatch = await fetchGoogleBooks(entry);
        // Only fill fields that Open Library didn't already provide
        for (const [key, value] of Object.entries(gbPatch)) {
          if (merged[key as keyof EntryPatch] === undefined) {
            (merged as Record<string, unknown>)[key] = value;
          }
        }
      } catch {
        // Google Books unavailable; return what we have
      }

      return merged;
    }
  };
}
