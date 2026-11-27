import { MAX_SWATCHES, SWATCH_CHROMA_STEP, SWATCH_LIGHT_STEP } from "../constants";
import { toOklab } from "../toOklab";
import type { Swatch } from "../types";

interface Bin {
  l: number;
  a: number;
  b: number;
  count: number;
}

/**
 * The colours an image is made of: its pixels sorted into small cells of Oklab space, each cell
 * one swatch (the mean colour of its pixels and their share of the image), biggest first.
 */
export function swatchesOf(rgba: Float32Array): Swatch[] {
  const count = Math.floor(rgba.length / 4);
  const bins = new Map<string, Bin>();
  for (let i = 0; i < count; i++) {
    const [l, a, b] = toOklab(rgba[i * 4] ?? 0, rgba[i * 4 + 1] ?? 0, rgba[i * 4 + 2] ?? 0);
    const cell = [l / SWATCH_LIGHT_STEP, a / SWATCH_CHROMA_STEP, b / SWATCH_CHROMA_STEP].map(Math.round).join();
    const bin = bins.get(cell) ?? { l: 0, a: 0, b: 0, count: 0 };
    bins.set(cell, { l: bin.l + l, a: bin.a + a, b: bin.b + b, count: bin.count + 1 });
  }
  return Array.from(bins.values())
    .sort((first, second) => second.count - first.count)
    .slice(0, MAX_SWATCHES)
    .map((bin) => ({ l: bin.l / bin.count, a: bin.a / bin.count, b: bin.b / bin.count, share: bin.count / count }));
}
