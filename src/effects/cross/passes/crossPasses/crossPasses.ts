import { blurPasses, type PassSpec } from "@/engine";
import { numberParam, shortSide, stopUniforms } from "../../../shared";
import { SUBJECT_MASK } from "../../../subject";
import { TONE } from "../../../tone";
import { crossStock } from "../../crossStock";
import { CROSS_FRAGMENT } from "../../shaders";

const MASK_SOFTEN = 0.012;

/** Soft subject → figure and backdrop each through their own film curve. */
export function crossPasses(): PassSpec[] {
  return [
    ...blurPasses({
      id: "softMask",
      label: "soft subject",
      input: SUBJECT_MASK,
      scale: "work",
      preview: "mask",
      radius: ({ work }) => MASK_SOFTEN * shortSide(work),
    }),
    {
      id: "cross",
      label: "cross process",
      fragment: CROSS_FRAGMENT,
      inputs: { u_tone: TONE, u_mask: "softMask" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => {
        const stock = crossStock(context);
        return {
          u_swing: numberParam(context.params, "swing"),
          ...stopUniforms("u_figure", stock.figure),
          ...stopUniforms("u_ground", stock.ground),
        };
      },
    },
  ];
}
