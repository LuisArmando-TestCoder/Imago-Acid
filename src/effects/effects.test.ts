import { describe, expect, it } from "vitest";
import { EFFECTS, findEffect } from ".";

describe("effect registry", () => {
  it.each(EFFECTS)("$name: ids unique, inputs rendered earlier, defaults within range", (effect) => {
    const ids = effect.passes.map((pass) => pass.id);
    expect(new Set(ids).size).toBe(ids.length);
    effect.passes.forEach((pass, index) => {
      const earlier = new Set(ids.slice(0, index));
      Object.values(pass.inputs).forEach((input) => {
        expect(input === "@upload" || earlier.has(input), `${pass.id} ← ${input}`).toBe(true);
      });
    });
    effect.params.forEach((param) => {
      if (param.kind === "range") expect(param.initial).toBeGreaterThanOrEqual(param.min);
      if (param.kind === "range") expect(param.initial).toBeLessThanOrEqual(param.max);
      if (param.kind === "select") expect(param.options.map((o) => o.value)).toContain(param.initial);
    });
  });

  it.each(EFFECTS)("$name: param ids unique, every param grouped, colour + tone + finish present", (effect) => {
    const ids = effect.params.map((param) => param.id);
    expect(new Set(ids).size).toBe(ids.length);
    effect.params.forEach((param) => expect(param.group.length, param.id).toBeGreaterThan(0));
    expect(new Set(effect.params.map((param) => param.group))).toEqual(
      expect.objectContaining(new Set(["Colour", "Tone", "Finish"])),
    );
    const palette = effect.params.find((param) => param.group === "Colour");
    expect(palette?.kind === "select" && palette.options.at(-1)?.value).toBe("reference");
    expect(effect.params.filter((param) => param.regulated).length).toBeGreaterThanOrEqual(6);
  });

  it.each(EFFECTS)("$name: each steered range starts inside its viable band, inside its full range", (effect) => {
    effect.params.forEach((param) => {
      if (param.kind !== "range" || !param.regulated) return;
      const [low, high] = param.viable ?? [Number.NaN, Number.NaN];
      expect([param.min <= low, low <= param.initial, param.initial <= high, high <= param.max], param.id).toEqual(
        [true, true, true, true],
      );
    });
  });

  it.each(EFFECTS)("$name: uniforms read only params that exist, and every param is read", (effect) => {
    const known = new Set(effect.params.map((param) => param.id));
    const asked = new Set<string>();
    const params = new Proxy({}, { get: (_, id) => (asked.add(String(id)), 1) });
    const size = { width: 64, height: 64 };
    const context = { params, stats: {}, palettes: {}, full: size, work: size, low: size, frame: 0, inertia: 0, lane: "", time: 0, step: 0 };
    effect.passes.forEach((pass) => pass.uniforms?.(context));
    expect([...asked].filter((id) => !known.has(id))).toEqual([]);
    expect([...known].filter((id) => !asked.has(id)), "controls nothing reads").toEqual([]);
  });

  it("falls back to the first effect for unknown ids", () => {
    expect(findEffect("nope").id).toBe(EFFECTS[0]?.id);
  });
});

describe("uploads", () => {
  it.each(EFFECTS)("$name: only source passes read the raw upload (they own the flip)", (effect) => {
    effect.passes
      .filter((pass) => Object.values(pass.inputs).includes("@upload"))
      .forEach((pass) => expect(pass.fragment).toContain("1.0 - v_uv.y"));
  });
});
