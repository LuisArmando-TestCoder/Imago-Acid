import { FAST_DELAY_MS } from "../constants";

/** A frame delay in milliseconds from GIF centiseconds, shown the way browsers show it. */
export function gifDelay(centiseconds: number): number {
  return centiseconds <= 1 ? FAST_DELAY_MS : centiseconds * 10;
}
