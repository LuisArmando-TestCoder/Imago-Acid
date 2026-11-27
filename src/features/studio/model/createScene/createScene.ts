import { findEffect } from "@/effects";
import type { LoadedMedia } from "@/media";
import { balanceKey } from "../balanceKey";
import { lookOf } from "../lookOf";
import { motionOf } from "../motionOf";
import { rangeLook } from "../rangeLook";
import { segmentParams } from "../segmentParams";
import { timelineUsesTime } from "../timelineUsesTime";
import type { BalanceMemory, Conditions, Scene, Timeline } from "../types";

interface Setting {
  readonly timeline: Timeline;
  readonly media: LoadedMedia | null;
  /** The range being edited: the homeostat's conditions are its. */
  readonly index: number;
  readonly memory: BalanceMemory;
}

/**
 * Everything the preview draws from. The range being edited uses the homeostat's conditions of
 * the moment; the others (seen during transitions) use their settings and what the homeostat
 * last found for them.
 */
export function createScene({ timeline, media, index, memory }: Setting): Scene {
  const { segments } = timeline;
  const segment = segments[index] ?? segments[0];
  if (!segment) throw new Error("A timeline always has a range");
  const look = lookOf(findEffect(segment.effectId), motionOf(segment, media));
  return {
    look,
    lane: segment.id,
    animated: media?.kind === "motion" && timelineUsesTime(timeline),
    ranges: (conditions: Conditions) =>
      segments.map((each, i) => {
        if (i === index) return rangeLook(each, media, conditions);
        const effect = findEffect(each.effectId);
        const found = memory.recall(balanceKey(each.id, effect.id));
        const palettes = effect === look.effect ? conditions.palettes : {};
        return rangeLook(each, media, { params: { ...segmentParams(each, effect), ...found }, palettes });
      }),
  };
}
