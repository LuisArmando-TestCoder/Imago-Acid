import type { Palettes } from "@/engine";
import type { LoadedMedia } from "@/media";
import { createHomeostat, type HomeostatConfig } from "../createHomeostat";
import { idleHomeostat } from "../idleHomeostat";
import type { Homeostat, Reference } from "../types";

export interface Situation extends Omit<HomeostatConfig, "media" | "reference"> {
  readonly media: LoadedMedia | null;
  readonly reference: Reference | null;
}

const NO_PALETTES: Palettes = {};

/**
 * The homeostat a situation calls for: a working one when there is media, a reference to aim at
 * and it is switched on; otherwise one that leaves the user's settings alone (the reference's
 * colours stay available to the "Reference" palettes either way).
 */
export function homeostatFor(situation: Situation): Homeostat {
  const { media, reference, user, settings, store } = situation;
  const conditions = { params: user, palettes: reference?.palettes ?? NO_PALETTES };
  if (!reference) return idleHomeostat(conditions, "no-reference", store);
  if (!media || !settings.enabled) return idleHomeostat(conditions, "off", store);
  return createHomeostat({ ...situation, media, reference });
}
