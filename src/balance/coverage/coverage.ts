import { SHARE_POWER } from "../constants";
import { swatchGap } from "../swatchGap";
import type { Signature, Swatch } from "../types";

/**
 * How far, on average, a colour of `from` is from the nearest colour that `to` really contains.
 * 0 = every colour of `from` occurs in `to`. `needed` says how much of a colour `to` must have
 * for it to count (see swatchGap). Beyond that, how MUCH of it `to` has does not matter, so the
 * measure barely cares about composition: a small glowing subject covers a reference full of
 * glow. `from`'s colours are weighted by their share raised to SHARE_POWER: its main colours
 * matter most, its accents still count.
 */
export function coverage(from: Signature, to: Signature, needed: (colour: Swatch) => number): number {
  if (from.length === 0 || to.length === 0) return 1;
  const weight = (share: number): number => share ** SHARE_POWER;
  const total = from.reduce((sum, swatch) => sum + weight(swatch.share), 0);
  const weighted = from.reduce((sum, swatch) => {
    const gaps = to.map((other) => swatchGap(swatch, other, needed(swatch)));
    return sum + weight(swatch.share) * Math.min(...gaps);
  }, 0);
  return weighted / total;
}
