import { REACH_SHRINK } from "../../constants";
import type { Dimension, RegulatorState } from "../../types";

/**
 * The candidate was no better. A choice moves on to its next option. A range turns around; if it
 * has now failed both ways, it also halves its step.
 */
export function afterMiss(state: RegulatorState, dimension: Dimension): RegulatorState {
  const { id } = dimension;
  const reach = state.reach[id] ?? 0;
  if (dimension.kind === "choice") return { ...state, reach: { ...state.reach, [id]: reach + 1 } };
  const failedBothWays = (state.misses[id] ?? 0) >= 1;
  return {
    ...state,
    reach: { ...state.reach, [id]: failedBothWays ? -reach * REACH_SHRINK : -reach },
    misses: { ...state.misses, [id]: failedBothWays ? 0 : 1 },
  };
}
