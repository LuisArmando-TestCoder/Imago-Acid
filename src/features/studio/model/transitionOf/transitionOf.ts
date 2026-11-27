import { findTransition, TRANSITION_DURATION, TRANSITION_KIND } from "@/motion";
import { rangeChoices } from "../rangeChoices";
import type { RangeTransition, Segment } from "../types";

/** How a range arrives from the one before it; null for a plain cut. */
export function transitionOf(segment: Segment): RangeTransition | null {
  const choices = rangeChoices(segment);
  const transition = findTransition(String(choices[TRANSITION_KIND]));
  return transition ? { transition, duration: Number(choices[TRANSITION_DURATION]) } : null;
}
