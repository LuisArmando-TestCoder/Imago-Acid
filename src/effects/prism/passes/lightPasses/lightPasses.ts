import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { numberParam, shortSide } from "../../../shared";
import { SPLIT_FRAGMENT, STARDUST_FRAGMENT } from "../../shaders";

const BLOOM_RADIUS = 0.05;

/** Prism split → bloom → stardust and film dust → the shared finish. */
export function lightPasses(): PassSpec[] {
  return [
    {
      id: "split",
      label: "prism split",
      fragment: SPLIT_FRAGMENT,
      inputs: { u_input: "glass" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({ u_amount: numberParam(params, "split") }),
    },
    downsamplePass("splitLow", "split", "low", "rgb"),
    ...blurPasses({
      id: "bloom",
      label: "bloom",
      input: "splitLow",
      scale: "low",
      preview: "rgb",
      radius: ({ low }) => BLOOM_RADIUS * shortSide(low),
    }),
    {
      id: "stardust",
      label: "stardust",
      fragment: STARDUST_FRAGMENT,
      inputs: { u_input: "split", u_bloom: "bloom", u_relief: "relief", u_mask: "softMask" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params, frame }) => ({
        u_bloomStrength: numberParam(params, "glassBloom"),
        u_stars: numberParam(params, "stars"),
        u_dust: numberParam(params, "dust"),
        u_seed: 11 + (frame % 997) * 13,
      }),
    },
    ...finishPasses("stardust"),
  ];
}
