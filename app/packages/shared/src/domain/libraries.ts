/**
 * Second Look serves one organisation, the Friends of the Palo Alto Library.
 * Every record still carries a library id, so a second organisation can be
 * added later without a migration.
 */
export interface LibraryConfig {
  id: string;
  displayName: string;
}

export const DEFAULT_LIBRARY_ID = "fopal";

export const LIBRARIES: Record<string, LibraryConfig> = {
  fopal: { id: "fopal", displayName: "FOPAL" }
};

export function getLibrary(id: string): LibraryConfig {
  const library = LIBRARIES[id];
  if (!library) {
    throw new Error(`Unknown library: ${id}`);
  }
  return library;
}
