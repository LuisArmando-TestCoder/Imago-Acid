import type { Signature } from "@/balance";
import type { Palettes, ParamValues, PassReport, Renderer } from "@/engine";
import type { Effect } from "@/effects";
import type { LoadedMedia } from "@/media";
import type { Look } from "./motionTypes";

export type Phase = "idle" | "revealing" | "live";

export interface Reveal {
  readonly phase: Phase;
  readonly entries: readonly PassReport[];
  /** Index into `entries` currently on stage; -1 before the first pass lands. */
  readonly active: number;
  readonly totalMs: number;
}

export interface RevealRecord extends Reveal {
  readonly media: LoadedMedia | null;
  readonly look: Look | null;
  readonly lane: string;
}

export type ExportStatus =
  | { readonly kind: "idle" }
  | {
      readonly kind: "working";
      /** Locking: fixing each range's settings. Rendering: writing frames. */
      readonly stage: "locking" | "rendering";
      readonly done: number;
      readonly total: number;
      /** 0..1 over the whole job. */
      readonly progress: number;
    }
  | { readonly kind: "cancelled" }
  | { readonly kind: "done"; readonly fileName: string; readonly bytes: number }
  | { readonly kind: "error"; readonly message: string };

/** Throttled value for the HUD, read with useSyncExternalStore. */
export interface Meter {
  push(value: number): void;
  subscribe(listener: () => void): () => void;
  getSnapshot(): number;
}

export interface ThumbRegistry {
  register(id: string): (canvas: HTMLCanvasElement | null) => void;
  snapshot(renderer: Renderer, id: string): void;
}

export interface ExportResult {
  readonly blob: Blob;
  readonly extension: string;
}

/** The image whose colours the homeostat steers toward: its set point. */
export interface Reference {
  readonly name: string;
  /** For the thumbnail. */
  readonly url: string;
  readonly signature: Signature;
  /** Colour ramps read off it, for the "Reference" palette of each effect. */
  readonly palettes: Palettes;
  /** Chosen by the user, rather than the effect's own. */
  readonly custom: boolean;
}

export type BalancePhase = "off" | "no-reference" | "seeking" | "settled";

/** What the interface shows of the homeostat. */
export interface BalanceView {
  readonly phase: BalancePhase;
  /** 0..1 fit of the output's colours to the reference; null until measured. */
  readonly fit: number | null;
  /** The values it currently holds for the params it steers. */
  readonly values: ParamValues;
}

/** A published view, tagged with the homeostat it came from. */
export interface BalanceRecord {
  readonly owner: Homeostat | null;
  readonly view: BalanceView;
}

export interface BalanceStore {
  publish(owner: Homeostat, view: BalanceView): void;
  subscribe(listener: () => void): () => void;
  getSnapshot(): BalanceRecord;
}

/** What the homeostat found per range and effect, kept across re-creations so it resumes instead of restarting. */
export interface BalanceMemory {
  recall(key: string): ParamValues | undefined;
  remember(key: string, values: ParamValues): void;
}

/** The second, small renderer the homeostat tries configurations on, and the frame it tries them with. */
export interface TrialBench {
  renderer(): Renderer;
  frame(): HTMLCanvasElement;
  dispose(): void;
}

/** What one frame is rendered with. */
export interface Conditions {
  readonly params: ParamValues;
  readonly palettes: Palettes;
}

export interface Homeostat {
  /** One regulation step on the media's current frame; returns what to render that frame with. */
  balance(): Conditions;
  /** What it holds now, without stepping. */
  conditions(): Conditions;
  /** Still looking for a better fit: keep the frames coming. */
  seeking(): boolean;
  view(): BalanceView;
}

export interface BalanceSettings {
  readonly enabled: boolean;
  /** 0..1: how far from the user's own settings the homeostat may move a control. */
  readonly freedom: number;
  /** Ids of regulated params the user has taken over. */
  readonly manual: readonly string[];
}

/** A stretch of frames with its own effect and settings. */
export interface Segment {
  readonly id: string;
  /** First frame of the range; it lasts until the next range's start. */
  readonly start: number;
  /** The frame the user chose to look at while editing this range; rendering balances on it. */
  readonly anchor: number;
  readonly effectId: string;
  /** Each effect's settings in this range (kept when switching effect back and forth). */
  readonly params: Readonly<Record<string, ParamValues>>;
}

/** The clip cut into ranges. A still is a timeline of one frame and one range. */
export interface Timeline {
  readonly frameCount: number;
  /** Ordered by start; the first starts at 0. */
  readonly segments: readonly Segment[];
  /** How many range ids have been handed out: ids are never reused, so remembered balances never leak. */
  readonly issued: number;
}

export type SegmentPatch = Partial<Pick<Segment, "effectId" | "params" | "anchor">>;

/** The reference and balance settings an effect has, wherever in the timeline it is used. */
export type BalanceFor = (effect: Effect) => Promise<{ readonly reference: Reference | null; readonly settings: BalanceSettings }>;


/** What a key press asks of the transport. */
export type TransportCommand =
  | { readonly kind: "play" | "pause" | "cut" }
  | { readonly kind: "seek"; readonly frame: number };

export type * from "./motionTypes";
