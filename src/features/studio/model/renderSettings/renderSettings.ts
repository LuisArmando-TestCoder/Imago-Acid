import type { RenderSettings } from "@/engine";
import { fitSize, LOW_SIDE, WORK_SIDE, type LoadedMedia } from "@/media";
import { VIDEO_INERTIA } from "../constants";
import type { RunSettings } from "../types";

/**
 * Settings for one look in one lane, at the preview's size unless the run asks for another (a
 * file). Frames of a range after its first inherit steadied statistics; `step` is how many 1/60 s
 * ticks passed since this lane's last frame.
 */
export function renderSettings(media: LoadedMedia, run: RunSettings): RenderSettings {
  const { params, palettes, frame, lane, time, step } = run;
  const full = run.full ?? media.size;
  return {
    full,
    work: fitSize(full, WORK_SIDE),
    low: fitSize(full, LOW_SIDE),
    params,
    palettes,
    frame,
    inertia: media.kind === "motion" && frame > 0 ? VIDEO_INERTIA : 0,
    lane,
    time,
    step,
  };
}
