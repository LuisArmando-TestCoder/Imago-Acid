import { blurPasses, downsamplePass, type PassSpec } from "@/engine";
import { numberParam, shortSide } from "../../../shared";

/** The subject at three softness scales: body (shape), depth (core), glow (halo). */
export function glowPasses(mask: string): PassSpec[] {
  const maskLow = downsamplePass("maskLow", mask, "low", "mask");
  return [
    maskLow,
    ...blurPasses({
      id: "body",
      label: "body",
      input: mask,
      scale: "work",
      preview: "mask",
      radius: ({ params, work }) => numberParam(params, "body") * shortSide(work),
    }),
    ...blurPasses({
      id: "depth",
      label: "depth",
      input: maskLow.id,
      scale: "low",
      preview: "mask",
      radius: ({ params, low }) => numberParam(params, "core") * shortSide(low),
      measure: [{ key: "depthMax", kind: "percentile", channel: 0 }],
    }),
    ...blurPasses({
      id: "glow",
      label: "glow",
      input: maskLow.id,
      scale: "low",
      preview: "mask",
      radius: ({ params, low }) => numberParam(params, "glow") * shortSide(low),
      measure: [{ key: "glowMax", kind: "percentile", channel: 0 }],
    }),
  ];
}
