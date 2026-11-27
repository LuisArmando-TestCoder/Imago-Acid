import type { LoadedMedia } from "@/media";
import { findMotion, LAYER_PARAM, type Motion } from "@/motion";
import { rangeChoices } from "../rangeChoices";
import type { Segment } from "../types";

/** The range's motion layer. Stills have no time, so no motion layer. */
export function motionOf(segment: Segment, media: LoadedMedia | null): Motion | null {
  if (media?.kind !== "motion") return null;
  return findMotion(String(rangeChoices(segment)[LAYER_PARAM]));
}
