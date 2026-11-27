import { blurPasses, type PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { degreesToVector, numberParam, shortSide } from "../../../shared";
import { PAPER_FRAGMENT, REGISTRATION_FRAGMENT } from "../../shaders";

/** The blue plate drifts this many degrees away from straight opposite the red one. */
const BLUE_SKEW = 40;

/** Ink spreads into the paper → plates misregister → paper texture → the shared finish. */
export function pressPasses(): PassSpec[] {
  return [
    ...blurPasses({
      id: "spread",
      label: "ink spread",
      input: "inks",
      scale: "full",
      preview: "rgb",
      radius: ({ params, full }) => numberParam(params, "spread") * shortSide(full),
    }),
    {
      id: "registration",
      label: "misregistration",
      fragment: REGISTRATION_FRAGMENT,
      inputs: { u_input: "spread" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => {
        const [shift, angle] = [numberParam(params, "shift"), numberParam(params, "shiftAngle")];
        return { u_red: degreesToVector(angle, shift), u_blue: degreesToVector(angle + 180 + BLUE_SKEW, shift) };
      },
    },
    {
      id: "paper",
      label: "paper",
      fragment: PAPER_FRAGMENT,
      inputs: { u_input: "registration" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params, full }) => ({
        u_paper: numberParam(params, "paper"),
        u_scale: Math.max(8, numberParam(params, "paperScale") * shortSide(full)),
      }),
    },
    ...finishPasses("paper"),
  ];
}
