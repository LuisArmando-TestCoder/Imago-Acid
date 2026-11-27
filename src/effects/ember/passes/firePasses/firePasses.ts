import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { numberParam, shortSide, stopUniforms } from "../../../shared";
import { emberRamp } from "../../emberRamp";
import { FIRE_FRAGMENT } from "../../shaders";

/** Highlight bloom, fire ramp with vignette, then the shared finish. */
export function firePasses(): PassSpec[] {
  return [
    downsamplePass("burnLow", "burn", "low", "mask"),
    ...blurPasses({
      id: "bloom",
      label: "burn-out bloom",
      input: "burnLow",
      scale: "low",
      preview: "mask",
      radius: ({ params, low }) => numberParam(params, "bloom") * shortSide(low),
    }),
    {
      id: "fire",
      label: "fire ramp",
      fragment: FIRE_FRAGMENT,
      inputs: { u_burn: "burn", u_bloom: "bloom" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => ({
        u_bloomStrength: numberParam(context.params, "bloomStrength"),
        u_vignette: numberParam(context.params, "vignette"),
        ...stopUniforms("u_ramp", emberRamp(context)),
      }),
    },
    ...finishPasses("fire"),
  ];
}
