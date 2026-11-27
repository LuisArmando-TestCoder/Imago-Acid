import { describe, expect, it } from "vitest";
import {
  createTimeline,
  editSegment,
  exportLabel,
  formatFrame,
  formatTimecode,
  frameAtRatio,
  joinSegment,
  moveCut,
  rangeAt,
  retime,
  segmentEnd,
  segmentIndexAt,
  splitTimeline,
  timelineLabel,
  transportCommand,
} from ".";
import type { RangeLook, Timeline } from ".";

const starts = (timeline: Timeline): number[] => timeline.segments.map((segment) => segment.start);
const anchors = (timeline: Timeline): number[] => timeline.segments.map((segment) => segment.anchor);

/** 100 frames cut at 30 and 70. */
function threeRanges(): Timeline {
  return splitTimeline(splitTimeline(createTimeline(100, "aura"), 70), 30);
}

describe("timeline", () => {
  it("starts as one range over the whole clip, and a still is one frame", () => {
    expect(createTimeline(75, "gel")).toEqual({ frameCount: 75, segments: [{ id: "s1", start: 0, anchor: 0, effectId: "gel", params: {} }], issued: 1 });
    expect(createTimeline(0, "gel").frameCount).toBe(1);
  });

  it("cuts a range in two, the new one a copy chosen on the cut", () => {
    const tuned = editSegment(createTimeline(100, "aura"), 0, () => ({ params: { aura: { halo: 0.7 } }, anchor: 50 }));
    const cut = splitTimeline(tuned, 40);
    expect(starts(cut)).toEqual([0, 40]);
    expect(anchors(cut)).toEqual([39, 40]);
    expect(cut.segments[1]).toMatchObject({ id: "s2", effectId: "aura", params: { aura: { halo: 0.7 } } });
  });

  it("ignores cuts that would make an empty range", () => {
    const timeline = threeRanges();
    [0, 30, 70, 100, -5].forEach((frame) => expect(splitTimeline(timeline, frame)).toBe(timeline));
  });

  it("finds the range of any frame and where it ends", () => {
    const timeline = threeRanges();
    expect([0, 29, 30, 69, 70, 99].map((frame) => segmentIndexAt(timeline, frame))).toEqual([0, 0, 1, 1, 2, 2]);
    expect([0, 1, 2].map((index) => segmentEnd(timeline, index))).toEqual([30, 70, 100]);
  });

  it("gives every new range an id no range has had", () => {
    const timeline = threeRanges();
    const again = splitTimeline(joinSegment(timeline, 1), 50);
    expect(new Set(again.segments.map((segment) => segment.id)).size).toBe(3);
    expect(again.segments.map((segment) => segment.id)).not.toContain(timeline.segments[1]?.id);
  });

  it("joins a range into the one before, never the first", () => {
    const timeline = threeRanges();
    expect(starts(joinSegment(timeline, 1))).toEqual([0, 70]);
    expect(joinSegment(timeline, 0)).toBe(timeline);
    expect(joinSegment(timeline, 3)).toBe(timeline);
  });

  it("moves a cut between its neighbours, keeping chosen frames inside their ranges", () => {
    const timeline = editSegment(threeRanges(), 0, () => ({ anchor: 25 }));
    expect(starts(moveCut(timeline, 1, 50))).toEqual([0, 50, 70]);
    expect(starts(moveCut(timeline, 1, 0))).toEqual([0, 1, 70]);
    expect(starts(moveCut(timeline, 1, 99))).toEqual([0, 69, 70]);
    expect(anchors(moveCut(timeline, 1, 10))).toEqual([9, 30, 70]);
    expect(anchors(moveCut(timeline, 1, 60))).toEqual([25, 60, 70]);
    expect(moveCut(timeline, 0, 10)).toBe(timeline);
  });

  it("keeps the first range's settings when the media changes", () => {
    const timeline = editSegment(threeRanges(), 0, () => ({ effectId: "gel", anchor: 20 }));
    expect(retime(timeline, 30)).toEqual({ frameCount: 30, segments: [{ ...timeline.segments[0], start: 0, anchor: 0 }], issued: 3 });
  });

  it("names a file after the effects it uses", () => {
    const timeline = editSegment(threeRanges(), 1, () => ({ effectId: "gel" }));
    expect(timelineLabel(timeline)).toBe("aura+gel");
    expect(timelineLabel(createTimeline(1, "riso"))).toBe("riso");
  });

  it("maps track positions to frames (cells) and to cuts (boundaries)", () => {
    expect([0, 0.0999, 0.1, 0.999, 1, 1.5].map((ratio) => frameAtRatio(ratio, 10, true))).toEqual([0, 0, 1, 9, 9, 9]);
    expect([0, 0.04, 0.06, 1].map((ratio) => frameAtRatio(ratio, 10, false))).toEqual([0, 0, 1, 10]);
  });

  it("finds the locked range of a frame", () => {
    const ranges = [{ start: 0 }, { start: 30 }, { start: 70 }] as unknown as RangeLook[];
    expect([0, 29, 30, 99].map((frame) => rangeAt(ranges, frame).start)).toEqual([0, 0, 30, 70]);
  });

  it("formats frames and timecodes for the transport", () => {
    expect([formatFrame(7), formatFrame(12345)]).toEqual(["0007", "12345"]);
    expect([formatTimecode(81.4), formatTimecode(0.04), formatTimecode(Number.NaN)]).toEqual(["01:21.40", "00:00.04", "00:00.00"]);
  });
});

describe("transport and export wording", () => {
  const stopped = { frame: 5, playing: false };

  it("maps keys to transport commands, clamped to the clip", () => {
    expect(transportCommand({ key: " ", shiftKey: false }, stopped, 29)).toEqual({ kind: "play" });
    expect(transportCommand({ key: " ", shiftKey: false }, { frame: 5, playing: true }, 29)).toEqual({ kind: "pause" });
    expect(transportCommand({ key: "ArrowLeft", shiftKey: true }, stopped, 29)).toEqual({ kind: "seek", frame: 0 });
    expect(transportCommand({ key: "ArrowRight", shiftKey: false }, stopped, 29)).toEqual({ kind: "seek", frame: 6 });
    expect(transportCommand({ key: "ArrowRight", shiftKey: true }, { frame: 25, playing: false }, 29)).toEqual({ kind: "seek", frame: 29 });
    expect(transportCommand({ key: "C", shiftKey: true }, stopped, 29)).toEqual({ kind: "cut" });
    expect(transportCommand({ key: "x", shiftKey: false }, stopped, 29)).toBeNull();
  });

  it("says how far an export has got", () => {
    const working = { kind: "working", done: 1, total: 3, progress: 0.2 } as const;
    expect(exportLabel({ kind: "idle" }, true)).toBe("Render");
    expect(exportLabel({ kind: "idle" }, false)).toBe("Export");
    expect(exportLabel({ ...working, stage: "locking" }, true)).toBe("Locking range 2/3");
    expect(exportLabel({ ...working, stage: "rendering", done: 42, total: 75 }, true)).toBe("Rendering 42/75");
  });
});
