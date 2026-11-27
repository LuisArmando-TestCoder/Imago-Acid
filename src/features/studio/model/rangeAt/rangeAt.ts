import type { RangeLook } from "../types";

/** The range a frame falls in. */
export function rangeAt(ranges: readonly RangeLook[], frame: number): RangeLook {
  const range = ranges.findLast((each) => each.start <= frame) ?? ranges[0];
  if (!range) throw new Error("Nothing to render with");
  return range;
}
