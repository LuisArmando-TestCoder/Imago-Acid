import { describe, expect, it } from "vitest";
import type { PassContext } from "@/engine";
import {
  auto,
  defaultParams,
  degreesToVector,
  hexToRgb,
  numberParam,
  paletteParam,
  pick,
  range,
  REFERENCE,
  referenceRamp,
  stopUniforms,
  stops,
} from ".";
import { aura } from "../aura";

describe("effect helpers", () => {
  it("parses hex colours", () => {
    expect(hexToRgb("#ff8000")).toEqual([1, 128 / 255, 0]);
  });

  it("packs stops into fixed-size uniform arrays", () => {
    const uniforms = stopUniforms("u_cool", stops([0, "#000000"], [1, "#ffffff"]));
    expect(uniforms.u_coolCount).toBe(2);
    expect((uniforms.u_coolAt as Float32Array).length).toBe(8);
    expect(Array.from(uniforms.u_coolColor as Float32Array).slice(3, 6)).toEqual([1, 1, 1]);
  });

  it("reads params defensively", () => {
    expect(numberParam({ a: "2.5" }, "a")).toBe(2.5);
    expect(numberParam({}, "missing")).toBe(0);
    expect(pick({ x: 1 }, { p: "y" }, "p", 9)).toBe(9);
  });

  it("builds defaults from an effect's params", () => {
    expect(Object.keys(defaultParams(aura))).toEqual(aura.params.map((p) => p.id));
  });

  it("turns degrees into a uv direction, y up", () => {
    const [x, y] = degreesToVector(90, 2);
    expect(x).toBeCloseTo(0);
    expect(y).toBeCloseTo(2);
  });

  it("builds params tersely, and marks the regulated ones", () => {
    const contrast = auto(range("Tone", "contrast", "Contrast", [0.5, 3, 0.05, 1.2]), [0.8, 1.8]);
    expect(contrast).toMatchObject({ kind: "range", group: "Tone", min: 0.5, initial: 1.2, regulated: true });
    expect(contrast.viable).toEqual([0.8, 1.8]);
    const palette = paletteParam("palette", "Palette", { kiss: { label: "Kiss" } }, "kiss");
    expect(palette.options.map((option) => option.value)).toEqual(["kiss", REFERENCE]);
    expect(palette.regulated).toBe(true);
  });

  it("hands out a reference ramp only when asked for and available", () => {
    const whole = stops([0, "#000000"], [1, "#ffffff"]);
    const context = (palette: string, palettes: PassContext["palettes"]): Pick<PassContext, "params" | "palettes"> => ({
      params: { palette },
      palettes,
    });
    expect(referenceRamp(context(REFERENCE, { whole }), "palette", "whole")).toBe(whole);
    expect(referenceRamp(context("kiss", { whole }), "palette", "whole")).toBeNull();
    expect(referenceRamp(context(REFERENCE, {}), "palette", "whole")).toBeNull();
    expect(referenceRamp(context(REFERENCE, { whole: [] }), "palette", "whole")).toBeNull();
  });
});
