import { deinterlace } from "../deinterlace";
import { lzwDecode } from "../lzwDecode";
import { readColorTable } from "../readColorTable";
import type { ByteReader, GifControl, GifRecord } from "../types";

/** An Image Descriptor, its optional local colour table and its compressed indices. */
export function readImageRecord(reader: ByteReader, globalPalette: Uint8Array | null, control: GifControl): GifRecord {
  const left = reader.u16();
  const top = reader.u16();
  const width = reader.u16();
  const height = reader.u16();
  const packed = reader.u8();
  const palette = readColorTable(reader, packed) ?? globalPalette;
  if (!palette) throw new Error("A GIF frame has no colour table");
  const minCodeSize = reader.u8();
  const decoded = lzwDecode(reader.subBlocks(), minCodeSize, width * height);
  const indices = packed & 0x40 ? deinterlace(decoded, width, height) : decoded;
  return { left, top, width, height, palette, indices, ...control };
}
