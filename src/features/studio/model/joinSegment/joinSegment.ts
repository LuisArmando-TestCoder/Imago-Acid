import type { Timeline } from "../types";

/** Removes the cut at the start of range `index`: its frames go to the range before, with that one's settings. */
export function joinSegment(timeline: Timeline, index: number): Timeline {
  if (index <= 0 || index >= timeline.segments.length) return timeline;
  return { ...timeline, segments: timeline.segments.filter((_, i) => i !== index) };
}
