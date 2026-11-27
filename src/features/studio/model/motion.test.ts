import { describe, expect, it } from "vitest";
import { aura, thermal } from "@/effects";
import type { LoadedMedia } from "@/media";
import { findMotion, NONE, type Motion } from "@/motion";
import {
  createLaneClock,
  createTimeline,
  editRangeParam,
  editSegment,
  lookOf,
  motionOf,
  outputSlots,
  planAt,
  rangeControls,
  rangeLook,
  splitTimeline,
  timelineUsesTime,
  transitionOf,
} from ".";
import type { RangeLook } from ".";

const ghost = findMotion("ghost") as Motion;
const clip = { kind: "motion" } as LoadedMedia;
const still = { kind: "image" } as LoadedMedia;
const conditions = { params: { gain: 1 }, palettes: {} };

describe("looks and motion layers", () => {
  it("lays a motion layer over an effect, the layer's last pass being the output", () => {
    const look = lookOf(aura, ghost);
    expect(look.passes.slice(0, aura.passes.length)).toEqual(aura.passes);
    expect(look.final).toBe("mo-ghost-mix");
    expect(look.passes.find((pass) => pass.id === "mo-ghost")?.inputs.u_input).toBe(aura.passes.at(-1)?.id);
    expect(lookOf(aura, ghost)).toBe(look);
    expect(lookOf(aura, null).final).toBe(aura.passes.at(-1)?.id);
  });

  it("keeps the layer choice, the layer's settings and the transition per range", () => {
    const [segment] = createTimeline(30, "aura").segments;
    if (!segment) throw new Error("no range");
    const layered = { ...segment, ...editRangeParam(segment, null, "moLayer", "ghost") };
    expect(motionOf(layered, clip)?.id).toBe("ghost");
    expect(motionOf(layered, still)).toBeNull();
    const tuned = { ...layered, ...editRangeParam(layered, ghost, "moPersist", 0.7) };
    expect(rangeLook(tuned, clip, conditions).params).toMatchObject({ gain: 1, moPersist: 0.7, moBlend: "lighten" });
    expect(transitionOf(tuned)).toBeNull();
    const fading = { ...tuned, ...editRangeParam(tuned, ghost, "trKind", "dissolve") };
    expect(transitionOf(fading)).toMatchObject({ transition: { id: "dissolve" }, duration: 0.6 });
  });

  it("shows Motion controls for clips only, Transition controls after a cut only", () => {
    const [segment] = createTimeline(30, "aura").segments;
    if (!segment) throw new Error("no range");
    const ids = (index: number, media: LoadedMedia): string[] => rangeControls(segment, index, media).map((param) => param.id);
    expect(ids(0, still)).toEqual([]);
    expect(ids(0, clip)).toEqual(["moLayer"]);
    expect(ids(1, clip)).toEqual(["moLayer", "trKind", "trDuration"]);
  });

  it("suggests 60 fps once a layer or a transition is in use", () => {
    const timeline = splitTimeline(createTimeline(30, "aura"), 10);
    expect(timelineUsesTime(timeline)).toBe(false);
    const firstFade = editSegment(timeline, 0, (segment) => editRangeParam(segment, null, "trKind", "dissolve"));
    expect(timelineUsesTime(firstFade)).toBe(false);
    expect(timelineUsesTime(editSegment(timeline, 1, (segment) => editRangeParam(segment, null, "trKind", "dissolve")))).toBe(true);
    expect(timelineUsesTime(editSegment(timeline, 0, (segment) => editRangeParam(segment, null, "moLayer", "trails")))).toBe(true);
    expect(NONE).toBe("none");
  });
});

describe("frame plans", () => {
  const times = Array.from({ length: 30 }, (_, i) => i / 10);
  const range = (start: number, lane: string, fade: number | null): RangeLook => ({
    start,
    lane,
    look: lookOf(start === 0 ? aura : thermal, null),
    params: {},
    palettes: {},
    transition: fade === null ? null : { transition: { id: "dissolve", name: "Dissolve", kind: 0 }, duration: fade },
  });
  const ranges = [range(0, "s1", null), range(10, "s2", 0.5)];

  it("draws the range's look alone outside its transition window", () => {
    expect(planAt(ranges, 5, 0.5, times)).toMatchObject({ main: { lane: "s1" }, outgoing: null });
    expect(planAt(ranges, 20, 2, times)).toMatchObject({ main: { lane: "s2" }, outgoing: null });
  });

  it("blends from the range before during the first seconds after the cut", () => {
    const plan = planAt(ranges, 12, 1.25, times);
    expect(plan.outgoing?.lane).toBe("s1");
    expect(plan.progress).toBeCloseTo(0.5);
    expect(planAt(ranges, 15, 1.5, times).outgoing).toBeNull();
  });
});

describe("output frames", () => {
  const times = Array.from({ length: 75 }, (_, i) => i / 25);

  it("keeps the source frames at the source rate", () => {
    const slots = outputSlots(times, 3, "source", "mp4");
    expect(slots).toHaveLength(75);
    expect(slots[10]).toMatchObject({ index: 10, timestamp: 0.4 });
  });

  it("writes one frame per tick at 60 fps, showing the source frame of each moment", () => {
    const slots = outputSlots(times, 3, 60, "mov");
    expect(slots).toHaveLength(180);
    expect(slots.slice(0, 6).map((slot) => slot.index)).toEqual([0, 0, 0, 1, 1, 2]);
    expect(slots.at(-1)?.index).toBe(74);
  });

  it("lets a GIF at 60 fps keep only what a GIF can show", () => {
    const slots = outputSlots(times, 3, 60, "gif");
    expect(slots.length).toBeLessThanOrEqual(150);
    expect(slots.every((slot) => slot.duration >= 0.02)).toBe(true);
    expect(slots.reduce((sum, slot) => sum + slot.duration, 0)).toBeCloseTo(3);
  });
});

describe("lane clock", () => {
  it("counts 1/60 s ticks per lane, and calls jumps", () => {
    const clock = createLaneClock();
    expect(clock.advance("s1", 1)).toBeNull();
    expect(clock.advance("s1", 1 + 2 / 60)).toBeCloseTo(2);
    expect(clock.advance("s1", 1 + 2 / 60)).toBe(0);
    expect(clock.advance("s2", 1.1)).toBeNull();
    expect(clock.advance("s1", 0.5)).toBeNull();
    expect(clock.advance("s1", 5)).toBeNull();
    clock.forget();
    expect(clock.advance("s1", 5.01)).toBeNull();
  });
});
