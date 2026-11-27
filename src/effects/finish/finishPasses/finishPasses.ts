import { grainPass, type PassSpec } from "@/engine";
import { numberParam } from "../../shared";
import { CONTEXT } from "../../tone";
import { GRADE_FRAGMENT } from "../shaders/gradeFragment";

/** Grade, then grain: the shared last two passes of every effect. Needs the tone stage's context. */
export function finishPasses(input: string): PassSpec[] {
  const grade: PassSpec = {
    id: "grade",
    label: "grade",
    fragment: GRADE_FRAGMENT,
    inputs: { u_input: input, u_context: CONTEXT },
    scale: "full",
    preview: "rgb",
    uniforms: ({ params }) => ({
      u_sourceColor: numberParam(params, "sourceColor"),
      u_gain: numberParam(params, "gain"),
      u_lift: numberParam(params, "lift"),
      u_warmth: numberParam(params, "warmth"),
      u_tint: numberParam(params, "magenta"),
      u_saturation: numberParam(params, "saturation"),
    }),
  };
  return [grade, grainPass(grade.id, "grain")];
}
