import type { SelectParam } from "@/effects";
import { LAYER_PARAM, MOTION_GROUP, NONE } from "../constants";
import { MOTIONS } from "../registry";

/** The choice of motion layer, shown at the top of the Motion group. */
export function layerParam(): SelectParam {
  const options = [{ value: NONE, label: "None" }, ...MOTIONS.map((motion) => ({ value: motion.id, label: motion.name }))];
  return { kind: "select", group: MOTION_GROUP, id: LAYER_PARAM, label: "Layer", options, initial: NONE };
}
