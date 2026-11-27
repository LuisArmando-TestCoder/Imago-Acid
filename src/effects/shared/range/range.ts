import type { RangeParam } from "../../types";

/** range("Tone", "contrast", "Contrast", [min, max, step, initial]) */
export function range(
  group: string,
  id: string,
  label: string,
  [min, max, step, initial]: readonly [number, number, number, number],
): RangeParam {
  return { kind: "range", group, id, label, min, max, step, initial };
}
