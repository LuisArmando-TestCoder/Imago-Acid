import type { GifRecord } from "../types";

/** Disposal 2: the block's rectangle goes back to transparent. */
export function clearRecord(canvas: Uint8ClampedArray, canvasWidth: number, record: GifRecord): void {
  const canvasHeight = canvas.length / 4 / canvasWidth;
  const right = Math.min(canvasWidth, record.left + record.width);
  for (let row = record.top; row < Math.min(canvasHeight, record.top + record.height); row++) {
    canvas.fill(0, (row * canvasWidth + record.left) * 4, (row * canvasWidth + right) * 4);
  }
}
