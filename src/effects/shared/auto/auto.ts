import type { RangeParam } from "../../types";

/**
 * Marks a range param as one the homeostat may steer toward the reference, within `viable`
 * [low, high]: far enough to fit a reference, never so far that it wrecks the look.
 */
export function auto(param: RangeParam, viable: readonly [number, number]): RangeParam {
  return { ...param, regulated: true, viable };
}
