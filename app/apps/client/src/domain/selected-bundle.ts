import type { CaptureBundle } from "../../../../packages/shared/src/domain/types.ts";
import type { Snapshot } from "./local-store.ts";

export function resolveSelectedBundle(snapshot: Snapshot, selectedBundleId: string | null): CaptureBundle | null {
  if (!selectedBundleId) {
    return null;
  }

  return snapshot.recentBundles.find((bundle) => bundle.id === selectedBundleId) ?? null;
}
