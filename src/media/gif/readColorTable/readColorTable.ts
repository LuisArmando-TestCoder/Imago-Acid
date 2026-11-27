import type { ByteReader } from "../types";

/** A colour table follows its descriptor when bit 7 of `packed` is set; bits 0–2 give its size. */
export function readColorTable(reader: ByteReader, packed: number): Uint8Array | null {
  if ((packed & 0x80) === 0) return null;
  return reader.bytes(3 * (2 << (packed & 0x07)));
}
