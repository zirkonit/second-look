/**
 * Resize an image for upload. Keeps the original aspect ratio and re-encodes
 * as JPEG. If the image is already small enough, returns the original bytes.
 */

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.82;

export async function resizeForUpload(
  bytes: Uint8Array,
  mimeType: string
): Promise<Uint8Array> {
  // Only resize raster images the browser can decode
  if (!mimeType.startsWith("image/")) return bytes;

  // Browser APIs required — skip in Node/test environments
  if (typeof createImageBitmap !== "function" || typeof OffscreenCanvas !== "function") {
    return bytes;
  }

  const blob = new Blob([bytes], { type: mimeType });
  const bmp = await createImageBitmap(blob);
  const { width, height } = bmp;

  // Already small enough — skip resize
  if (width <= MAX_DIMENSION && height <= MAX_DIMENSION) {
    bmp.close();
    return bytes;
  }

  const scale = MAX_DIMENSION / Math.max(width, height);
  const dw = Math.round(width * scale);
  const dh = Math.round(height * scale);

  const canvas = new OffscreenCanvas(dw, dh);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bmp.close();
    return bytes;
  }
  ctx.drawImage(bmp, 0, 0, dw, dh);
  bmp.close();

  const outBlob = await canvas.convertToBlob({ type: "image/jpeg", quality: JPEG_QUALITY });
  return new Uint8Array(await outBlob.arrayBuffer());
}
