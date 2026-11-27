import { INITIAL_REACH } from "../../constants";
import type { Dimension, RegulatorState } from "../../types";

/**
 * (Re)starts the search from where the state is: every range gets a step of `boldness` (half the
 * first-time step by default, for when conditions merely changed). Choices are left alone for
 * now: the incumbent option is tuned first, and the alternatives get their turn at the recheck,
 * against a tuned incumbent rather than a raw one.
 */
export function rearm(
  state: RegulatorState,
  dimensions: readonly Dimension[],
  boldness = INITIAL_REACH / 2,
): RegulatorState {
  const reach = dimensions.map((dimension) =>
    dimension.kind === "range" ? ([dimension.id, boldness] as const) : ([dimension.id, dimension.options.length] as const),
  );
  return { ...state, reach: Object.fromEntries(reach), misses: {}, confirmed: false, settled: dimensions.length === 0 };
}
