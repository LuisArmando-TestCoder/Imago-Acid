import { blurPasses, type PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { numberParam, shortSide, stopUniforms } from "../../../shared";
import { PHOSPHOR_FRAGMENT } from "../../shaders";
import { signalTint } from "../../signalTint";

/** Bloom of the scanned signal, the phosphor colour ramp, then the shared finish. */
export function phosphorPasses(): PassSpec[] {
  return [
    ...blurPasses({
      id: "bloom",
      label: "phosphor bloom",
      input: "scanLow",
      scale: "low",
      preview: "mask",
      radius: ({ params, low }) => numberParam(params, "glow") * shortSide(low),
    }),
    {
      id: "phosphor",
      label: "phosphor",
      fragment: PHOSPHOR_FRAGMENT,
      inputs: { u_scan: "scan", u_bloom: "bloom" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => {
        const tint = signalTint(context);
        return {
          u_strength: numberParam(context.params, "bloom"),
          u_vignette: numberParam(context.params, "vignette"),
          u_glow: tint.glow,
          ...stopUniforms("u_ramp", tint.ramp),
        };
      },
    },
    ...finishPasses("phosphor"),
  ];
}
