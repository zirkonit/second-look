/**
 * Strip GPS EXIF metadata from a photograph before it is uploaded and kept.
 *
 * This utility strips GPS-related EXIF data from JPEG image bytes by zeroing
 * out GPS IFD entries in-place. For non-JPEG formats or images without EXIF,
 * the original bytes are returned unchanged.
 */

const JPEG_SOI = 0xffd8;
const APP1_MARKER = 0xffe1;
const EXIF_HEADER = "Exif\0\0";
const GPS_IFD_TAG = 0x8825;

function readUint16(data: Uint8Array, offset: number, littleEndian: boolean): number {
  if (littleEndian) {
    return (data[offset + 1]! << 8) | data[offset]!;
  }
  return (data[offset]! << 8) | data[offset + 1]!;
}

function writeUint32(data: Uint8Array, offset: number, value: number, littleEndian: boolean): void {
  if (littleEndian) {
    data[offset] = value & 0xff;
    data[offset + 1] = (value >> 8) & 0xff;
    data[offset + 2] = (value >> 16) & 0xff;
    data[offset + 3] = (value >> 24) & 0xff;
  } else {
    data[offset] = (value >> 24) & 0xff;
    data[offset + 1] = (value >> 16) & 0xff;
    data[offset + 2] = (value >> 8) & 0xff;
    data[offset + 3] = value & 0xff;
  }
}

/**
 * Strip GPS EXIF data from JPEG bytes.
 * Returns a new Uint8Array with GPS IFD pointer zeroed out if found,
 * or the original bytes if no GPS data is present or the format is not JPEG.
 */
export function stripGpsExif(bytes: Uint8Array): Uint8Array {
  if (bytes.length < 4) return bytes;

  // Check JPEG SOI marker
  const soi = (bytes[0]! << 8) | bytes[1]!;
  if (soi !== JPEG_SOI) return bytes;

  // Find APP1 marker
  let offset = 2;
  while (offset < bytes.length - 4) {
    const marker = (bytes[offset]! << 8) | bytes[offset + 1]!;
    if (marker === APP1_MARKER) {
      break;
    }
    // Not APP1 — skip this segment
    if ((marker & 0xff00) !== 0xff00) return bytes;
    const segmentLength = (bytes[offset + 2]! << 8) | bytes[offset + 3]!;
    offset += 2 + segmentLength;
  }

  if (offset >= bytes.length - 10) return bytes;

  // Verify EXIF header
  const segmentStart = offset + 4; // past marker + length
  let hasExif = true;
  for (let index = 0; index < EXIF_HEADER.length; index++) {
    if (bytes[segmentStart + index] !== EXIF_HEADER.charCodeAt(index)) {
      hasExif = false;
      break;
    }
  }
  if (!hasExif) return bytes;

  const tiffStart = segmentStart + 6;
  if (tiffStart + 8 > bytes.length) return bytes;

  // Determine byte order
  const byteOrderMark = (bytes[tiffStart]! << 8) | bytes[tiffStart + 1]!;
  const littleEndian = byteOrderMark === 0x4949; // "II"
  if (!littleEndian && byteOrderMark !== 0x4d4d) return bytes; // "MM"

  // Read IFD0 offset
  const ifd0Offset = tiffStart + readUint32(bytes, tiffStart + 4, littleEndian);
  if (ifd0Offset + 2 > bytes.length) return bytes;

  const entryCount = readUint16(bytes, ifd0Offset, littleEndian);

  // Make a copy to modify
  const result = new Uint8Array(bytes);

  // Search IFD0 entries for GPS IFD pointer tag (0x8825)
  for (let entry = 0; entry < entryCount; entry++) {
    const entryOffset = ifd0Offset + 2 + entry * 12;
    if (entryOffset + 12 > result.length) break;

    const tag = readUint16(result, entryOffset, littleEndian);
    if (tag === GPS_IFD_TAG) {
      // Zero out the GPS IFD pointer value (last 4 bytes of the 12-byte entry)
      writeUint32(result, entryOffset + 8, 0, littleEndian);
      return result;
    }
  }

  // No GPS IFD found — return original
  return bytes;
}

function readUint32(data: Uint8Array, offset: number, littleEndian: boolean): number {
  if (littleEndian) {
    return (
      (data[offset + 3]! << 24) |
      (data[offset + 2]! << 16) |
      (data[offset + 1]! << 8) |
      data[offset]!
    ) >>> 0;
  }
  return (
    (data[offset]! << 24) |
    (data[offset + 1]! << 16) |
    (data[offset + 2]! << 8) |
    data[offset + 3]!
  ) >>> 0;
}
