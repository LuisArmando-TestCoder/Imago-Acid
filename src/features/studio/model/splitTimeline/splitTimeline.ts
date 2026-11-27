import { nextSegmentId } from "../nextSegmentId";
import { segmentIndexAt } from "../segmentIndexAt";
import type { Timeline } from "../types";

/**
 * Cuts the range under `frame` in two there. The new range starts as a copy of the old one (same
 * effect and settings), chosen on `frame`; the old one keeps its chosen frame if it is still its own.
 */
export function splitTimeline(timeline: Timeline, frame: number): Timeline {
  const index = segmentIndexAt(timeline, frame);
  const segment = timeline.segments[index];
  if (!segment || frame <= segment.start || frame >= timeline.frameCount) return timeline;
  const before = { ...segment, anchor: Math.min(segment.anchor, frame - 1) };
  const after = { ...segment, id: nextSegmentId(timeline), start: frame, anchor: frame };
  const segments = [...timeline.segments.slice(0, index), before, after, ...timeline.segments.slice(index + 1)];
  return { ...timeline, segments, issued: timeline.issued + 1 };
}
