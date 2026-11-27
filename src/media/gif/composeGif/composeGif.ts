import { clearRecord } from "../clearRecord";
import { paintRecord } from "../paintRecord";
import type { GifFrame, ParsedGif } from "../types";

/**
 * Plays the image blocks onto a canvas the way a browser does, yielding the whole picture after
 * each one, then disposing of it as the block asks (keep, clear, or restore what was before).
 */
export function* composeGif({ width, height, records }: ParsedGif): Generator<GifFrame> {
  const canvas = new Uint8ClampedArray(width * height * 4);
  for (const record of records) {
    const before = record.disposal === 3 ? canvas.slice() : null;
    paintRecord(canvas, width, record);
    yield { rgba: canvas.slice(), delayMs: record.delayMs };
    if (record.disposal === 2) clearRecord(canvas, width, record);
    if (before) canvas.set(before);
  }
}
