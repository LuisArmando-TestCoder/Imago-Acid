import type { ParamValues } from "@/engine";
import { defaultParams } from "@/effects";
import type { Motion } from "@/motion";
import type { Segment } from "../types";

/** A range's settings for its motion layer (none: nothing). */
export function motionValues(segment: Segment, motion: Motion | null): ParamValues {
  return motion ? { ...defaultParams(motion), ...segment.params[motion.id] } : {};
}
