import type { PassSpec } from "@/engine";
import { numberParam, smoothstep } from "../../shared";
import { GLOBAL_DIFFERENCE_FRAGMENT, UNION_FRAGMENT } from "../shaders";

/** Median distance of border pixels from the border's median colour: low → backdrop, high → scene. */
const UNIFORM_BORDER = 0.04;
const MIXED_BORDER = 0.09;
/** On a backdrop, "subject" = clearly above the backdrop's own noise. */
const NOISE_MULTIPLE = 3;
const MIN_CUT = 0.06;

/**
 * Distance from the border colour, cut just above the border's own noise, united with the local
 * mask `local` into "subject". The border cue only counts when the border is uniform (a backdrop,
 * a cut-out), never in a scene.
 */
export function globalPasses(local: string): PassSpec[] {
  const distance: PassSpec = {
    id: "borderDistance",
    label: "unlike the border",
    fragment: GLOBAL_DIFFERENCE_FRAGMENT,
    inputs: { u_image: "work" },
    scale: "work",
    preview: "mask",
    uniforms: ({ stats }) => ({ u_border: [stats.borderR ?? 0, stats.borderG ?? 0, stats.borderB ?? 0] }),
    measure: [{ key: "borderSpread", kind: "borderMedian", channel: 0 }],
  };
  const subject: PassSpec = {
    id: "subject",
    label: "subject",
    fragment: UNION_FRAGMENT,
    inputs: { u_local: local, u_global: distance.id },
    scale: "work",
    preview: "mask",
    uniforms: ({ stats, params }) => {
      const spread = stats.borderSpread ?? 1;
      return {
        u_cut: Math.max(MIN_CUT, NOISE_MULTIPLE * spread) / Math.max(0.1, numberParam(params, "sensitivity")),
        u_trust: numberParam(params, "backdrop") * (1 - smoothstep(UNIFORM_BORDER, MIXED_BORDER, spread)),
      };
    },
    measure: [{ key: "centerX", kind: "massCenterX", channel: 0 }],
  };
  return [distance, subject];
}
