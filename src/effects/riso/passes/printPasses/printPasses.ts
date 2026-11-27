import { blurPasses, sourcePass, type PassSpec } from "@/engine";
import { numberParam, shortSide, stopUniforms } from "../../../shared";
import { TONE, tonePasses } from "../../../tone";
import { risoInks } from "../../risoInks";
import { INK_FRAGMENT, POSTERIZE_FRAGMENT } from "../../shaders";

/** Source → adaptive tone → smoothed → banded → printed in inks. */
export function printPasses(): PassSpec[] {
  return [
    sourcePass("source", "source", "full"),
    ...tonePasses(),
    ...blurPasses({
      id: "smooth",
      label: "smooth",
      input: TONE,
      scale: "full",
      preview: "mask",
      radius: ({ params, full }) => numberParam(params, "smooth") * shortSide(full),
    }),
    {
      id: "bands",
      label: "posterize",
      fragment: POSTERIZE_FRAGMENT,
      inputs: { u_input: "smooth" },
      scale: "full",
      preview: "mask",
      uniforms: ({ params }) => ({
        u_levels: numberParam(params, "levels"),
        u_softness: numberParam(params, "softness"),
      }),
    },
    {
      id: "inks",
      label: "inks",
      fragment: INK_FRAGMENT,
      inputs: { u_input: "bands" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => stopUniforms("u_ink", risoInks(context)),
    },
  ];
}
