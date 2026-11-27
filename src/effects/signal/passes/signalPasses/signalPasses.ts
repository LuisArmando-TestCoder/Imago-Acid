import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { numberParam, shortSide } from "../../../shared";
import { SUBJECT_DIFFERENCE, SUBJECT_MASK, SUBJECT_REFINEMENTS } from "../../../subject";
import { TONE } from "../../../tone";
import { LIT_FRAGMENT, SCAN_FRAGMENT, TEAR_FRAGMENT } from "../../shaders";

const MASK_SOFTEN = 0.004;

/** Lit subject on black → torn, streaked rows → scanlines. Ends with "scan" (red = intensity). */
export function signalPasses(): PassSpec[] {
  return [
    ...blurPasses({
      id: "softMask",
      label: "soft mask",
      input: SUBJECT_MASK,
      scale: "work",
      preview: "mask",
      radius: ({ work }) => MASK_SOFTEN * shortSide(work),
    }),
    {
      id: "lit",
      label: "lit subject",
      fragment: LIT_FRAGMENT,
      inputs: { u_tone: TONE, u_mask: "softMask", u_difference: SUBJECT_DIFFERENCE },
      scale: "full",
      preview: "mask",
      uniforms: ({ params, stats }) => ({
        u_exposure: numberParam(params, "exposure"),
        u_standout: numberParam(params, "standout"),
        u_cut: stats[`cut${SUBJECT_REFINEMENTS}`] ?? 0.1,
      }),
    },
    {
      id: "tear",
      label: "line tear",
      fragment: TEAR_FRAGMENT,
      inputs: { u_input: "lit" },
      scale: "full",
      preview: "mask",
      uniforms: ({ params, frame }) => ({
        u_smear: numberParam(params, "smear"),
        u_tear: numberParam(params, "tear"),
        u_band: numberParam(params, "band"),
        u_seed: numberParam(params, "seed") + (frame % 997),
      }),
    },
    {
      id: "scan",
      label: "scanlines",
      fragment: SCAN_FRAGMENT,
      inputs: { u_input: "tear" },
      scale: "full",
      preview: "mask",
      uniforms: ({ params }) => ({
        u_line: numberParam(params, "line"),
        u_depth: numberParam(params, "scanDepth"),
      }),
    },
    downsamplePass("scanLow", "scan", "low", "mask"),
  ];
}
