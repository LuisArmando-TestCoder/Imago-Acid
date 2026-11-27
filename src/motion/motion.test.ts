import { describe, expect, it } from "vitest";
import { HISTORY, PREVIOUS, type PassContext, type PassSpec } from "@/engine";
import { EFFECTS } from "@/effects";
import { findMotion, findTransition, layerParam, MOTIONS, TRANSITIONS, transitionParams } from ".";

const INPUT = "look-final";
const size = { width: 64, height: 64 };

/** Whether a pass may read `input`: the look, an earlier pass, or memory this layer keeps. */
function allowed(input: string, pass: PassSpec, earlier: readonly PassSpec[]): boolean {
  if (input === INPUT) return true;
  if (input === PREVIOUS) return pass.feedback === true;
  if (input.startsWith(`${PREVIOUS}:`)) return earlier.some((other) => other.id === input.slice(PREVIOUS.length + 1) && other.feedback);
  if (input.startsWith(HISTORY)) return earlier.some((other) => other.id === input.slice(HISTORY.length) && (other.keep ?? 0) > 1);
  return earlier.some((other) => other.id === input);
}

/** A context whose params record every id read; time and step vary to reach every branch. */
function recordingContext(asked: Set<string>, time: number, step: number): PassContext {
  const params = new Proxy({}, { get: (_, id) => (asked.add(String(id)), id === "moKeyframe" ? 1 : 2) });
  return { params, stats: {}, palettes: {}, full: size, work: size, low: size, frame: 3, inertia: 0, lane: "", time, step };
}

describe("motion layers", () => {
  it("have their own ids, apart from every effect's", () => {
    const ids = MOTIONS.map((motion) => motion.id);
    expect(new Set(ids).size).toBe(ids.length);
    EFFECTS.forEach((effect) => expect(ids).not.toContain(effect.id));
    expect(findMotion("none")).toBeNull();
    expect(findMotion("ghost")?.name).toBe("Ghost");
  });

  it.each(MOTIONS)("$name: params start with mo, never clash with an effect's, defaults in range", (motion) => {
    const effectParams = new Set(EFFECTS.flatMap((effect) => effect.params.map((param) => param.id)));
    motion.params.forEach((param) => {
      expect(param.id.startsWith("mo"), param.id).toBe(true);
      expect(effectParams.has(param.id), param.id).toBe(false);
      if (param.kind === "range") expect(param.initial >= param.min && param.initial <= param.max, param.id).toBe(true);
      if (param.kind === "select") expect(param.options.map((option) => option.value)).toContain(param.initial);
    });
  });

  it.each(MOTIONS)("$name: inputs name the look, earlier passes, or memory this layer keeps", (motion) => {
    const passes = motion.passes(INPUT);
    const ids = passes.map((pass) => pass.id);
    expect(new Set(ids).size).toBe(ids.length);
    passes.forEach((pass, index) => {
      expect(pass.id.startsWith("mo-") && !pass.id.includes("/"), pass.id).toBe(true);
      const earlier = passes.slice(0, index);
      Object.values(pass.inputs).forEach((input) => expect(allowed(input, pass, earlier), `${pass.id} ← ${input}`).toBe(true));
    });
  });

  it.each(MOTIONS)("$name: uniforms read only its params, and every param is read", (motion) => {
    const known = new Set(motion.params.map((param) => param.id));
    const asked = new Set<string>();
    [
      [0, 0],
      [2.5, 1],
      [1.99, 2],
    ].forEach(([time = 0, step = 0]) => motion.passes(INPUT).forEach((pass) => pass.uniforms?.(recordingContext(asked, time, step))));
    expect([...asked].filter((id) => !known.has(id))).toEqual([]);
    expect([...known].filter((id) => !asked.has(id)), "controls nothing reads").toEqual([]);
  });

  it("offers a layer choice and transition controls", () => {
    expect(layerParam().options.map((option) => option.value)).toEqual(["none", ...MOTIONS.map((motion) => motion.id)]);
    expect(transitionParams().map((param) => param.id)).toEqual(["trKind", "trDuration"]);
    expect(new Set(TRANSITIONS.map((transition) => transition.kind)).size).toBe(TRANSITIONS.length);
    expect(findTransition("none")).toBeNull();
  });
});
