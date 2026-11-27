import { ABSENCE_COST, CHROMA_WEIGHT, LIGHT_WEIGHT } from "../constants";
import type { Swatch } from "../types";

/**
 * How far one colour is from another image's swatch: Oklab distance with hue and saturation
 * weighted above lightness (a pink is further from an orange than from a paler pink). If that
 * swatch covers less than `needed` of its image, it is too faint to stand for the colour, and
 * counts as farther away the fainter it is.
 */
export function swatchGap(from: Swatch, to: Swatch, needed: number): number {
  const faint = needed > 0 ? Math.max(0, 1 - to.share / needed) : 0;
  const light = LIGHT_WEIGHT * (from.l - to.l);
  const colour = CHROMA_WEIGHT * Math.hypot(from.a - to.a, from.b - to.b);
  return Math.hypot(light, colour) + ABSENCE_COST * faint;
}
