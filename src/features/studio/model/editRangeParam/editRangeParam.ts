import type { ParamValue } from "@/engine";
import { LAYER_PARAM, TRANSITION_DURATION, TRANSITION_KIND, type Motion } from "@/motion";
import { RANGE_KEY } from "../constants";
import type { Segment, SegmentPatch } from "../types";

const CHOICES = new Set([LAYER_PARAM, TRANSITION_KIND, TRANSITION_DURATION]);

/** Sets one Motion or Transition control of a range: a choice, or a setting of its motion layer. */
export function editRangeParam(segment: Segment, motion: Motion | null, id: string, value: ParamValue): SegmentPatch {
  const key = CHOICES.has(id) ? RANGE_KEY : motion?.id;
  if (!key) return {};
  return { params: { ...segment.params, [key]: { ...segment.params[key], [id]: value } } };
}
