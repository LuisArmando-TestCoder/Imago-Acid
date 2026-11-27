import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { numberParam, shortSide } from "../../shared";
import { CONTEXT, TONE } from "../constants";
import { LEVELS_FRAGMENT } from "../shaders/levelsFragment";
import { TONE_FRAGMENT } from "../shaders/toneFragment";
import { toneLevels } from "../toneLevels";

/**
 * Needs a "source" pass before it. Measures this frame's levels, builds each pixel's context
 * (its neighbourhood's colour and tone), and ends with TONE.
 */
export function tonePasses(): PassSpec[] {
  const levels: PassSpec = {
    id: "levels",
    label: "levels",
    fragment: LEVELS_FRAGMENT,
    inputs: { u_input: "toneLow" },
    scale: "low",
    preview: "alpha",
    hidden: true,
    measure: [
      { key: "toneBlack", kind: "percentile", channel: 3, fraction: 0.02 },
      { key: "toneMid", kind: "percentile", channel: 3, fraction: 0.5 },
      { key: "toneWhite", kind: "percentile", channel: 3, fraction: 0.98 },
    ],
  };
  const tone: PassSpec = {
    id: TONE,
    label: "adaptive tone",
    fragment: TONE_FRAGMENT,
    inputs: { u_source: "source", u_context: CONTEXT },
    scale: "full",
    preview: "mask",
    uniforms: (context) => {
      const { black, white, gamma } = toneLevels(context);
      return {
        u_black: black,
        u_white: white,
        u_gamma: gamma,
        u_local: numberParam(context.params, "local"),
        u_contrast: numberParam(context.params, "contrast"),
        u_brightness: numberParam(context.params, "brightness"),
        u_invert: numberParam(context.params, "invert"),
      };
    },
  };
  return [
    downsamplePass("toneLow", "source", "low", "rgb"),
    levels,
    ...blurPasses({
      id: CONTEXT,
      label: "pixel context",
      input: levels.id,
      scale: "low",
      preview: "rgb",
      radius: ({ params, low }) => numberParam(params, "reach") * shortSide(low),
    }),
    tone,
  ];
}
