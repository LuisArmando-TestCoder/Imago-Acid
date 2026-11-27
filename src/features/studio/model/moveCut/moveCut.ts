import { segmentEnd } from "../segmentEnd";
import type { Timeline } from "../types";

/** Moves the cut at the start of range `index` to `frame`, never past its neighbours' cuts. */
export function moveCut(timeline: Timeline, index: number, frame: number): Timeline {
  const previous = timeline.segments[index - 1];
  const segment = timeline.segments[index];
  if (!previous || !segment) return timeline;
  const start = Math.min(segmentEnd(timeline, index) - 1, Math.max(previous.start + 1, Math.round(frame)));
  if (start === segment.start) return timeline;
  const segments = timeline.segments.map((each, i) => {
    if (i === index - 1) return { ...each, anchor: Math.min(each.anchor, start - 1) };
    if (i === index) return { ...each, start, anchor: Math.max(each.anchor, start) };
    return each;
  });
  return { ...timeline, segments };
}
