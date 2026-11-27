import { auto, range } from "../../shared";
import type { ParamSpec } from "../../types";

interface FinishDefaults {
  readonly grain?: number;
  readonly sourceColor?: number;
}

const GROUP = "Finish";

/** Controls of the shared grade + grain, with each effect's own grain and colour bleed. */
export function finishParams({ grain = 0.05, sourceColor = 0.15 }: FinishDefaults = {}): ParamSpec[] {
  return [
    range(GROUP, "sourceColor", "Source colour", [0, 1, 0.02, sourceColor]),
    auto(range(GROUP, "gain", "Exposure", [0.6, 1.6, 0.01, 1]), [0.75, 1.35]),
    auto(range(GROUP, "lift", "Lift", [-0.1, 0.15, 0.005, 0]), [-0.05, 0.08]),
    auto(range(GROUP, "warmth", "Warmth", [-1, 1, 0.02, 0]), [-0.5, 0.5]),
    auto(range(GROUP, "magenta", "Green ↔ magenta", [-1, 1, 0.02, 0]), [-0.5, 0.5]),
    auto(range(GROUP, "saturation", "Saturation", [0, 2, 0.02, 1]), [0.6, 1.5]),
    range(GROUP, "grain", "Grain", [0, 0.3, 0.005, grain]),
  ];
}
