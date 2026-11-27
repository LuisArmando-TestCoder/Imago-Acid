import { rangeAt } from "../rangeAt";
import type { FramePlan, RangeLook } from "../types";

/**
 * What to draw for a frame: its range's look and, inside the range's transition window (the first
 * `duration` seconds after its cut), the range before it, and how far the transition has got.
 */
export function planAt(ranges: readonly RangeLook[], frame: number, time: number, times: readonly number[]): FramePlan {
  const main = rangeAt(ranges, frame);
  const index = ranges.indexOf(main);
  const outgoing = index > 0 ? ranges[index - 1] : undefined;
  if (!main.transition || !outgoing) return { main, outgoing: null, progress: 1 };
  const progress = (time - (times[main.start] ?? 0)) / main.transition.duration;
  return progress >= 0 && progress < 1 ? { main, outgoing, progress } : { main, outgoing: null, progress: 1 };
}
