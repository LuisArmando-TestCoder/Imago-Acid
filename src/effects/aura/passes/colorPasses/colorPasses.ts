import type { PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { numberParam, stopUniforms } from "../../../shared";
import { TONE } from "../../../tone";
import { auraPalette } from "../../auraPalette";
import { FIELD_FRAGMENT, GRADIENT_FRAGMENT } from "../../shaders";

export function colorPasses(): PassSpec[] {
  const field: PassSpec = {
    id: "field",
    label: "aura field",
    fragment: FIELD_FRAGMENT,
    inputs: { u_body: "body", u_depth: "depth", u_glow: "glow", u_tone: TONE },
    scale: "work",
    preview: "mask",
    uniforms: ({ stats, params }) => ({
      u_depthMax: stats.depthMax ?? 1,
      u_glowMax: stats.glowMax ?? 1,
      u_halo: numberParam(params, "halo"),
      u_detail: numberParam(params, "detail"),
    }),
  };
  const gradient: PassSpec = {
    id: "gradient",
    label: "gradient map",
    fragment: GRADIENT_FRAGMENT,
    inputs: { u_field: field.id },
    scale: "full",
    preview: "rgb",
    uniforms: (context) => {
      const palette = auraPalette(context);
      return {
        u_centerX: context.stats.centerX ?? 0.5,
        u_spread: numberParam(context.params, "spread"),
        ...stopUniforms("u_cool", palette.cool),
        ...stopUniforms("u_warm", palette.warm),
      };
    },
  };
  return [field, gradient, ...finishPasses(gradient.id)];
}
