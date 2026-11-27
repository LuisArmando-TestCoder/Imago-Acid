import { RECHECK_REACH } from "../../constants";
import type { Dimension, RegulatorState } from "../../types";

/**
 * One last look around before settling: every choice is offered all its options again and every
 * range a small step each way. This is where the choices are made: with everything else tuned, so
 * an alternative has to beat the incumbent at its best.
 */
export function recheck(state: RegulatorState, dimensions: readonly Dimension[]): RegulatorState {
  const reach = dimensions.map(({ id, kind }) => [id, kind === "range" ? RECHECK_REACH : 0] as const);
  return { ...state, reach: Object.fromEntries(reach), misses: {}, confirmed: true };
}
