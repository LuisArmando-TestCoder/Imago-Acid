import type { ColorStop, Uniforms } from "@/engine";

export const MAX_STOPS = 8;

/** `${prefix}At`, `${prefix}Color`, `${prefix}Count` for the sampleStops() GLSL helper. */
export function stopUniforms(prefix: string, list: readonly ColorStop[]): Uniforms {
  const used = list.slice(0, MAX_STOPS);
  const at = new Float32Array(MAX_STOPS);
  const color = new Float32Array(MAX_STOPS * 3);
  used.forEach((stop, i) => {
    at[i] = stop.at;
    color.set(stop.color, i * 3);
  });
  return { [`${prefix}At`]: at, [`${prefix}Color`]: color, [`${prefix}Count`]: used.length };
}
