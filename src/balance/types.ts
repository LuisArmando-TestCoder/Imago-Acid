import type { ParamValue, ParamValues } from "@/engine";

/** One colour an image uses (in Oklab) and the share of its pixels that have it. */
export interface Swatch {
  readonly l: number;
  readonly a: number;
  readonly b: number;
  readonly share: number;
}

/** The colours an image is made of: enough to compare two images by colour, not content. */
export type Signature = readonly Swatch[];

export interface RangeDimension {
  readonly kind: "range";
  readonly id: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
}

export interface ChoiceDimension {
  readonly kind: "choice";
  readonly id: string;
  readonly options: readonly string[];
}

/** One thing the regulator may move, and how far. */
export type Dimension = RangeDimension | ChoiceDimension;

export interface RegulatorState {
  readonly values: ParamValues;
  /** Error of `values` when last measured. */
  readonly error: number;
  /** Range: signed step as a fraction of the dimension's span. Choice: next option index to test. */
  readonly reach: Readonly<Record<string, number>>;
  /** Consecutive failed tries per range dimension (the second one halves its reach). */
  readonly misses: Readonly<Record<string, number>>;
  readonly cursor: number;
  /** Nothing has improved since the last look around (see regulate): it may settle. */
  readonly confirmed: boolean;
  /** Every dimension has run out of useful moves, twice over: equilibrium, until disturbed. */
  readonly settled: boolean;
}

/** How far a configuration's output is from the set point. Lower is better. */
export type Evaluate = (values: ParamValues) => number;

export type { ParamValue, ParamValues };
