import { describe, expect, it } from "vitest";
import { HISTORY, PREVIOUS, UPLOAD } from "../constants";
import { historyLayer, laneKey, laneOf, resolveInput } from ".";

describe("lanes", () => {
  it("keys passes by lane, the default lane being plain ids", () => {
    expect([laneKey("", "glow"), laneKey("s2", "glow")]).toEqual(["glow", "s2/glow"]);
    expect([laneOf("glow"), laneOf("s2/glow"), laneOf("s2/glow@previous")]).toEqual(["", "s2", "s2"]);
  });

  it("resolves inputs within the lane, including last frame's outputs and histories", () => {
    expect(resolveInput("s2", "s2/echo", UPLOAD)).toBe(UPLOAD);
    expect(resolveInput("s2", "s2/echo", "tone")).toBe("s2/tone");
    expect(resolveInput("s2", "s2/echo", PREVIOUS)).toBe(`s2/echo${PREVIOUS}`);
    expect(resolveInput("s2", "s2/motion", `${PREVIOUS}:delay`)).toBe(`s2/delay${PREVIOUS}`);
    expect(resolveInput("", "split", `${HISTORY}past`)).toBe(`${HISTORY}past`);
    expect(resolveInput("s3", "s3/split", `${HISTORY}past`)).toBe(`${HISTORY}s3/past`);
  });

  it("walks a history ring backwards from its newest layer", () => {
    expect([0, 1, 2, 3].map((age) => historyLayer(1, 4, 4, age))).toEqual([1, 0, 3, 2]);
    expect(historyLayer(2, 3, 8, 10)).toBe(0);
    expect(historyLayer(0, 0, 8, 3)).toBe(0);
  });
});
