import { hexToRgb, stops } from "../shared";
import type { ColorStop, Rgb } from "../types";

export interface Tint {
  readonly label: string;
  readonly ramp: readonly ColorStop[];
  readonly glow: Rgb;
}

export const SIGNAL_TINTS: Readonly<Record<string, Tint>> = {
  cobalt: {
    label: "Cobalt",
    ramp: stops([0, "#000000"], [0.22, "#01052e"], [0.48, "#0a2cff"], [0.72, "#3d7bff"], [0.9, "#bcd6ff"], [1, "#f4f9ff"]),
    glow: hexToRgb("#1f45ff"),
  },
  phosphor: {
    label: "Phosphor",
    ramp: stops([0, "#000000"], [0.22, "#001a06"], [0.48, "#0bd84f"], [0.72, "#5dff8e"], [0.9, "#d6ffe2"], [1, "#ffffff"]),
    glow: hexToRgb("#10c24a"),
  },
  infrared: {
    label: "Infrared",
    ramp: stops([0, "#000000"], [0.22, "#2a0000"], [0.48, "#e0111b"], [0.72, "#ff5a3d"], [0.9, "#ffd0c2"], [1, "#fff6f2"]),
    glow: hexToRgb("#ff1e2a"),
  },
  ultraviolet: {
    label: "Ultraviolet",
    ramp: stops([0, "#000000"], [0.22, "#12002e"], [0.48, "#7a1cff"], [0.72, "#c07bff"], [0.9, "#f0dcff"], [1, "#ffffff"]),
    glow: hexToRgb("#8a2bff"),
  },
};

export const DEFAULT_TINT: Tint = SIGNAL_TINTS.cobalt ?? { label: "", ramp: [], glow: [0, 0, 1] };
