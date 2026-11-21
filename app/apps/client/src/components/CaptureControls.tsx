declare const __BUILD_HASH__: string;
import { Camera, CameraDirection, CameraResultType, CameraSource } from "@capacitor/camera";
import { Capacitor } from "@capacitor/core";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { LibraryConfig } from "../../../../packages/shared/src/domain/libraries.ts";
import type { CaptureCoordinator } from "../domain/capture-store.ts";
import type { Snapshot } from "../domain/local-store.ts";

interface CaptureControlsProps {
  coordinator: CaptureCoordinator;
  snapshot: Snapshot;
  onRefresh: () => Promise<void>;
  library: LibraryConfig;
  autoAdvanceAfter?: number;
  onBuildHashTap?: () => void;
}

const DEVICE_ID = Capacitor.isNativePlatform() ? `native-${Capacitor.getPlatform()}` : "web-client";

type CaptureMode = "native-plugin" | "file-input";

function dataUrlToBytes(dataUrl: string): { bytes: Uint8Array; mimeType: string } {
  const match = dataUrl.match(/^data:(.+?);base64,(.+)$/);
  if (!match) {
    throw new Error("Invalid camera image payload");
  }

  const [, mimeType, base64] = match;
  const raw = globalThis.atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let index = 0; index < raw.length; index += 1) {
    bytes[index] = raw.charCodeAt(index);
  }

  return { bytes, mimeType };
}

