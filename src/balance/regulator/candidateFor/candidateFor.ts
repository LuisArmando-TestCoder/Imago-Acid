import type { Dimension, ParamValue, RegulatorState } from "../../types";
import { snapTo } from "../snapTo";

/** The next value worth trying on a dimension (may equal the current one: nothing to gain). */
export function candidateFor(dimension: Dimension, state: RegulatorState): ParamValue {
  const reach = state.reach[dimension.id] ?? 0;
  if (dimension.kind === "choice") return dimension.options[reach] ?? String(state.values[dimension.id]);
  const span = dimension.max - dimension.min;
  return snapTo(dimension, Number(state.values[dimension.id]) + reach * span);
}
