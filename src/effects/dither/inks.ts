import { hexToRgb } from "../shared";
import type { Rgb } from "../types";

export interface Inks {
  readonly label: string;
  readonly ink: Rgb;
  readonly paper: Rgb;
}

export const DITHER_INKS: Readonly<Record<string, Inks>> = {
  acid: { label: "Acid", ink: hexToRgb("#0a0a0a"), paper: hexToRgb("#d4ff3a") },
  blueprint: { label: "Blueprint", ink: hexToRgb("#1236ff"), paper: hexToRgb("#e8f0ff") },
  rose: { label: "Rose", ink: hexToRgb("#1f1347"), paper: hexToRgb("#ff5fa0") },
  paper: { label: "Newsprint", ink: hexToRgb("#141414"), paper: hexToRgb("#f2ede4") },
};
