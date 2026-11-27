import { blurPasses, type PassSpec } from "@/engine";
import { finishPasses } from "../../../finish";
import { degreesToVector, numberParam, shortSide } from "../../../shared";
import { GHOST_FRAGMENT } from "../../shaders";

/** Double exposure → defocus → the shared finish. */
export function lensPasses(): PassSpec[] {
  return [
    {
      id: "ghost",
      label: "double exposure",
      fragment: GHOST_FRAGMENT,
      inputs: { u_input: "lit" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({
        u_offset: degreesToVector(numberParam(params, "ghostAngle"), numberParam(params, "ghostShift")),
        u_strength: numberParam(params, "ghost"),
      }),
    },
    ...blurPasses({
      id: "defocus",
      label: "defocus",
      input: "ghost",
      scale: "full",
      preview: "rgb",
      radius: ({ params, full }) => numberParam(params, "defocus") * shortSide(full),
    }),
    ...finishPasses("defocus"),
  ];
}
