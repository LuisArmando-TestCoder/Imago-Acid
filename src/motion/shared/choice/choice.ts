import type { SelectParam } from "@/effects";
import { MOTION_GROUP } from "../../constants";

/** choice("moBlend", "Blend", [["lighten", "Lighten"], …], "lighten") in the Motion group. */
export function choice(id: string, label: string, options: readonly (readonly [string, string])[], initial: string): SelectParam {
  return { kind: "select", group: MOTION_GROUP, id, label, options: options.map(([value, text]) => ({ value, label: text })), initial };
}
