import type { RenderSettings } from "@/engine";
import { fitSize, type LoadedMedia } from "@/media";
import { TRIAL_LOW_SIDE, TRIAL_SIDE } from "../constants";
import type { Conditions } from "../types";

/**
 * Small, deterministic settings for trying a configuration: same graph, a fraction of the pixels,
 * always frame 0 so grain and glitch seeds don't make two trials of one frame differ.
 */
export function trialSettings(media: LoadedMedia, { params, palettes }: Conditions): RenderSettings {
  const full = fitSize(media.size, TRIAL_SIDE);
  return { full, work: full, low: fitSize(media.size, TRIAL_LOW_SIDE), params, palettes, frame: 0, inertia: 0, lane: "", time: 0, step: 0 };
}
