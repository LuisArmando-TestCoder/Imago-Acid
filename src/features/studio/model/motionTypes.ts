import type { Palettes, ParamValues, PassSpec, RenderReport, Size } from "@/engine";
import type { Effect } from "@/effects";
import type { Motion, Transition } from "@/motion";
import type { Conditions } from "./types";

/** An effect with an optional motion layer over it: one pass graph. */
export interface Look {
  readonly effect: Effect;
  readonly motion: Motion | null;
  readonly passes: readonly PassSpec[];
  /** The pass whose output is the picture. */
  readonly final: string;
}

export interface RangeTransition {
  readonly transition: Transition;
  /** Seconds after the cut. */
  readonly duration: number;
}

/** A range ready to draw (and, once locked, how every one of its frames is rendered). */
export interface RangeLook {
  /** First source frame of the range. */
  readonly start: number;
  /** The range's own lane in the renderer: its feedback and statistics. */
  readonly lane: string;
  readonly look: Look;
  /** Effect settings (with what the homeostat found) and the motion layer's settings. */
  readonly params: ParamValues;
  readonly palettes: Palettes;
  /** How it arrives from the range before; null for a plain cut. */
  readonly transition: RangeTransition | null;
}

/** What to draw for one frame. */
export interface FramePlan {
  readonly main: RangeLook;
  /** During a transition: the range being left. */
  readonly outgoing: RangeLook | null;
  /** 0..1 through the transition (1 outside one). */
  readonly progress: number;
}

/** Per-lane time: ticks since each lane's last frame, null when it must start over. */
export interface LaneClock {
  advance(lane: string, time: number): number | null;
  forget(): void;
}

/** What renderSettings needs beyond the media. */
export interface RunSettings {
  readonly params: ParamValues;
  readonly palettes: Palettes;
  /** Frames since the range's first: statistics steady after the first. */
  readonly frame: number;
  readonly lane: string;
  readonly time: number;
  readonly step: number;
  /** Output size when it is not the preview's (a rendered file at the clip's own resolution). */
  readonly full?: Size | undefined;
}

/** Output frame rate: the clip's own, or a fixed rate (60: one frame per feedback tick). */
export type FrameRate = "source" | 30 | 60;

/** What a drawn frame left on stage. */
export interface DrawResult {
  readonly report: RenderReport;
  /** The renderer key presented. */
  readonly shown: string;
}

/** What the preview draws from: the edited range's look and lane, and every range given conditions. */
export interface Scene {
  readonly look: Look;
  readonly lane: string;
  /** Some range has a motion layer or a transition: time itself changes the picture. */
  readonly animated: boolean;
  /** Every range ready to draw, the edited one with these conditions. */
  ranges(conditions: Conditions): readonly RangeLook[];
}
