import { createBitReader } from "../createBitReader";
import { createLzwTable } from "../createLzwTable";

/** Decompresses one image's LZW data into `pixelCount` palette indices (missing ones stay 0). */
export function lzwDecode(data: Uint8Array, minCodeSize: number, pixelCount: number): Uint8Array {
  const out = new Uint8Array(pixelCount);
  const read = createBitReader(data);
  const table = createLzwTable(minCodeSize);
  let written = 0;
  for (let code = read(table.width()); code >= 0 && written < pixelCount; code = read(table.width())) {
    if (code === table.end) break;
    if (code === table.clear) table.reset();
    else written = table.emit(code, out, written);
  }
  return out;
}
