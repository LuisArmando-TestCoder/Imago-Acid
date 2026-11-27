import type { Size } from "@/engine";
import { OUTPUT_SHRINK } from "../constants";
import { fitSize } from "../fitSize";

/**
 * The sizes to try for an output, largest first: the size itself, then smaller by OUTPUT_SHRINK
 * each time (same aspect, even sides), down to `floor` on the long side.
 */
export function shrinkSteps(size: Size, floor: number): readonly Size[] {
  const longest = Math.max(size.width, size.height);
  const steps: Size[] = [fitSize(size, longest)];
  for (let side = longest * OUTPUT_SHRINK; side >= floor; side *= OUTPUT_SHRINK) steps.push(fitSize(size, side));
  return steps;
}
