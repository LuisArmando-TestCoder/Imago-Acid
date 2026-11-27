import { FIT_SCALE } from "../constants";

/** Distance → 0..1 score for people: 1 = the colours fit the reference exactly. */
export function fitScore(distance: number): number {
  return Number.isFinite(distance) ? Math.exp(-Math.max(0, distance) / FIT_SCALE) : 0;
}