async function blobDimensions(blob: Blob): Promise<{ width: number; height: number }> {
  if (typeof Image === "undefined" || typeof URL === "undefined") {
    return { width: 0, height: 0 };
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    return await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
      image.onerror = () => reject(new Error("Failed to decode captured image"));
      image.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function nativePhotoToCapture(): Promise<{ bytes: Uint8Array; width: number; height: number; mimeType: string }> {
  const photo = await Camera.getPhoto({
    source: CameraSource.Camera,
    direction: CameraDirection.Rear,
    resultType: CameraResultType.DataUrl,
    quality: 92,
    correctOrientation: true,
    saveToGallery: false,
    presentationStyle: "fullscreen"
  });

  if (!photo.dataUrl) {
    throw new Error("Native camera did not return image data");
  }

  const { bytes, mimeType } = dataUrlToBytes(photo.dataUrl);
  const blob = new Blob([bytes], { type: mimeType });
  const { width, height } = await blobDimensions(blob).catch(() => ({ width: 0, height: 0 }));

  return { bytes, width, height, mimeType };
}

// Cap extra slots so a thumb-spasm on the + button can't push us into a
// 50-shot bundle. Real multi-shot books rarely need more than 4-5 photos.
const MAX_EXTRA_SLOTS = 6;

export function CaptureControls({ coordinator, snapshot, onRefresh, library, autoAdvanceAfter, onBuildHashTap }: CaptureControlsProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [cameraStatus, setCameraStatus] = useState("Starting...");
  const [captureMode, setCaptureMode] = useState<CaptureMode>("file-input");
  const [isSaving, setIsSaving] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  // Extra capacity the user has explicitly requested for the *current*
  // bundle via the + button. Resets to 0 once a bundle finalizes so the next
  // book starts fresh at the default 2-shot capacity.
  const [extraSlots, setExtraSlots] = useState(0);
  // "This copy is signed": only the person holding the book can tell. Applies
  // to the book being photographed and resets for the next one.
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    let disposed = false;

    async function initCapture(): Promise<void> {
      if (Capacitor.isNativePlatform()) {
        try {
          const currentPermissions = await Camera.checkPermissions();
          const cameraState =
            currentPermissions.camera === "prompt"
              ? (await Camera.requestPermissions({ permissions: ["camera"] })).camera
              : currentPermissions.camera;

          if (cameraState !== "granted") {
            throw new Error("Camera permission not granted");
          }

          if (!disposed) {
            setCaptureMode("native-plugin");
            setCameraStatus("Ready");
          }
          return;
        } catch (error) {
          if (!disposed) {
            const detail = error instanceof Error ? error.message : "Native unavailable";
            setCaptureMode("file-input");
            setCameraStatus(detail);
          }
          return;
        }
      }

      if (!disposed) {
        setCaptureMode("file-input");
        setCameraStatus("Ready");
      }
    }

    void initCapture();

    return () => {
      disposed = true;
    };
  }, []);

  async function persistCapture(bytes: Uint8Array, mimeType: string, width: number, height: number): Promise<void> {
    setIsSaving(true);
    try {
      const { bundle } = await coordinator.capture({
        deviceId: DEVICE_ID,
        operatorId: null,
        libraryId: library.id,
        bytes,
        mimeType,
        width,
        height,
        signed
      });
      await onRefresh();

      if (autoAdvanceAfter && autoAdvanceAfter > 0) {
        const images = await coordinator.getBundleImageCount(bundle.id);
        const effectiveMax = autoAdvanceAfter + extraSlots;
        if (images >= effectiveMax) {
          await coordinator.finalizeCurrentBundle(DEVICE_ID, null, library.id, signed);
          setExtraSlots(0);
          setSigned(false);
          await onRefresh();
          setShowFlash(true);
          setTimeout(() => setShowFlash(false), 700);
        }
      }
    } finally {
      setIsSaving(false);
    }
  }

  async function handleShutter(): Promise<void> {
    try {
      if (captureMode === "native-plugin") {
        const frame = await nativePhotoToCapture();
        await persistCapture(frame.bytes, frame.mimeType, frame.width, frame.height);
        return;
      }

      inputRef.current?.click();
    } catch (error) {
      setCameraStatus(error instanceof Error ? error.message : "Capture failed");
    }
  }

  async function handleFileFallback(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    try {
      const file = event.target.files?.[0];
      if (!file) {
        return;
      }

      const bytes = new Uint8Array(await file.arrayBuffer());
      const { width, height } = await blobDimensions(file);
      await persistCapture(bytes, file.type || "image/jpeg", width, height);
    } catch (error) {
      setCameraStatus(error instanceof Error ? error.message : "Capture failed");
    } finally {
      event.target.value = "";
    }
  }

  async function handleNextBook(): Promise<void> {
    await coordinator.finalizeCurrentBundle(DEVICE_ID, null, library.id, signed);
    setExtraSlots(0);
    setSigned(false);
    await onRefresh();
  }

  function handleAddSlot(): void {
    setExtraSlots((current) => Math.min(current + 1, MAX_EXTRA_SLOTS));
  }

  const imageCount = snapshot.activeBundle?.images.length ?? 0;
  const maxShots = (autoAdvanceAfter ?? 2) + extraSlots;
  const canAddSlot = extraSlots < MAX_EXTRA_SLOTS;

  return (
    <>
      {/* Bundle indicator */}
      <div className="bundle-indicator">
        <div className="bundle-indicator__dots">
          {Array.from({ length: maxShots }, (_, i) => (
            <div key={i} className={`shot-dot ${i < imageCount ? "shot-dot--filled" : ""}`} />
          ))}
          <button
            className="bundle-indicator__add"
            onClick={handleAddSlot}
            disabled={!canAddSlot}
            type="button"
            title="One more photo for this book"
            aria-label="Add another photo to this book"
          >+</button>
        </div>
        <span className="bundle-indicator__label">
          Book #{snapshot.stats.captured + 1}
        </span>
        <button
          className={`signed-chip ${signed ? "signed-chip--on" : ""}`}
          onClick={() => setSigned((current) => !current)}
          type="button"
          aria-pressed={signed}
          title="Mark this copy as signed by its author"
        >{signed ? "✓ Signed copy" : "Signed copy?"}</button>
      </div>

      {/* Controls */}
      <div className="capture__controls">
        <span className="capture__spacer" aria-hidden="true" />
        <button className="shutter" disabled={isSaving} onClick={() => void handleShutter()} type="button" />

        <button className="next-btn" onClick={() => void handleNextBook()} type="button" title="Next book">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="13 17 18 12 13 7"/>
            <polyline points="6 17 11 12 6 7"/>
          </svg>
        </button>
      </div>

      <div className="capture__mode">{cameraStatus} <span className="capture__build" onClick={onBuildHashTap}>{__BUILD_HASH__}</span></div>

      {showFlash && (
        <div className="capture__flash">
          <div className="capture__flash-check">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
        </div>
      )}

      <input accept="image/*" capture="environment" hidden onChange={(event) => void handleFileFallback(event)} ref={inputRef} type="file" />
    </>
  );
}
