import type { GifRecord } from "../types";

/** Draws one image block onto the RGBA canvas, skipping its transparent pixels and anything off-canvas. */
export function paintRecord(canvas: Uint8ClampedArray, canvasWidth: number, record: GifRecord): void {
  const { palette, indices, transparentIndex } = record;
  const rows = Math.min(record.height, canvas.length / 4 / canvasWidth - record.top);
  const columns = Math.min(record.width, canvasWidth - record.left);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const index = indices[y * record.width + x] ?? 0;
      if (index === transparentIndex || index * 3 + 2 >= palette.length) continue;
      const at = ((record.top + y) * canvasWidth + record.left + x) * 4;
      canvas.set(palette.subarray(index * 3, index * 3 + 3), at);
      canvas[at + 3] = 255;
    }
  }
}
