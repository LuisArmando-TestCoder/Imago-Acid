import type { ColorStop } from "@/engine";
import { RAMP_MIN_GAP } from "../constants";

/**
 * Stretches stop positions to span 0..1 and merges stops that land on top of each other
 * (the shaders blend between consecutive stops, which must be strictly increasing).
 */
export function spreadStops(stops: readonly ColorStop[]): ColorStop[] {
  const first = stops[0];
  const last = stops.at(-1);
  if (!first || !last) return [];
  const span = last.at - first.at || 1;
  const spread: ColorStop[] = [];
  for (const stop of stops) {
    const at = (stop.at - first.at) / span;
    const previous = spread.at(-1);
    if (!previous || at - previous.at >= RAMP_MIN_GAP) spread.push({ at, color: stop.color });
  }
  return spread;
}
