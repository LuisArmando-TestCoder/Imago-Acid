import { applyPalette, quantize, type GifWriter } from "gifenc";

/** Adds one RGBA frame with its own 256-colour palette. */
export function encodeGifFrame(writer: GifWriter, rgba: Uint8ClampedArray, width: number, delayMs: number): void {
  const palette = quantize(rgba, 256);
  const index = applyPalette(rgba, palette);
  writer.writeFrame(index, width, rgba.length / 4 / width, { palette, delay: delayMs });
}
