import type { ColorStop, ParamValue, PassSpec, Rgb } from "@/engine";

interface ParamBase {
  readonly id: string;
  readonly label: string;
  /** Section of the Tune panel it appears under. */
  readonly group: string;
  /** The homeostat may steer it toward the reference (until the user takes it over). */
  readonly regulated?: boolean;
}

export interface RangeParam extends ParamBase {
  readonly kind: "range";
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly initial: number;
  /**
   * For a regulated param: the band [low, high] the homeostat may steer it within, however much
   * freedom it is given. The user can still go anywhere between min and max.
   */
  readonly viable?: readonly [number, number];
}

export interface SelectParam extends ParamBase {
  readonly kind: "select";
  readonly options: readonly { readonly value: string; readonly label: string }[];
  readonly initial: string;
}

export type ParamSpec = RangeParam | SelectParam;

export interface Effect {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  /** Image the look was drawn from (path under public/): the homeostat's default set point. */
  readonly reference?: string;
  readonly params: readonly ParamSpec[];
  readonly passes: readonly PassSpec[];
}

export type { ColorStop, ParamValue, Rgb };
