import { stops } from "../shared";
import type { ColorStop } from "../types";

export interface InkSet {
  readonly label: string;
  readonly inks: readonly ColorStop[];
}

export const INK_SETS: Readonly<Record<string, InkSet>> = {
  coral: {
    label: "Coral",
    inks: stops([0, "#16211e"], [0.3, "#2a3532"], [0.48, "#e0525a"], [0.66, "#ef9fb7"], [0.82, "#e9dcff"], [1, "#3fdcff"]),
  },
  sunprint: {
    label: "Sunprint",
    inks: stops([0, "#0b1638"], [0.3, "#1d2f7a"], [0.5, "#ff6a00"], [0.7, "#ffb02e"], [0.86, "#ffe86b"], [1, "#fffbf0"]),
  },
  mint: {
    label: "Mint",
    inks: stops([0, "#1c0f2e"], [0.3, "#3a1f55"], [0.5, "#ff4fa3"], [0.7, "#ffa2cf"], [0.86, "#9effd0"], [1, "#f4fff9"]),
  },
  fluoro: {
    label: "Fluoro pink",
    inks: stops([0, "#141414"], [0.32, "#2b2b2b"], [0.55, "#ff3b6b"], [0.78, "#ff9ab3"], [1, "#fff0f3"]),
  },
};

export const DEFAULT_INKS: InkSet = INK_SETS.coral ?? { label: "", inks: [] };
