import type { Rgb } from "@/engine";
import { pixelAt } from "../pixelAt";

const VIVID_SHARE = 0.05;

/** The image's signature colour: the mean of its most saturated pixels. */
export function accentOf(rgba: Float32Array): Rgb {
  const count = Math.floor(rgba.length / 4);
  const chroma = Float32Array.from({ length: count }, (_, i) => {
    const [r, g, b] = pixelAt(rgba, i);
    return Math.max(r, g, b) - Math.min(r, g, b);
  });
  const vivid = Array.from(chroma.keys())
    .sort((i, j) => (chroma[j] ?? 0) - (chroma[i] ?? 0))
    .slice(0, Math.max(1, Math.floor(count * VIVID_SHARE)));
  const sum = vivid.reduce<[number, number, number]>(
    (total, i) => {
      const [r, g, b] = pixelAt(rgba, i);
      return [total[0] + r, total[1] + g, total[2] + b];
    },
    [0, 0, 0],
  );
  return [sum[0] / vivid.length, sum[1] / vivid.length, sum[2] / vivid.length];
}
