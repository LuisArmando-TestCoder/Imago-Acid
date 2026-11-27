import { describe, expect, it } from "vitest";
import { colorSignature, referencePalettes } from "@/balance";
import type { Renderer, RenderSettings } from "@/engine";
import { auto, paletteParam, range } from "@/effects/shared";
import type { Effect } from "@/effects";
import type { LoadedMedia } from "@/media";
import { createBalanceMemory, createBalanceStore, createHomeostat, dimensionsFor, homeostatFor, idleHomeostat } from ".";
import type { BalanceSettings, Reference, TrialBench } from ".";

const SIDE = 8;
const TINTS: Record<string, [number, number, number]> = { cold: [0.1, 0.3, 0.9], hot: [0.9, 0.4, 0.1] };

/** A flat image of one colour, as RGBA floats. */
function flat([r, g, b]: [number, number, number]): Float32Array {
  return Float32Array.from({ length: SIDE * SIDE * 4 }, (_, k) => [r, g, b, 1][k % 4] ?? 0);
}

/** A stand-in "effect": the output is the chosen tint, scaled by gain. Nothing else matters. */
const effect: Effect = {
  id: "fake",
  name: "Fake",
  tagline: "",
  params: [
    paletteParam("tint", "Tint", { cold: { label: "Cold" }, hot: { label: "Hot" } }, "cold"),
    auto(range("Finish", "gain", "Exposure", [0, 2, 0.01, 1]), [0.5, 1.5]),
    range("Finish", "grain", "Grain", [0, 1, 0.01, 0.2]),
  ],
  passes: [{ id: "out", label: "out", fragment: "", inputs: {}, scale: "full", preview: "rgb" }],
};

function fakeBench(): TrialBench & { renders: number } {
  let last: RenderSettings | null = null;
  const bench = {
    renders: 0,
    renderer: () =>
      ({
        render: (_passes: unknown, _frame: unknown, settings: RenderSettings) => {
          bench.renders += 1;
          last = settings;
          return { passes: [], stats: {}, totalMs: 0 };
        },
        read: () => {
          const [r, g, b] = TINTS[String(last?.params.tint)] ?? [0, 0, 0];
          const gain = Number(last?.params.gain ?? 1);
          return flat([Math.min(1, r * gain), Math.min(1, g * gain), Math.min(1, b * gain)]);
        },
      }) as unknown as Renderer,
    frame: () => ({ width: 0, height: 0, getContext: () => null }) as unknown as HTMLCanvasElement,
    dispose: () => undefined,
  };
  return bench;
}

const media = { kind: "image", name: "m.png", size: { width: 64, height: 64 }, source: {} } as unknown as LoadedMedia;
const user = { tint: "cold", gain: 1, grain: 0.2 };
const settings: BalanceSettings = { enabled: true, freedom: 1, manual: [] };

/** A reference that is the "hot" tint at gain 0.8: the homeostat should find exactly that. */
function hotReference(): Reference {
  const pixels = flat([0.72, 0.32, 0.08]);
  return { name: "hot", url: "", signature: colorSignature(pixels), palettes: referencePalettes(pixels, SIDE), custom: true };
}

function settle(homeostat: ReturnType<typeof createHomeostat>): void {
  for (let i = 0; i < 400 && homeostat.seeking(); i++) homeostat.balance();
}

describe("homeostat", () => {
  it("finds the palette and exposure that fit the reference, then holds still", () => {
    const bench = fakeBench();
    const store = createBalanceStore(0);
    const homeostat = createHomeostat({ bench, effect, media, reference: hotReference(), user, settings, memory: createBalanceMemory(), key: "s1/fake", store });
    expect(homeostat.view()).toMatchObject({ phase: "seeking", fit: null });
    settle(homeostat);
    const { params, palettes } = homeostat.conditions();
    expect(homeostat.seeking()).toBe(false);
    expect(params.tint).toBe("hot");
    expect(Number(params.gain)).toBeCloseTo(0.8, 1);
    expect(params.grain).toBe(0.2);
    expect(palettes.whole?.length).toBeGreaterThan(0);
    expect(store.getSnapshot()).toMatchObject({ owner: homeostat, view: { phase: "settled" } });
    expect(homeostat.view().fit).toBeGreaterThan(0.9);

    const before = bench.renders;
    homeostat.balance();
    expect(bench.renders - before).toBe(1);
  });

  it("leaves alone what the user holds, and everything when it has no freedom", () => {
    const base = { bench: fakeBench(), effect, media, reference: hotReference(), user, memory: createBalanceMemory(), key: "s1/fake", store: createBalanceStore(0) };
    const held = createHomeostat({ ...base, settings: { ...settings, manual: ["tint"] } });
    settle(held);
    expect(held.conditions().params.tint).toBe("cold");
    const frozen = createHomeostat({ ...base, settings: { ...settings, freedom: 0 } });
    expect(frozen.seeking()).toBe(false);
    expect(frozen.balance().params).toEqual(user);
  });

  it("resumes from what it found before, instead of starting over", () => {
    const memory = createBalanceMemory();
    const base = { effect, media, reference: hotReference(), user, settings, memory, key: "s1/fake", store: createBalanceStore(0) };
    settle(createHomeostat({ ...base, bench: fakeBench() }));
    const resumed = createHomeostat({ ...base, bench: fakeBench(), user: { ...user, grain: 0.5 } });
    expect(resumed.conditions().params).toMatchObject({ tint: "hot", grain: 0.5 });
    expect(Number(resumed.conditions().params.gain)).toBeCloseTo(0.8, 1);
  });

  it("steers within the viable band only, a `freedom` share of it around the user's value", () => {
    const [tint, gain] = dimensionsFor(effect.params, user, { manual: [], freedom: 0.25 });
    expect(tint).toEqual({ kind: "choice", id: "tint", options: ["cold", "hot", "reference"] });
    expect(gain).toMatchObject({ kind: "range", id: "gain", min: 0.75, max: 1.25 });
    const wide = dimensionsFor(effect.params, { ...user, gain: 1.9 }, { manual: [], freedom: 1 });
    expect(wide[1]).toMatchObject({ min: 0.5, max: 1.5 });
  });

  it("stands down without a reference, without media, or when switched off", () => {
    const store = createBalanceStore(0);
    const situation = { bench: fakeBench(), effect, user, settings, memory: createBalanceMemory(), key: "s1/fake", store };
    expect(homeostatFor({ ...situation, media, reference: null }).view().phase).toBe("no-reference");
    expect(homeostatFor({ ...situation, media: null, reference: hotReference() }).view().phase).toBe("off");
    const off = homeostatFor({ ...situation, media, reference: hotReference(), settings: { ...settings, enabled: false } });
    expect(off.view().phase).toBe("off");
    expect(off.balance().params).toBe(user);
    expect(off.balance().palettes.whole?.length).toBeGreaterThan(0);
    expect(idleHomeostat({ params: user, palettes: {} }, "off", store).seeking()).toBe(false);
  });
});
