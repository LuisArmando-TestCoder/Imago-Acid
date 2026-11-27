import { stops } from "../shared";
import type { ColorStop } from "../types";

export interface Ramp {
  readonly label: string;
  readonly stops: readonly ColorStop[];
}

export const EMBER_RAMPS: Readonly<Record<string, Ramp>> = {
  ember: {
    label: "Ember",
    stops: stops([0, "#000000"], [0.16, "#1c0300"], [0.32, "#5e0b00"], [0.48, "#b42a02"], [0.62, "#e8640a"], [0.76, "#ffa733"], [0.9, "#ffdc8f"], [1, "#fff7e6"]),
  },
  gold: {
    label: "Gold leaf",
    stops: stops([0, "#000000"], [0.2, "#1e1300"], [0.42, "#7a5200"], [0.62, "#c99a1c"], [0.8, "#ffd66b"], [1, "#fffbea"]),
  },
  rose: {
    label: "Rose",
    stops: stops([0, "#000000"], [0.2, "#2b0016"], [0.42, "#8c0f45"], [0.62, "#e0347a"], [0.8, "#ff9cc4"], [1, "#fff0f6"]),
  },
  cyan: {
    label: "Cyanotype",
    stops: stops([0, "#000000"], [0.2, "#001326"], [0.42, "#003f7a"], [0.62, "#1a86c9"], [0.8, "#8fd3ff"], [1, "#f2fbff"]),
  },
};

export const DEFAULT_RAMP: Ramp = EMBER_RAMPS.ember ?? { label: "", stops: [] };
