import { useCallback, useMemo } from "react";
import type { ParamValue, ParamValues } from "@/engine";
import { EFFECTS, findEffect, type Effect, type ParamSpec } from "@/effects";
import type { PlayerState } from "@/media";
import { editRangeParam, motionOf, motionValues, rangeChoices, rangeControls, segmentParams } from "../../model";
import { useMediaFile, type MediaFile } from "../useMediaFile";
import { usePlayerState } from "../usePlayerState";
import { useTimeline, type TimelineHandle } from "../useTimeline";

export interface Studio extends MediaFile {
  readonly effects: readonly Effect[];
  /** The effect of the range under the playhead. */
  readonly effect: Effect;
  readonly selectEffect: (id: string) => void;
  readonly params: ParamValues;
  readonly setParam: (id: string, value: ParamValue) => void;
  /** The range's Motion and Transition controls, and their values. */
  readonly rangeParams: readonly ParamSpec[];
  readonly rangeValues: ParamValues;
  readonly setRangeParam: (id: string, value: ParamValue) => void;
  readonly playhead: PlayerState;
  readonly timeline: TimelineHandle;
}

/**
 * Which media, where the playhead is, and the clip's ranges. Effect, motion layer, transition and
 * settings always belong to the range under the playhead: stop on a frame, and what you change
 * applies to its range.
 */
export function useStudio(): Studio {
  const file = useMediaFile();
  const { media } = file;
  const playhead = usePlayerState(media);
  const timeline = useTimeline(media, playhead.frame);
  const { segment, index, edit } = timeline;
  const effect = findEffect(segment.effectId);
  const params = useMemo(() => segmentParams(segment, effect), [segment, effect]);
  const rangeParams = useMemo(() => rangeControls(segment, index, media), [segment, index, media]);
  const rangeValues = useMemo(() => ({ ...rangeChoices(segment), ...motionValues(segment, motionOf(segment, media)) }), [segment, media]);

  const selectEffect = useCallback((id: string) => edit(() => ({ effectId: id })), [edit]);
  const setParam = useCallback(
    (id: string, value: ParamValue) =>
      edit((each) => ({ params: { ...each.params, [effect.id]: { ...segmentParams(each, effect), [id]: value } } })),
    [edit, effect],
  );
  const setRangeParam = useCallback(
    (id: string, value: ParamValue) => edit((each) => editRangeParam(each, motionOf(each, media), id, value)),
    [edit, media],
  );

  return { ...file, effects: EFFECTS, effect, selectEffect, params, setParam, rangeParams, rangeValues, setRangeParam, playhead, timeline };
}
