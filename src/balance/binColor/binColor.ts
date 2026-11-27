import type { ColorStop } from "@/engine";
import { lumaOf } from "../lumaOf";
import { pixelAt } from "../pixelAt";

/** Vivid pixels speak louder than grey ones, so a bin of mixed pixels doesn't average to mud. */
const BASE_WEIGHT = 0.1;

/** One ramp stop from a group of pixels: chroma-weighted mean colour, at their mean luminance. */
export function binColor(rgba: Float32Array, members: readonly number[]): ColorStop {
  let [red, green, blue, weightSum, lumaSum] = [0, 0, 0, 0, 0];
  for (const index of members) {
    const [r, g, b] = pixelAt(rgba, index);
    const weight = BASE_WEIGHT + Math.max(r, g, b) - Math.min(r, g, b);
    red += r * weight;
    green += g * weight;
    blue += b * weight;
    weightSum += weight;
    lumaSum += lumaOf(r, g, b);
  }
  const total = weightSum || 1;
  return { at: lumaSum / Math.max(1, members.length), color: [red / total, green / total, blue / total] };
}
