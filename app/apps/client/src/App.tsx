import { startTransition, useEffect, useState } from "react";
import { DEFAULT_LIBRARY_ID, LIBRARIES } from "../../../packages/shared/src/domain/libraries.ts";
import { CaptureCoordinator } from "./domain/capture-store.ts";
import { reportCaptureTimes } from "./domain/capture-times.ts";
import { createNativeLocalPersistence } from "./domain/native-store.ts";
import { HttpRemoteSyncApi } from "./domain/remote-api.ts";
import { ForegroundSyncEngine } from "./domain/sync-core.ts";
import type { Snapshot } from "./domain/local-store.ts";
import { SignIn } from "./components/SignIn.tsx";
import { UnifiedScreen } from "./components/UnifiedScreen.tsx";

const persistence = createNativeLocalPersistence();
const coordinator = new CaptureCoordinator(persistence);

function resolveApiUrl(): string {
  const explicit = import.meta.env.VITE_API_URL as string | undefined;
  if (explicit) return explicit;
  // Under Vite's dev server the API is a second process on port 8787 of the
  // same host (so a phone on the network reaches it too). A built client is
  // served by the API itself: same origin.
  if (import.meta.env.DEV) return `${window.location.protocol}//${window.location.hostname}:8787`;
  if (window.location.protocol.startsWith("http")) return window.location.origin;
  // The iOS shell is not served by anyone: build it with VITE_API_URL set.
  // Without it, the Simulator at least reaches an API on the same Mac.
  return "http://localhost:8787";
}

const remoteApi = new HttpRemoteSyncApi(resolveApiUrl());
const syncEngine = new ForegroundSyncEngine(persistence, remoteApi);
const library = LIBRARIES[DEFAULT_LIBRARY_ID]!;

export default function App() {
  // Until the server says otherwise the app is usable: photographs are saved
  // on the phone first, and a phone with no signal must still be able to
  // take them.
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [snapshot, setSnapshot] = useState<Snapshot>(() => ({
    session: null,
    libraryId: library.id,
    activeBundle: null,
    stats: {
      captured: 0,
      pendingUpload: 0,
      pendingReview: 0,
      filed: 0,
      failed: 0
    },
    queueDepth: 0,
    recentBundles: [],
    reviewBundles: [],
    failedBundles: []
  }));

  async function refresh(): Promise<void> {
    const next = await coordinator.loadSnapshot(library.id);
    startTransition(() => {
      setSnapshot(next);
    });
  }

  useEffect(() => {
    remoteApi.onSignedOut = () => setNeedsSignIn(true);
    void remoteApi.access()
      .then((access) => setNeedsSignIn(access.required && !access.signedIn))
      .catch(() => { /* offline: find out on the first request that gets through */ });
    return () => { remoteApi.onSignedOut = null; };
  }, []);

  useEffect(() => {
    if (needsSignIn) return;
    // Offline, or not signed in after all: the next start tries again.
    void reportCaptureTimes(persistence, remoteApi).catch(() => {});
  }, [needsSignIn]);

  useEffect(() => {
    void refresh();
    const interval = window.setInterval(() => {
      // Nothing is sent while signed out: the uploads wait on the phone.
      if (!needsSignIn) void syncEngine.runPass();
      void refresh();
    }, 1500);
    return () => window.clearInterval(interval);
  }, [needsSignIn]);

  return (
    <div className="app">
      <UnifiedScreen
        coordinator={coordinator}
        syncEngine={syncEngine}
        remoteApi={remoteApi}
        onRefresh={refresh}
        snapshot={snapshot}
        library={library}
      />
      {needsSignIn && (
        <SignIn
          library={library}
          onSubmit={async (code) => {
            await remoteApi.signIn(code);
            setNeedsSignIn(false);
          }}
        />
      )}
    </div>
  );
}
