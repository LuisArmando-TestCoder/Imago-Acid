import { useCallback, useMemo, useState } from "react";
import { findEffect } from "@/effects";
import type { LoadedMedia } from "@/media";
import { createTimeline, editSegment, joinSegment, moveCut, retime, segmentIndexAt, splitTimeline } from "../../model";
import type { Segment, SegmentPatch, Timeline } from "../../model";

export interface TimelineHandle {
  readonly timeline: Timeline;
  /** The range under the playhead: the one being edited. */
  readonly index: number;
  readonly segment: Segment;
  /** Edits the range under the playhead; the frame on show becomes its chosen frame. */
  readonly edit: (change: (segment: Segment) => SegmentPatch) => void;
  /** Cuts at the frame on show. */
  readonly split: () => void;
  readonly join: (index: number) => void;
  readonly moveCut: (index: number, frame: number) => void;
}

interface Held {
  readonly media: LoadedMedia | null;
  readonly timeline: Timeline;
}

/** The clip's ranges. New media starts over with one range, keeping the first range's settings. */
export function useTimeline(media: LoadedMedia | null, frame: number): TimelineHandle {
  const [held, setHeld] = useState<Held>(() => ({ media: null, timeline: createTimeline(1, findEffect("").id) }));
  const frameCount = media?.kind === "motion" ? media.times.length : 1;
  // Derived once per change: a fresh object every render would rebuild the homeostat every render.
  const timeline = useMemo(() => (held.media === media ? held.timeline : retime(held.timeline, frameCount)), [held, media, frameCount]);
  const index = segmentIndexAt(timeline, frame);
  const segment = timeline.segments[index] ?? timeline.segments[0];
  if (!segment) throw new Error("A timeline always has a range");

  const change = useCallback(
    (next: (timeline: Timeline) => Timeline) =>
      setHeld((current) => ({ media, timeline: next(current.media === media ? current.timeline : retime(current.timeline, frameCount)) })),
    [media, frameCount],
  );
  const edit = useCallback(
    (patch: (segment: Segment) => SegmentPatch) =>
      change((now) => editSegment(now, segmentIndexAt(now, frame), (each) => ({ ...patch(each), anchor: frame }))),
    [change, frame],
  );
  const split = useCallback(() => change((now) => splitTimeline(now, frame)), [change, frame]);
  const join = useCallback((at: number) => change((now) => joinSegment(now, at)), [change]);
  const move = useCallback((at: number, to: number) => change((now) => moveCut(now, at, to)), [change]);

  return { timeline, index, segment, edit, split, join, moveCut: move };
}
