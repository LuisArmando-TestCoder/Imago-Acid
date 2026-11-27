import { stops } from "../shared";
import type { ColorStop } from "../types";

export interface Gel {
  readonly label: string;
  /** Subject tone → colour, shadows to highlights. */
  readonly subject: readonly ColorStop[];
  /** Backdrop wash along the light direction. */
  readonly wash: readonly ColorStop[];
}

export const GELS: Readonly<Record<string, Gel>> = {
  sunset: {
    label: "Sunset",
    subject: stops([0, "#00000a"], [0.12, "#07073f"], [0.26, "#1414ff"], [0.45, "#5a1cff"], [0.62, "#e81fd0"], [0.78, "#ff5a1f"], [1, "#ffb066"]),
    wash: stops([0, "#ff6a10"], [0.55, "#ff8a3a"], [0.8, "#ef7f9e"], [1, "#b57ad8"]),
  },
  club: {
    label: "Club",
    subject: stops([0, "#000805"], [0.18, "#00261c"], [0.38, "#00b39a"], [0.55, "#1ff0d0"], [0.7, "#b8ff4a"], [0.84, "#fff45a"], [1, "#ffffe0"]),
    wash: stops([0, "#d4146e"], [0.5, "#ff3f9a"], [0.8, "#c23ff0"], [1, "#6a2cff"]),
  },
  noir: {
    label: "Noir",
    subject: stops([0, "#000000"], [0.2, "#04161c"], [0.4, "#0b6c7a"], [0.58, "#2fc4c8"], [0.72, "#ff3b3b"], [0.86, "#ff7a5a"], [1, "#ffd2c2"]),
    wash: stops([0, "#2b0306"], [0.5, "#8a0f18"], [0.8, "#d4242e"], [1, "#ff6a4a"]),
  },
  ice: {
    label: "Iceland",
    subject: stops([0, "#02020c"], [0.2, "#14104a"], [0.4, "#3b38d8"], [0.58, "#7f7bff"], [0.72, "#c8b8ff"], [0.86, "#ffd8f0"], [1, "#ffffff"]),
    wash: stops([0, "#9fd8ff"], [0.5, "#c8e6ff"], [0.8, "#f0d8ff"], [1, "#ffd0e8"]),
  },
};

export const DEFAULT_GEL: Gel = GELS.sunset ?? { label: "", subject: [], wash: [] };
