import type { LocalPersistence } from "./local-store.ts";
import { createBrowserLocalPersistence } from "./web-store.ts";

export function createNativeLocalPersistence(): LocalPersistence {
  return createBrowserLocalPersistence();
}
