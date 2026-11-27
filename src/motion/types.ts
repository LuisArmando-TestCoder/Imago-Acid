import type { PassSpec } from "@/engine";
import type { ParamSpec } from "@/effects";

/**
 * A motion layer: a time effect laid over any look. Its passes read the look's output (`input`)
 * and, through feedback and frame history, what happened in earlier frames. Time is counted in
 * ticks of 1/60 s (u_step), so a layer behaves the same at 24, 30 or 60 frames per second.
 */
export interface Motion {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  /** Ids start with "mo" so they never clash with an effect's params in one render. */
  readonly params: readonly ParamSpec[];
  /** Pass ids start with "mo-"; the last pass is the layer's output. */
  passes(input: string): readonly PassSpec[];
}

/** How one range gives way to the next at a cut. */
export interface Transition {
  readonly id: string;
  readonly name: string;
  /** Which branch of the transition shader draws it. */
  readonly kind: number;
}
