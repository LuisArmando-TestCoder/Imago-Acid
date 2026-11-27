import { stops } from "../shared";
import type { ColorStop } from "../types";

export interface Glass {
  readonly label: string;
  readonly stops: readonly ColorStop[];
}

export const PRISM_GLASSES: Readonly<Record<string, Glass>> = {
  aqua: {
    label: "Aqua",
    stops: stops([0, "#000000"], [0.16, "#020a22"], [0.32, "#0a1fc8"], [0.5, "#16607e"], [0.68, "#3fa3b3"], [0.86, "#b5eef2"], [1, "#ffffff"]),
  },
  amethyst: {
    label: "Amethyst",
    stops: stops([0, "#000000"], [0.16, "#0e0420"], [0.32, "#4a12b8"], [0.5, "#7a3fa8"], [0.68, "#b98ad6"], [0.86, "#f0dcff"], [1, "#ffffff"]),
  },
  jade: {
    label: "Jade",
    stops: stops([0, "#000000"], [0.16, "#011a10"], [0.32, "#05704a"], [0.5, "#1f9a72"], [0.68, "#6fd0a6"], [0.86, "#d4fbe8"], [1, "#ffffff"]),
  },
  smoke: {
    label: "Smoke",
    stops: stops([0, "#000000"], [0.16, "#0b0b10"], [0.32, "#2a2c3a"], [0.5, "#5a5f73"], [0.68, "#9aa1b5"], [0.86, "#e4e8f2"], [1, "#ffffff"]),
  },
};

export const DEFAULT_GLASS: Glass = PRISM_GLASSES.aqua ?? { label: "", stops: [] };
