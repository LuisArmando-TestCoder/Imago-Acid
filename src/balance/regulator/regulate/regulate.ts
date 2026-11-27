import type { Dimension, Evaluate, RegulatorState } from "../../types";
import { attempt } from "../attempt";
import { isSpent } from "../isSpent";
import { recheck } from "../recheck";
import { wake } from "../wake";

/**
 * One homeostatic step on the current frame. Re-measures the error of the present configuration
 * (the frame may have changed), wakes up if a settled balance has been disturbed, then makes up
 * to `trials` attempts to lower the error. When every dimension has run out of moves it takes one
 * last look around (recheck); only if that finds nothing better does it settle. Pure: same state
 * + same evaluate → same result.
 */
export function regulate(
  state: RegulatorState,
  dimensions: readonly Dimension[],
  evaluate: Evaluate,
  trials: number,
): RegulatorState {
  if (dimensions.length === 0) return state;
  const baseline = evaluate(state.values);
  const awake = wake(state, dimensions, baseline);
  if (!awake) return { ...state, error: Math.min(state.error, baseline) };

  let next = awake;
  for (let trial = 0; trial < trials; trial++) next = attempt(next, dimensions, evaluate);
  const spent = dimensions.every((dimension) => isSpent(dimension, next.reach[dimension.id] ?? 0));
  if (spent && !next.confirmed) return recheck(next, dimensions);
  return { ...next, settled: spent };
}
