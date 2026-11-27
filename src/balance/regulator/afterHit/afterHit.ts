import { MAX_REACH, REACH_GROW } from "../../constants";
import type { Dimension, ParamValue, RegulatorState } from "../../types";

interface Hit {
  readonly dimension: Dimension;
  readonly value: ParamValue;
  readonly error: number;
}

/** The candidate was better: adopt it. A range keeps going the same way, a little bolder. */
export function afterHit(state: RegulatorState, { dimension, value, error }: Hit): RegulatorState {
  const { id } = dimension;
  const reach = state.reach[id] ?? 0;
  const bolder = Math.sign(reach) * Math.min(MAX_REACH, Math.abs(reach) * REACH_GROW);
  return {
    ...state,
    values: { ...state.values, [id]: value },
    error,
    reach: { ...state.reach, [id]: dimension.kind === "choice" ? reach + 1 : bolder },
    misses: { ...state.misses, [id]: 0 },
    confirmed: false,
  };
}
