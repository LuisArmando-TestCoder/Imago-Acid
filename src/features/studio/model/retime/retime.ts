import type { Timeline } from "../types";

/** New media: one range over all of it, keeping the first range's effect and settings. */
export function retime(timeline: Timeline, frameCount: number): Timeline {
  const [first] = timeline.segments;
  if (!first) throw new Error("A timeline always has a range");
  return { ...timeline, frameCount: Math.max(1, frameCount), segments: [{ ...first, start: 0, anchor: 0 }] };
}
