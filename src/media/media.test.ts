import { describe, expect, it } from "vitest";
import { fileKindOf, fitSize, frameIndexAt, gifTiming, outputFileName, shrinkSteps } from ".";
import { frameMidpoint } from "./frameMidpoint";

describe("media helpers", () => {
  it("tells images, GIFs and videos apart, by type or by name", () => {
    expect(fileKindOf("image/heic", "a.heic")).toBe("image");
    expect(fileKindOf("image/gif", "a.gif")).toBe("gif");
    expect(fileKindOf("video/quicktime", "a.mov")).toBe("video");
    expect(fileKindOf("", "CLIP.MOV")).toBe("video");
    expect(fileKindOf("", "loop.gif")).toBe("gif");
    expect(fileKindOf("application/pdf", "a.pdf")).toBeNull();
  });

  it("fits within the max side, never upscales, keeps sides even", () => {
    expect(fitSize({ width: 4000, height: 3000 }, 2000)).toEqual({ width: 2000, height: 1500 });
    expect(fitSize({ width: 641, height: 359 }, 2000)).toEqual({ width: 642, height: 360 });
  });

  it("finds the frame on show at any time, despite container rounding", () => {
    const times = [0, 0.04, 0.08, 0.12];
    expect([-1, 0, 0.039, 0.04, 0.03999999, 0.1, 99].map((t) => frameIndexAt(times, t))).toEqual([0, 0, 0, 1, 1, 2, 3]);
    expect(frameIndexAt([0], 5)).toBe(0);
  });

  it("seeks to the middle of a frame", () => {
    expect(frameMidpoint([0, 0.04, 0.08], 0.12, 1)).toBeCloseTo(0.06);
    expect(frameMidpoint([0, 0.04, 0.08], 0.12, 2)).toBeCloseTo(0.1);
  });

  it("keeps every frame of a 25 fps clip in a GIF, with delays that add up", () => {
    const times = Array.from({ length: 75 }, (_, i) => i / 25);
    const timing = gifTiming(times, 3);
    expect(timing).toHaveLength(75);
    expect(timing.every(({ duration }) => duration >= 0.02 && Number.isInteger(Math.round(duration * 1000) / 10))).toBe(true);
    expect(timing.reduce((sum, { duration }) => sum + duration, 0)).toBeCloseTo(3);
  });

  it("drops frames a GIF cannot show (60 fps) instead of slowing it down", () => {
    const times = Array.from({ length: 60 }, (_, i) => i / 60);
    const timing = gifTiming(times, 1);
    expect(timing.length).toBeLessThanOrEqual(50);
    expect(timing.every(({ duration }) => duration >= 0.02)).toBe(true);
    expect(timing.reduce((sum, { duration }) => sum + duration, 0)).toBeCloseTo(1);
  });

  it("names outputs after the source and effect", () => {
    expect(outputFileName("Beach Day.JPG", "aura", "webp")).toBe("beach-day.aura.webp");
    expect(outputFileName("!!!.png", "dither", "png")).toBe("imago.dither.png");
    expect(outputFileName("clip.mov", "gel+cross", "mov")).toBe("clip.gel-cross.mov");
  });

  it("tries an output at full size first, then smaller, same aspect, even sides", () => {
    const steps = shrinkSteps({ width: 7680, height: 4320 }, 240);
    expect(steps[0]).toEqual({ width: 7680, height: 4320 });
    expect(steps.every(({ width, height }) => width % 2 === 0 && height % 2 === 0)).toBe(true);
    expect(steps.every(({ width, height }) => Math.abs(width / height - 16 / 9) < 0.02)).toBe(true);
    expect(steps.map(({ width }) => width)).toEqual([...steps.map(({ width }) => width)].sort((a, b) => b - a));
    expect(steps.some(({ width }) => width > 3200 && width <= 3840), "a step close under 4K").toBe(true);
    expect(steps.at(-1)?.width).toBeGreaterThanOrEqual(240);
  });
});
