import { LAYER_PARAM, NONE, TRANSITION_KIND } from "@/motion";
import { rangeChoices } from "../rangeChoices";
import type { Timeline } from "../types";

/** Whether any range has a motion layer or a transition: then 60 fps output is the better default. */
export function timelineUsesTime({ segments }: Timeline): boolean {
  return segments.some((segment, index) => {
    const choices = rangeChoices(segment);
    return choices[LAYER_PARAM] !== NONE || (index > 0 && choices[TRANSITION_KIND] !== NONE);
  });
}
