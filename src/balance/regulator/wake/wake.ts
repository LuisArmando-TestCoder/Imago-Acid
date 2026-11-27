import { DISTURBANCE } from "../../constants";
import type { Dimension, RegulatorState } from "../../types";
import { rearm } from "../rearm";

/**
 * The regulator with its freshly measured error, ready to make attempts; or null if it is settled
 * and the error has not risen enough to disturb it.
 */
export function wake(state: RegulatorState, dimensions: readonly Dimension[], baseline: number): RegulatorState | null {
  if (!state.settled) return { ...state, error: baseline };
  const disturbed = baseline > state.error * (1 + DISTURBANCE);
  return disturbed ? { ...rearm(state, dimensions), error: baseline } : null;
}
