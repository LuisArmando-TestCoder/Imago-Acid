import { GRAIN_FRAGMENT } from "../../shaders";
import type { PassSpec } from "../../types";

export function grainPass(input: string, amountParam: string): PassSpec {
  return {
    id: "grain",
    label: "film grain",
    fragment: GRAIN_FRAGMENT,
    inputs: { u_input: input },
    scale: "full",
    preview: "rgb",
    uniforms: ({ params, frame }) => ({
      u_amount: Number(params[amountParam] ?? 0),
      u_seed: frame % 997,
    }),
  };
}
