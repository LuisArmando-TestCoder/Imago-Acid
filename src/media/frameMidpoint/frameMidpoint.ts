/** The middle of a frame's time on screen: seeking there lands on it, whatever the rounding. */
export function frameMidpoint(times: readonly number[], duration: number, index: number): number {
  const start = times[index] ?? 0;
  const end = times[index + 1] ?? duration;
  return start + Math.max(0, end - start) / 2;
}
