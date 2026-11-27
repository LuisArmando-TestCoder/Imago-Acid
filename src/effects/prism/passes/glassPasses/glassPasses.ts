import { blurPasses, type PassSpec } from "@/engine";
import { numberParam, shortSide, stopUniforms } from "../../../shared";
import { SUBJECT_MASK } from "../../../subject";
import { TONE } from "../../../tone";
import { prismGlass } from "../../prismGlass";
import { FILM_FRAGMENT, GLASS_FRAGMENT } from "../../shaders";

const MASK_SOFTEN = 0.006;
/** Bends are measured across this fraction of the image, so broad curves catch the film. */
const FILM_SAMPLE_WIDTH = 0.004;

/** Relief (smoothed adaptive tone) → thin film on its bends → glass body on black. */
export function glassPasses(): PassSpec[] {
  return [
    ...blurPasses({
      id: "softMask",
      label: "soft mask",
      input: SUBJECT_MASK,
      scale: "work",
      preview: "mask",
      hidden: true,
      radius: ({ work }) => MASK_SOFTEN * shortSide(work),
    }),
    ...blurPasses({
      id: "relief",
      label: "relief",
      input: TONE,
      scale: "full",
      preview: "mask",
      radius: ({ params, full }) => numberParam(params, "relief") * shortSide(full),
    }),
    {
      id: "film",
      label: "thin film",
      fragment: FILM_FRAGMENT,
      inputs: { u_relief: "relief" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params, full }) => ({
        u_width: Math.max(2, FILM_SAMPLE_WIDTH * shortSide(full)),
        u_bands: numberParam(params, "bands"),
        u_shift: numberParam(params, "shift"),
      }),
    },
    {
      id: "glass",
      label: "glass body",
      fragment: GLASS_FRAGMENT,
      inputs: { u_relief: "relief", u_film: "film", u_mask: "softMask" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => ({
        u_filmStrength: numberParam(context.params, "film"),
        u_specular: numberParam(context.params, "specular"),
        u_shine: numberParam(context.params, "shine"),
        ...stopUniforms("u_glass", prismGlass(context)),
      }),
    },
  ];
}
