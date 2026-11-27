import { blurPasses, type PassSpec } from "@/engine";
import { degreesToVector, numberParam, shortSide, stopUniforms } from "../../../shared";
import { SUBJECT_MASK } from "../../../subject";
import { TONE } from "../../../tone";
import { gelLights } from "../../gelLights";
import { LIT_FRAGMENT } from "../../shaders";

/** Soft subject mask → the figure in gel light against the backdrop wash. */
export function gelPasses(): PassSpec[] {
  return [
    ...blurPasses({
      id: "softMask",
      label: "soft subject",
      input: SUBJECT_MASK,
      scale: "work",
      preview: "mask",
      radius: ({ params, work }) => numberParam(params, "feather") * shortSide(work),
    }),
    {
      id: "lit",
      label: "gel light",
      fragment: LIT_FRAGMENT,
      inputs: { u_tone: TONE, u_mask: "softMask" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => {
        const lights = gelLights(context);
        return {
          u_direction: degreesToVector(numberParam(context.params, "light")),
          u_washTone: numberParam(context.params, "washTone"),
          ...stopUniforms("u_subject", lights.subject),
          ...stopUniforms("u_wash", lights.wash),
        };
      },
    },
  ];
}
