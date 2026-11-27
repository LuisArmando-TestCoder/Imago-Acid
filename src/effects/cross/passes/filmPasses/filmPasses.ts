import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { numberParam, shortSide } from "../../../shared";
import { crossStock } from "../../crossStock";
import { EXPOSURES_FRAGMENT, HALATION_FRAGMENT } from "../../shaders";

const DEGREES = Math.PI / 180;

/** Several exposures → halation from the highlights → the shared finish. */
export function filmPasses(): PassSpec[] {
  return [
    {
      id: "exposures",
      label: "multiple exposure",
      fragment: EXPOSURES_FRAGMENT,
      inputs: { u_input: "cross" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => {
        const shake = numberParam(params, "shake");
        return {
          u_count: numberParam(params, "exposures"),
          u_lead: numberParam(params, "lead"),
          u_shift: [shake, shake * 0.4],
          u_twist: numberParam(params, "twist") * DEGREES,
        };
      },
    },
    downsamplePass("exposuresLow", "exposures", "low", "rgb"),
    ...blurPasses({
      id: "glow",
      label: "halation glow",
      input: "exposuresLow",
      scale: "low",
      preview: "rgb",
      radius: ({ params, low }) => numberParam(params, "halation") * shortSide(low),
    }),
    {
      id: "halation",
      label: "halation",
      fragment: HALATION_FRAGMENT,
      inputs: { u_input: "exposures", u_glow: "glow" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => ({
        u_tint: crossStock(context).halation,
        u_strength: numberParam(context.params, "halationStrength"),
      }),
    },
    ...finishPasses("halation"),
  ];
}
