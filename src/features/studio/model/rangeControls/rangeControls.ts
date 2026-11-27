import type { ParamSpec } from "@/effects";
import type { LoadedMedia } from "@/media";
import { layerParam, transitionParams } from "@/motion";
import { motionOf } from "../motionOf";
import type { Segment } from "../types";

/** The Motion and Transition controls of a range: only for clips, transitions only after a cut. */
export function rangeControls(segment: Segment, index: number, media: LoadedMedia | null): readonly ParamSpec[] {
  if (media?.kind !== "motion") return [];
  const layer = motionOf(segment, media);
  return [layerParam(), ...(layer?.params ?? []), ...(index > 0 ? transitionParams() : [])];
}
