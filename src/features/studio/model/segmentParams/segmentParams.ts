import type { ParamValues } from "@/engine";
import { defaultParams, type Effect } from "@/effects";
import type { Segment } from "../types";

/** A range's settings for an effect: what the user set, else the effect's defaults. */
export function segmentParams(segment: Segment, effect: Effect): ParamValues {
  return segment.params[effect.id] ?? defaultParams(effect);
}
