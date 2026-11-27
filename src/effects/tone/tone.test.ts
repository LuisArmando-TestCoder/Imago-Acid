import { describe, expect, it } from "vitest";
import { toneLevels } from ".";

describe("adaptive tone levels", () => {
  it("leaves a full-range, balanced picture alone", () => {
    const levels = toneLevels({ stats: { toneBlack: 0, toneMid: 0.5, toneWhite: 1 }, params: { adapt: 1 } });
    expect(levels).toEqual({ black: 0, white: 1, gamma: 1 });
  });

  it("stretches a flat picture and lifts a dark one", () => {
    const flat = toneLevels({ stats: { toneBlack: 0.3, toneMid: 0.5, toneWhite: 0.7 }, params: { adapt: 1 } });
    expect([flat.black, flat.white]).toEqual([0.3, 0.7]);
    const dark = toneLevels({ stats: { toneBlack: 0, toneMid: 0.15, toneWhite: 1 }, params: { adapt: 1 } });
    expect(dark.gamma).toBeLessThan(1);
    expect(0.15 ** dark.gamma).toBeLessThan(0.5);
  });

  it("does nothing with adapt at zero, and survives a single-tone frame", () => {
    const off = toneLevels({ stats: { toneBlack: 0.3, toneMid: 0.4, toneWhite: 0.6 }, params: { adapt: 0 } });
    expect(off).toEqual({ black: 0, white: 1, gamma: 1 });
    const single = toneLevels({ stats: { toneBlack: 0.5, toneMid: 0.5, toneWhite: 0.5 }, params: { adapt: 1 } });
    expect(single.white - single.black).toBeGreaterThan(0.05);
    expect(Number.isFinite(single.gamma)).toBe(true);
  });
});
