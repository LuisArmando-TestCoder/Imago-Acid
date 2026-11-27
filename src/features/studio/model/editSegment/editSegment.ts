import type { Segment, SegmentPatch, Timeline } from "../types";

/** Changes one range; `change` sees the range as it is now. */
export function editSegment(timeline: Timeline, index: number, change: (segment: Segment) => SegmentPatch): Timeline {
  const segments = timeline.segments.map((segment, i) => (i === index ? { ...segment, ...change(segment) } : segment));
  return { ...timeline, segments };
}
