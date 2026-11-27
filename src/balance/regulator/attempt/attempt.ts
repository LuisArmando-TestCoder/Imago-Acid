import { MIN_GAIN } from "../../constants";
import type { Dimension, Evaluate, RegulatorState } from "../../types";
import { afterHit } from "../afterHit";
import { afterMiss } from "../afterMiss";
import { candidateFor } from "../candidateFor";
import { isSpent } from "../isSpent";

/** Tries one move on the next dimension in turn and keeps it only if the error drops. */
export function attempt(state: RegulatorState, dimensions: readonly Dimension[], evaluate: Evaluate): RegulatorState {
  const dimension = dimensions[state.cursor % dimensions.length];
  if (!dimension) return state;
  const turned = { ...state, cursor: state.cursor + 1 };
  if (isSpent(dimension, state.reach[dimension.id] ?? 0)) return turned;

  const value = candidateFor(dimension, state);
  if (value === state.values[dimension.id]) return afterMiss(turned, dimension);
  const error = evaluate({ ...state.values, [dimension.id]: value });
  const better = error < state.error * (1 - MIN_GAIN);
  return better ? afterHit(turned, { dimension, value, error }) : afterMiss(turned, dimension);
}
