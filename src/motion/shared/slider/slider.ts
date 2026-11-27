import { range, type RangeParam } from "@/effects";
import { MOTION_GROUP } from "../../constants";

/** slider("moPersist", "Persistence", [min, max, step, initial]) in the Motion group. */
export function slider(id: string, label: string, bounds: readonly [number, number, number, number]): RangeParam {
  return range(MOTION_GROUP, id, label, bounds);
}
