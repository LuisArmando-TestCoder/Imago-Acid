import { describe, expect, it } from "vitest";
import { colorSignature, fitScore, rampOf, referencePalettes, signatureDistance, toOklab } from ".";

/** `count` RGBA pixels from a function of the pixel index. */
function pixels(count: number, color: (i: number) => [number, number, number]): Float32Array {
  return Float32Array.from({ length: count * 4 }, (_, k) => (k % 4 === 3 ? 1 : (color(Math.floor(k / 4))[k % 4] ?? 0)));
}

describe("colour signature", () => {
  it("Oklab: white is L=1 and neutral, red leans to +a", () => {
    const [l, a, b] = toOklab(1, 1, 1);
    expect(l).toBeCloseTo(1, 3);
    expect(Math.abs(a) + Math.abs(b)).toBeLessThan(1e-3);
    expect(toOklab(1, 0, 0)[1]).toBeGreaterThan(0.2);
  });

  it("is the same for the same colours in a different arrangement", () => {
    const ramp = pixels(64, (i) => [i / 64, 0.2, 1 - i / 64]);
    const reversed = pixels(64, (i) => [(63 - i) / 64, 0.2, 1 - (63 - i) / 64]);
    expect(signatureDistance(colorSignature(ramp), colorSignature(reversed))).toBeCloseTo(0, 6);
  });

  it("does not care how much of each colour there is, only that it is there", () => {
    const mostlyNavy = pixels(1000, (i) => (i < 900 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6]));
    const mostlyPink = pixels(1000, (i) => (i < 100 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6]));
    expect(signatureDistance(colorSignature(mostlyNavy), colorSignature(mostlyPink))).toBeCloseTo(0, 6);
  });

  it("but a few stray pixels of a colour do not count as having it", () => {
    const navy = colorSignature(pixels(1000, () => [0.05, 0.03, 0.2]));
    const navyAndPink = colorSignature(pixels(1000, (i) => (i < 500 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6])));
    const navyWithSpeck = colorSignature(pixels(1000, (i) => (i < 999 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6])));
    const missing = signatureDistance(navy, navyAndPink);
    expect(signatureDistance(navyWithSpeck, navyAndPink)).toBeGreaterThan(missing * 0.5);
    expect(signatureDistance(navyWithSpeck, navyAndPink)).toBeLessThan(missing);
  });

  it("lets a reference accent justify an accent in the output, not a flood", () => {
    const navyWithAccent = colorSignature(pixels(1000, (i) => (i < 995 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6])));
    const accented = colorSignature(pixels(1000, (i) => (i < 980 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6])));
    const flooded = colorSignature(pixels(1000, (i) => (i < 300 ? [0.05, 0.03, 0.2] : [1, 0.5, 0.6])));
    expect(signatureDistance(accented, navyWithAccent)).toBeCloseTo(0, 6);
    expect(signatureDistance(flooded, navyWithAccent)).toBeGreaterThan(0.1);
  });

  it("puts a blue image far from an orange one, and scores the fit accordingly", () => {
    const blue = colorSignature(pixels(64, (i) => [0, 0.1, i / 64]));
    const orange = colorSignature(pixels(64, (i) => [i / 64, i / 128, 0]));
    const distance = signatureDistance(blue, orange);
    expect(distance).toBeGreaterThan(0.1);
    expect(fitScore(0)).toBe(1);
    expect(fitScore(distance)).toBeLessThan(0.3);
    expect(fitScore(Number.POSITIVE_INFINITY)).toBe(0);
  });

  it("tells which colour sits in the shadows: same hues, swapped tones → not the same", () => {
    const darkBlue = pixels(60, (i) => (i < 30 ? [0, 0, 0.4] : [1, 0.6, 0.2]));
    const darkOrange = pixels(60, (i) => (i < 30 ? [0.4, 0.2, 0] : [0.5, 0.7, 1]));
    expect(signatureDistance(colorSignature(darkBlue), colorSignature(darkOrange))).toBeGreaterThan(0.1);
  });

  it("does not let grey pass for a muted colour: draining the output costs", () => {
    const teal = colorSignature(pixels(100, (i) => [0.2, 0.45 + i / 500, 0.5 + i / 500]));
    const tealer = colorSignature(pixels(100, (i) => [0.15, 0.5 + i / 500, 0.55 + i / 500]));
    const grey = colorSignature(pixels(100, (i) => [0.4 + i / 500, 0.4 + i / 500, 0.4 + i / 500]));
    expect(signatureDistance(grey, teal)).toBeGreaterThan(signatureDistance(tealer, teal) * 2);
  });

  it("handles empty input without dividing by zero", () => {
    expect(signatureDistance(colorSignature(new Float32Array(0)), colorSignature(pixels(4, () => [1, 0, 0])))).toBeGreaterThanOrEqual(1);
  });
});

describe("reference ramps", () => {
  it("runs dark → light across 0..1 with strictly increasing stops", () => {
    const ramp = rampOf(pixels(256, (i) => [i / 255, (i / 255) ** 2, 0.1]));
    expect(ramp[0]?.at).toBe(0);
    expect(ramp.at(-1)?.at).toBeCloseTo(1);
    ramp.slice(1).forEach((stop, i) => expect(stop.at).toBeGreaterThan(ramp[i]?.at ?? 1));
    expect(ramp[0]?.color[0]).toBeLessThan(ramp.at(-1)?.color[0] ?? 0);
  });

  it("collapses a flat image to a single stop instead of dividing by zero", () => {
    expect(rampOf(pixels(64, () => [0.3, 0.3, 0.3]))).toHaveLength(1);
    expect(rampOf(new Float32Array(0))).toEqual([]);
  });

  it("reads regions separately: blue left, red right", () => {
    const side = 8;
    const image = pixels(side * side, (i) => (i % side < side / 2 ? [0, 0, 0.5 + i / 200] : [0.5 + i / 200, 0, 0]));
    const palettes = referencePalettes(image, side);
    const darkest = (name: string): readonly number[] => palettes[name]?.[0]?.color ?? [];
    expect(darkest("left")[2]).toBeGreaterThan(darkest("left")[0] ?? 1);
    expect(darkest("right")[0]).toBeGreaterThan(darkest("right")[2] ?? 1);
    ["accent", "dark", "light"].forEach((name) => expect(palettes[name]).toHaveLength(1));
  });
});
