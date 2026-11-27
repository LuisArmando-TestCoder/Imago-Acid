import type { ParamValues } from "@/engine";
import { defaultParams } from "@/effects";
import { layerParam, transitionParams } from "@/motion";
import { RANGE_KEY } from "../constants";
import type { Segment } from "../types";

/** A range's motion layer and transition choices, defaults filled in. */
export function rangeChoices(segment: Segment): ParamValues {
  const params = [layerParam(), ...transitionParams()];
  return { ...defaultParams({ params }), ...segment.params[RANGE_KEY] };
}
