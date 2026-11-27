import { describe, expect, it } from "vitest";
import type { Dimension, Evaluate, RegulatorState } from "../types";
import { regulate, startRegulator } from ".";

const dimensions: Dimension[] = [
  { kind: "range", id: "gain", min: 0, max: 2, step: 0.01 },
  { kind: "range", id: "warmth", min: -1, max: 1, step: 0.01 },
  { kind: "choice", id: "palette", options: ["a", "b", "c"] },
];
const PENALTY: Record<string, number> = { a: 0.5, b: 0, c: 0.2 };

/** A bowl with its bottom at gain 1.4, warmth −0.3, palette b; `shift` moves the bottom. */
const bowl =
  (shift = 0): Evaluate =>
  (values) =>
    0.1 +
    (Number(values.gain) - 1.4 - shift) ** 2 +
    (Number(values.warmth) + 0.3) ** 2 +
    (PENALTY[String(values.palette)] ?? 1);

function run(state: RegulatorState, evaluate: Evaluate, steps: number): RegulatorState {
  let next = state;
  for (let i = 0; i < steps && !next.settled; i++) next = regulate(next, dimensions, evaluate, 3);
  return next;
}

describe("regulator", () => {
  it("finds the configuration with the lowest error and settles", () => {
    const settled = run(startRegulator(dimensions, { gain: 0.5, warmth: 0.6, palette: "a" }), bowl(), 200);
    expect(settled.settled).toBe(true);
    expect(Number(settled.values.gain)).toBeCloseTo(1.4, 1);
    expect(Number(settled.values.warmth)).toBeCloseTo(-0.3, 1);
    expect(settled.values.palette).toBe("b");
    expect(settled.error).toBeLessThan(0.11);
  });

  it("starts inside the bounds, on the step grid, with a known option", () => {
    const state = startRegulator(dimensions, { gain: 9.123, warmth: -5, palette: "zzz" });
    expect(state.values).toEqual({ gain: 2, warmth: -1, palette: "a" });
  });

  it("holds still while settled, and wakes up when the balance is disturbed", () => {
    const settled = run(startRegulator(dimensions, { gain: 1, warmth: 0, palette: "a" }), bowl(), 200);
    let calls = 0;
    const counting: Evaluate = (values) => (calls++, bowl()(values));
    expect(regulate(settled, dimensions, counting, 5).values).toEqual(settled.values);
    expect(calls).toBe(1);

    const disturbed = regulate(settled, dimensions, bowl(0.4), 1);
    expect(disturbed.settled).toBe(false);
    expect(Number(run(disturbed, bowl(0.4), 200).values.gain)).toBeCloseTo(1.8, 1);
  });

  it("never leaves the bounds it was given", () => {
    const tight: Dimension[] = [{ kind: "range", id: "gain", min: 0.9, max: 1.1, step: 0.01 }];
    let state = startRegulator(tight, { gain: 1 });
    const wantsMore: Evaluate = (values) => (Number(values.gain) - 1.4) ** 2;
    for (let i = 0; i < 100 && !state.settled; i++) state = regulate(state, tight, wantsMore, 2);
    expect(state.values.gain).toBe(1.1);
  });

  it("revisits its choices once the ranges are tuned: what lost at first may win in the end", () => {
    // Option "late" is worse than "early" at the starting gain, better once gain has been tuned.
    const coupled: Dimension[] = [
      { kind: "choice", id: "palette", options: ["early", "late"] },
      { kind: "range", id: "gain", min: 0, max: 2, step: 0.01 },
    ];
    const evaluate: Evaluate = (values) => {
      const gain = Number(values.gain);
      return values.palette === "late" ? 0.2 + (gain - 1.5) ** 2 : 0.3 + (gain - 1.5) ** 2 * 0.1;
    };
    let state = startRegulator(coupled, { palette: "early", gain: 0.5 });
    for (let i = 0; i < 300 && !state.settled; i++) state = regulate(state, coupled, evaluate, 2);
    expect(state.settled).toBe(true);
    expect(state.values.palette).toBe("late");
    expect(Number(state.values.gain)).toBeCloseTo(1.5, 1);
  });

  it("does nothing without dimensions", () => {
    const idle = startRegulator([], {});
    expect(idle.settled).toBe(true);
    expect(regulate(idle, [], () => 1, 3)).toBe(idle);
  });
});
