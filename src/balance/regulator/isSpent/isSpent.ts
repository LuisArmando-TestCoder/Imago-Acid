import { REACH_FLOOR } from "../../constants";
import type { Dimension } from "../../types";

/** A dimension with no useful move left: its step has shrunk away, or every option was tried. */
export function isSpent(dimension: Dimension, reach: number): boolean {
  if (dimension.kind === "choice") return reach >= dimension.options.length;
  return Math.abs(reach) < REACH_FLOOR;
}
