import { INITIAL_REACH } from "../../constants";
import type { Dimension, ParamValues, RegulatorState } from "../../types";
import { rearm } from "../rearm";
import { snapTo } from "../snapTo";

/** A regulator at `values` (pulled inside each dimension's bounds), ready to seek. */
export function startRegulator(dimensions: readonly Dimension[], values: ParamValues): RegulatorState {
  const inside = dimensions.map((dimension) => {
    const value = values[dimension.id];
    if (dimension.kind === "range") return [dimension.id, snapTo(dimension, Number(value))] as const;
    const known = dimension.options.includes(String(value));
    return [dimension.id, known ? String(value) : (dimension.options[0] ?? "")] as const;
  });
  const blank = {
    values: Object.fromEntries(inside),
    error: Number.POSITIVE_INFINITY,
    reach: {},
    misses: {},
    cursor: 0,
    confirmed: false,
    settled: false,
  };
  return rearm(blank, dimensions, INITIAL_REACH);
}
