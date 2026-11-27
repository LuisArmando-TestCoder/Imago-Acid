import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { numberParam } from "../../shared";
import { DIFFERENCE_FRAGMENT, MASK_FRAGMENT, WEIGHT_INIT_FRAGMENT, WEIGHT_MASKED_FRAGMENT } from "../shaders";

const BACKGROUND_RADIUS = 0.06;

/**
 * Refinement `round` of the subject mask: blur the image ignoring known subject pixels, measure
 * how far each pixel is from that background, split with Otsu's threshold.
 */
export function refinementPasses(round: number): PassSpec[] {
  const previousMask = `mask${round - 1}`;
  const weights: PassSpec = {
    id: `weights${round}`,
    label: `weights · ${round}`,
    fragment: round === 1 ? WEIGHT_INIT_FRAGMENT : WEIGHT_MASKED_FRAGMENT,
    inputs: round === 1 ? { u_image: "work" } : { u_image: "work", u_mask: previousMask },
    scale: "work",
    preview: "rgb",
    hidden: true,
  };
  const shrunk = downsamplePass(`weightsLow${round}`, weights.id, "low", "rgb");
  const blurred = blurPasses({
    id: `blurred${round}`,
    label: `background blur · ${round}`,
    input: shrunk.id,
    scale: "low",
    preview: "rgb",
    hidden: true,
    radius: ({ low }) => BACKGROUND_RADIUS * Math.max(low.width, low.height),
  });
  const difference: PassSpec = {
    id: `difference${round}`,
    label: `background · ${round}`,
    fragment: DIFFERENCE_FRAGMENT,
    inputs: { u_image: "work", u_blurred: `blurred${round}` },
    scale: "work",
    preview: "rgb",
    measure: [{ key: `cut${round}`, kind: "otsu", channel: 3 }],
  };
  const mask: PassSpec = {
    id: `mask${round}`,
    label: `subject · ${round}`,
    fragment: MASK_FRAGMENT,
    inputs: { u_difference: difference.id },
    scale: "work",
    preview: "mask",
    uniforms: ({ stats, params }) => ({
      u_cut: (stats[`cut${round}`] ?? 0.1) / Math.max(0.1, numberParam(params, "sensitivity")),
    }),
    measure: [{ key: "centerX", kind: "massCenterX", channel: 0 }],
  };
  return [weights, shrunk, ...blurred, difference, mask];
}
