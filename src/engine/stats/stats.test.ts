import { describe, expect, it } from "vitest";
import { borderMedian, channelOf, massCenterX, measure, otsuThreshold, percentile, steadyStats } from ".";

describe("stats", () => {
  it("otsu cuts between two clusters", () => {
    const cut = otsuThreshold(Float32Array.from([0.1, 0.1, 0.12, 0.9, 0.88, 0.9]));
    expect(cut).toBeGreaterThan(0.12);
    expect(cut).toBeLessThan(0.88);
  });

  it("percentile picks from the sorted values", () => {
    const values = Float32Array.from({ length: 100 }, (_, i) => i / 100);
    expect(percentile(values, 0.5)).toBeCloseTo(0.5);
    expect(percentile(new Float32Array(0), 0.5)).toBe(0);
  });

  it("mass centre finds weight on the right", () => {
    const row = new Float32Array(10);
    row[8] = 1;
    expect(massCenterX(row, 10)).toBeCloseTo(0.85);
    expect(massCenterX(new Float32Array(10), 10)).toBe(0.5);
  });

  it("border median reads only the outer ring and shrugs off a few edge-touching pixels", () => {
    const grid = Float32Array.from({ length: 16 }, (_, i) => ([5, 6, 9, 10].includes(i) ? 100 : 0));
    grid[0] = 50;
    expect(borderMedian(grid, 4)).toBe(0);
  });

  it("measure dispatches by kind and honours a percentile's fraction", () => {
    expect(measure({ kind: "massCenterX" }, Float32Array.of(0, 1), 2)).toBeCloseTo(0.75);
    const ramp = Float32Array.from({ length: 100 }, (_, i) => i / 100);
    expect(measure({ kind: "percentile", fraction: 0.1 }, ramp, 10)).toBeCloseTo(0.1);
    expect(measure({ kind: "percentile" }, ramp, 10)).toBeCloseTo(0.99);
  });

  it("channelOf de-interleaves RGBA", () => {
    expect(Array.from(channelOf(Float32Array.of(1, 2, 3, 4, 5, 6, 7, 8), 2))).toEqual([3, 7]);
  });

  it("steady stats glide toward new measurements, and start from them", () => {
    const memory = new Map<string, number>();
    expect(steadyStats(memory, { cut: 1 }, 0.8).cut).toBe(1);
    expect(steadyStats(memory, { cut: 0 }, 0.8).cut).toBeCloseTo(0.8);
    expect(steadyStats(memory, { cut: 0 }, 0).cut).toBe(0);
  });
});
