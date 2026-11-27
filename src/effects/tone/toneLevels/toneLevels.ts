import type { PassContext } from "@/engine";
import { numberParam } from "../../shared";

export interface ToneLevels {
  readonly black: number;
  readonly white: number;
  readonly gamma: number;
}

/** Levels never squeeze the picture into less than this much of the range. */
const MIN_RANGE = 0.08;
/**
 * How far the median is pulled to mid-grey: half way at most, and within a modest gamma, so a
 * night shot stays a night shot and a subject on a big plain backdrop isn't re-exposed for it.
 */
const MID_PULL = 0.5;
const MIN_GAMMA = 0.7;
const MAX_GAMMA = 1.6;

/** This frame's levels from its measured black point, median and white point, scaled by "adapt". */
export function toneLevels({ stats, params }: Pick<PassContext, "stats" | "params">): ToneLevels {
  const adapt = numberParam(params, "adapt");
  const black = adapt * (stats.toneBlack ?? 0);
  const white = Math.max(black + MIN_RANGE, 1 - adapt * (1 - (stats.toneWhite ?? 1)));
  const median = ((stats.toneMid ?? 0.5) - black) / (white - black);
  const balancing = Math.log(0.5) / Math.log(Math.min(0.95, Math.max(0.05, median)));
  const gamma = 1 + adapt * MID_PULL * (Math.min(MAX_GAMMA, Math.max(MIN_GAMMA, balancing)) - 1);
  return { black, white, gamma };
}
