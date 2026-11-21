/**
 * Where Second Look keeps what it must not lose: the database and the
 * uploaded photographs. One directory, `.data` beside the code unless
 * SECOND_LOOK_DATA names another (a mounted volume, a scratch directory for a
 * trial run).
 */
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function dataDir(): string {
  const configured = process.env.SECOND_LOOK_DATA;
  if (configured) return resolve(configured);
  return resolve(dirname(fileURLToPath(import.meta.url)), "../../../.data");
}

export function databasePath(): string {
  return resolve(dataDir(), "second-look.sqlite");
}

/** Uploaded photographs, under the object keys the client chose (`bundles/<bundle>/<image>`). */
export function storageRoot(): string {
  return resolve(dataDir(), "storage");
}
