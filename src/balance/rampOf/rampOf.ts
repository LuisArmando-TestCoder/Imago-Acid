import type { ColorStop } from "@/engine";
import { binColor } from "../binColor";
import { RAMP_BINS } from "../constants";
import { lumaOf } from "../lumaOf";
import { pixelAt } from "../pixelAt";
import { spreadStops } from "../spreadStops";

/**
 * The tone → colour curve of a set of pixels: sorted dark to light, cut into equal groups, each
 * group one stop placed at its luminance. Mapping an effect's intensity through it gives every
 * tone the colour the reference has at that brightness.
 */
export function rampOf(rgba: Float32Array): ColorStop[] {
  const count = Math.floor(rgba.length / 4);
  const luma = Float32Array.from({ length: count }, (_, i) => lumaOf(...pixelAt(rgba, i)));
  const order = Array.from(luma.keys()).sort((i, j) => (luma[i] ?? 0) - (luma[j] ?? 0));
  const bins = Math.min(RAMP_BINS, count);
  const stops = Array.from({ length: bins }, (_, bin) => {
    const members = order.slice(Math.floor((bin * count) / bins), Math.floor(((bin + 1) * count) / bins));
    return binColor(rgba, members);
  });
  return spreadStops(stops);
}
