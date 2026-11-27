import { hexToRgb, stops } from "../shared";
import type { ColorStop, Rgb } from "../types";

export interface Stock {
  readonly label: string;
  readonly figure: readonly ColorStop[];
  readonly ground: readonly ColorStop[];
  readonly halation: Rgb;
}

export const CROSS_STOCKS: Readonly<Record<string, Stock>> = {
  cross: {
    label: "Cross",
    figure: stops([0, "#020c0c"], [0.2, "#0d3534"], [0.4, "#2a8a6c"], [0.58, "#4fd09a"], [0.76, "#8eeebb"], [0.9, "#bff8d6"], [1, "#e4fff0"]),
    ground: stops([0, "#2a0303"], [0.25, "#8a0b0b"], [0.5, "#e2290f"], [0.72, "#ff7a14"], [0.88, "#ffc23a"], [1, "#fff0a0"]),
    halation: hexToRgb("#ff3a14"),
  },
  lomo: {
    label: "Lomo",
    figure: stops([0, "#0c0602"], [0.2, "#3a2208"], [0.42, "#b0761c"], [0.62, "#f0c050"], [0.8, "#fff0a8"], [1, "#fffdf0"]),
    ground: stops([0, "#02061e"], [0.25, "#0a1f6a"], [0.5, "#1f5bd4"], [0.72, "#4fa8ff"], [0.88, "#a8e0ff"], [1, "#f0fbff"]),
    halation: hexToRgb("#ff9a2a"),
  },
  acid: {
    label: "Acid",
    figure: stops([0, "#050a00"], [0.2, "#1f3a00"], [0.42, "#6fb800"], [0.62, "#c4ff2a"], [0.8, "#f0ffa8"], [1, "#ffffff"]),
    ground: stops([0, "#1a0018"], [0.25, "#6a0068"], [0.5, "#d0109c"], [0.72, "#ff4fc0"], [0.88, "#ffa8e6"], [1, "#fff0fb"]),
    halation: hexToRgb("#ff2ab0"),
  },
  bleach: {
    label: "Bleach",
    figure: stops([0, "#050808"], [0.2, "#1e2a2c"], [0.42, "#5e7478"], [0.62, "#a9bfc0"], [0.8, "#e4f0ee"], [1, "#ffffff"]),
    ground: stops([0, "#0a1416"], [0.25, "#123a40"], [0.5, "#1f6e72"], [0.72, "#4fa8a0"], [0.88, "#a8e0d0"], [1, "#f0fff8"]),
    halation: hexToRgb("#ffd0a0"),
  },
};

export const DEFAULT_STOCK: Stock = CROSS_STOCKS.cross ?? { label: "", figure: [], ground: [], halation: [1, 0, 0] };
