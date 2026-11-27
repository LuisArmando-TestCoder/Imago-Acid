import { GIF_MIN_DELAY_CS } from "../constants";
import type { GifTiming } from "../types";

/**
 * Which frames of a clip a GIF keeps, and how long each shows. GIF delays are whole centiseconds
 * and browsers slow down anything under 2, so frames closer than that are dropped and every delay
 * is rounded so the total still matches the clip.
 */
export function gifTiming(times: readonly number[], duration: number): readonly GifTiming[] {
  const centiseconds = (seconds: number): number => Math.round(seconds * 100);
  const kept: number[] = [];
  let earliest = -Infinity;
  times.forEach((time, index) => {
    if (centiseconds(time) < earliest) return;
    kept.push(index);
    earliest = centiseconds(time) + GIF_MIN_DELAY_CS;
  });
  return kept.map((index, k) => {
    const start = centiseconds(times[index] ?? 0);
    const next = kept[k + 1];
    const end = next === undefined ? Math.max(centiseconds(duration), start + GIF_MIN_DELAY_CS) : centiseconds(times[next] ?? 0);
    return { index, timestamp: start / 100, duration: (end - start) / 100 };
  });
}
