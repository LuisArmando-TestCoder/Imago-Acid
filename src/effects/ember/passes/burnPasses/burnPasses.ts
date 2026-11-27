import { blurPasses, sourcePass, type PassSpec } from "@/engine";
import { numberParam } from "../../../shared";
import { TONE, tonePasses } from "../../../tone";
import { BURN_FRAGMENT, EDGE_FRAGMENT } from "../../shaders";

/** Cuts sensor noise before edge detection, so only real strands and contours light up. */
const EDGE_SOFTEN = 1.2;

/** Source → adaptive tone → edges → burn (red = intensity). */
export function burnPasses(): PassSpec[] {
  return [
    sourcePass("source", "source", "full"),
    ...tonePasses(),
    ...blurPasses({
      id: "soft",
      label: "soften",
      input: TONE,
      scale: "full",
      preview: "mask",
      hidden: true,
      radius: () => EDGE_SOFTEN,
    }),
    {
      id: "edges",
      label: "edge glow",
      fragment: EDGE_FRAGMENT,
      inputs: { u_input: "soft" },
      scale: "full",
      preview: "mask",
      uniforms: ({ params }) => ({ u_width: numberParam(params, "width") }),
    },
    {
      id: "burn",
      label: "sabattier burn",
      fragment: BURN_FRAGMENT,
      inputs: { u_tone: TONE, u_edges: "edges" },
      scale: "full",
      preview: "mask",
      uniforms: ({ params }) => ({
        u_lines: numberParam(params, "lines"),
        u_solarize: numberParam(params, "solarize"),
        u_pivot: numberParam(params, "pivot"),
      }),
    },
  ];
}
