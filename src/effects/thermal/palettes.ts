import { stops } from "../shared";
import type { ColorStop } from "../types";

export interface ThermalPalette {
  readonly label: string;
  readonly stops: readonly ColorStop[];
}

export const THERMAL_PALETTES: Readonly<Record<string, ThermalPalette>> = {
  iron: {
    label: "Iron",
    stops: stops([0, "#000004"], [0.18, "#1b0c41"], [0.35, "#4a0c6b"], [0.52, "#a52c60"], [0.68, "#ed6925"], [0.84, "#fbb61a"], [1, "#fcffa4"]),
  },
  night: {
    label: "Night vision",
    stops: stops([0, "#000000"], [0.3, "#06210d"], [0.6, "#1f8f3a"], [0.85, "#8dff7a"], [1, "#efffe8"]),
  },
  rainbow: {
    label: "Spectrum",
    stops: stops([0, "#05001a"], [0.2, "#2400ff"], [0.4, "#00d5ff"], [0.6, "#4dff3d"], [0.8, "#ffd000"], [1, "#ff1f1f"]),
  },
};

export const DEFAULT_THERMAL: ThermalPalette = THERMAL_PALETTES.iron ?? { label: "", stops: [] };
