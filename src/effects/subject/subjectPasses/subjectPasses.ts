import { blurPasses, downsamplePass, sourcePass, type PassSpec } from "@/engine";
import { globalPasses } from "../globalPasses";
import { refinementPasses } from "../refinementPasses";

export const SUBJECT_REFINEMENTS = 3;
/** Id of the final subject mask (work scale, red channel). */
export const SUBJECT_MASK = "subject";
/** Its difference pass: rgb = local background, a = distance from it. */
export const SUBJECT_DIFFERENCE = `difference${SUBJECT_REFINEMENTS}`;
/** Softens sensor noise and JPEG blocks so the subject detector sees shapes, not artefacts. */
const ANALYSIS_SOFTEN = 1.25;

/**
 * Source at full scale, a clean analysis frame, refinement rounds that find whatever differs from
 * its own surroundings, then the union with whatever is unlike the frame's border colour (so
 * large, smooth subjects fill in). Ends with SUBJECT_MASK.
 */
export function subjectPasses(): PassSpec[] {
  return [
    sourcePass("source", "source", "full"),
    downsamplePass("workRaw", "source", "work", "rgb"),
    ...blurPasses({
      id: "work",
      label: "analysis frame",
      input: "workRaw",
      scale: "work",
      preview: "rgb",
      radius: () => ANALYSIS_SOFTEN,
      measure: [
        { key: "borderR", kind: "borderMedian", channel: 0 },
        { key: "borderG", kind: "borderMedian", channel: 1 },
        { key: "borderB", kind: "borderMedian", channel: 2 },
      ],
    }),
    ...Array.from({ length: SUBJECT_REFINEMENTS }, (_, i) => refinementPasses(i + 1)).flat(),
    ...globalPasses(`mask${SUBJECT_REFINEMENTS}`),
  ];
}
