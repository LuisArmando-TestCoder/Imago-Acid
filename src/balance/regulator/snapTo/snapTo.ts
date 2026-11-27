import type { RangeDimension } from "../../types";

/** Clamps a value into the dimension and onto its step grid. */
export function snapTo({ min, max, step }: RangeDimension, value: number): number {
  const clamped = Math.min(max, Math.max(min, value));
  const snapped = Math.round(clamped / step) * step;
  return Number(Math.min(max, Math.max(min, snapped)).toFixed(6));
}
