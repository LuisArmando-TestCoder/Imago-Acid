import { TIME_EPSILON } from "../constants";

/** The frame on show at `time` (seconds): the last one that started at or before it. */
export function frameIndexAt(times: readonly number[], time: number): number {
  let low = 0;
  let high = times.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if ((times[middle] ?? 0) <= time + TIME_EPSILON) low = middle;
    else high = middle - 1;
  }
  return Math.max(0, low);
}
