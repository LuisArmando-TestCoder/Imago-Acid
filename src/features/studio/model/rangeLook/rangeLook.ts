import { findEffect } from "@/effects";
import type { LoadedMedia } from "@/media";
import { lookOf } from "../lookOf";
import { motionOf } from "../motionOf";
import { motionValues } from "../motionValues";
import { transitionOf } from "../transitionOf";
import type { Conditions, RangeLook, Segment } from "../types";

/** A range ready to draw: its look, its lane, the effect's settings in force plus its motion layer's, its transition. */
export function rangeLook(segment: Segment, media: LoadedMedia | null, conditions: Conditions): RangeLook {
  const motion = motionOf(segment, media);
  const look = lookOf(findEffect(segment.effectId), motion);
  const params = { ...conditions.params, ...motionValues(segment, motion) };
  return { start: segment.start, lane: segment.id, look, params, palettes: conditions.palettes, transition: transitionOf(segment) };
}
