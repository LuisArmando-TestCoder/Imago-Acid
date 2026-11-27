import { auto, range } from "../../shared";
import type { ParamSpec } from "../../types";

interface ToneDefaults {
  readonly contrast?: number;
  readonly local?: number;
  /** How strongly this effect lets the frame's own levels stretch its tone. */
  readonly adapt?: number;
}

const GROUP = "Tone";

/** Controls of the adaptive tone stage, with each effect's own starting contrast. */
export function toneParams({ contrast = 1.2, local = 0.3, adapt = 0.8 }: ToneDefaults = {}): ParamSpec[] {
  return [
    range(GROUP, "adapt", "Auto levels", [0, 1, 0.02, adapt]),
    auto(range(GROUP, "contrast", "Contrast", [0.5, 3, 0.05, contrast]), [0.8, 1.8]),
    auto(range(GROUP, "brightness", "Brightness", [-0.3, 0.3, 0.01, 0]), [-0.15, 0.15]),
    range(GROUP, "local", "Local contrast", [0, 1.5, 0.05, local]),
    range(GROUP, "reach", "Context reach", [0.02, 0.3, 0.01, 0.1]),
    range(GROUP, "invert", "Invert", [0, 1, 0.05, 0]),
  ];
}
