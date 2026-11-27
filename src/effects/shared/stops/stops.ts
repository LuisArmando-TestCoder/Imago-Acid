import type { ColorStop } from "../../types";
import { hexToRgb } from "../hexToRgb";

/** stops([0, "#000"], [1, "#fff"]) — terse colour stop lists for palettes. */
export function stops(...entries: readonly (readonly [number, string])[]): ColorStop[] {
  return entries.map(([at, hex]) => ({ at, color: hexToRgb(hex) }));
}
