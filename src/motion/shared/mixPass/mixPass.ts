import type { PassSpec } from "@/engine";
import { MIX_FRAGMENT } from "../../shaders";

/** The last pass of most layers: the layer's result over the look, by the layer's Mix. */
export function mixPass(id: string, now: string, layer: string, mixParam: string): PassSpec {
  return {
    id,
    label: "mix",
    fragment: MIX_FRAGMENT,
    inputs: { u_now: now, u_layer: layer },
    scale: "full",
    preview: "rgb",
    uniforms: ({ params }) => ({ u_mix: Number(params[mixParam] ?? 1) }),
  };
}
