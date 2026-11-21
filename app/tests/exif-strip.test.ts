import test from "node:test";
import assert from "node:assert/strict";
import { stripGpsExif } from "../packages/shared/src/domain/exif.ts";

// A photograph taken at home must not carry its coordinates to the server.

test("returns original bytes for non-JPEG input", () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
  const result = stripGpsExif(png);
  assert.equal(result, png, "Non-JPEG should return original reference");
});

test("returns original bytes for empty input", () => {
  const empty = new Uint8Array([]);
  const result = stripGpsExif(empty);
  assert.equal(result, empty);
});

test("returns original bytes for JPEG without EXIF", () => {
  // Minimal JPEG: SOI + EOI, no APP1
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
  const result = stripGpsExif(jpeg);
  assert.equal(result, jpeg, "JPEG without EXIF should return original reference");
});

test("builds a minimal JPEG with GPS IFD and strips it", () => {
  // Build a synthetic JPEG with EXIF containing a GPS IFD pointer
  // JPEG SOI
  const soi = [0xff, 0xd8];
  // APP1 marker
  const app1Marker = [0xff, 0xe1];
  // Exif header
  const exifHeader = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00]; // "Exif\0\0"

  // TIFF header (big endian "MM")
  const tiffHeader = [0x4d, 0x4d, 0x00, 0x2a]; // "MM" + magic 42
  // IFD0 offset (right after TIFF header = offset 8)
  const ifd0Offset = [0x00, 0x00, 0x00, 0x08];

  // IFD0: 1 entry (GPS IFD pointer)
  const ifd0EntryCount = [0x00, 0x01];
  // Tag 0x8825 (GPS IFD), type LONG (4), count 1, value offset 0x00000020
  const gpsEntry = [
    0x88, 0x25, // tag
    0x00, 0x04, // type = LONG
    0x00, 0x00, 0x00, 0x01, // count = 1
    0x00, 0x00, 0x00, 0x20 // value = offset 32 (pointing to some GPS IFD data)
  ];
  // Next IFD offset (0 = no more IFDs)
  const nextIfd = [0x00, 0x00, 0x00, 0x00];

  const exifBody = [
    ...tiffHeader,
    ...ifd0Offset,
    ...ifd0EntryCount,
    ...gpsEntry,
    ...nextIfd
  ];

  // APP1 length = 2 (length field itself) + exifHeader + exifBody
  const app1Length = 2 + exifHeader.length + exifBody.length;
  const app1LengthBytes = [(app1Length >> 8) & 0xff, app1Length & 0xff];

  const jpegBytes = new Uint8Array([
    ...soi,
    ...app1Marker,
    ...app1LengthBytes,
    ...exifHeader,
    ...exifBody,
    0xff, 0xd9 // EOI
  ]);

  const result = stripGpsExif(jpegBytes);

  // Should be a new copy
  assert.notEqual(result, jpegBytes, "Should return a new Uint8Array");
  assert.equal(result.length, jpegBytes.length, "Length should be preserved");

  // Verify GPS IFD pointer is zeroed out
  // The GPS entry value is at: SOI(2) + APP1marker(2) + length(2) + exifHeader(6) + tiffHeader(4) + ifd0Offset(4) + entryCount(2) + tag(2) + type(2) + count(4) + value_offset
  // = 2 + 2 + 2 + 6 + 4 + 4 + 2 + 2 + 2 + 4 = 30 -> value at offset 30
  const valueOffset = 2 + 2 + 2 + 6 + 4 + 4 + 2 + 2 + 2 + 4;
  const gpsPointerValue = (result[valueOffset]! << 24) | (result[valueOffset + 1]! << 16) |
    (result[valueOffset + 2]! << 8) | result[valueOffset + 3]!;
  assert.equal(gpsPointerValue, 0, "GPS IFD pointer should be zeroed");
});

test("JPEG without GPS IFD returns original reference", () => {
  // Build a synthetic JPEG with EXIF but NO GPS IFD
  const soi = [0xff, 0xd8];
  const app1Marker = [0xff, 0xe1];
  const exifHeader = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00];

  // TIFF header (little endian "II")
  const tiffHeader = [0x49, 0x49, 0x2a, 0x00];
  const ifd0Offset = [0x08, 0x00, 0x00, 0x00];

  // IFD0: 1 entry (ImageWidth tag 0x0100, not GPS)
  const ifd0EntryCount = [0x01, 0x00];
  const widthEntry = [
    0x00, 0x01, // tag = ImageWidth (LE)
    0x03, 0x00, // type = SHORT
    0x01, 0x00, 0x00, 0x00, // count = 1
    0x00, 0x04, 0x00, 0x00 // value = 1024
  ];
  const nextIfd = [0x00, 0x00, 0x00, 0x00];

  const exifBody = [
    ...tiffHeader,
    ...ifd0Offset,
    ...ifd0EntryCount,
    ...widthEntry,
    ...nextIfd
  ];

  const app1Length = 2 + exifHeader.length + exifBody.length;
  const app1LengthBytes = [(app1Length >> 8) & 0xff, app1Length & 0xff];

  const jpegBytes = new Uint8Array([
    ...soi,
    ...app1Marker,
    ...app1LengthBytes,
    ...exifHeader,
    ...exifBody,
    0xff, 0xd9
  ]);

  const result = stripGpsExif(jpegBytes);
  assert.equal(result, jpegBytes, "No GPS IFD should return original reference");
});
