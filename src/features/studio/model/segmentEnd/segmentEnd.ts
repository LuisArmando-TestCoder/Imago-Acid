import type { Timeline } from "../types";

/** The frame after a range's last one. */
export function segmentEnd({ segments, frameCount }: Timeline, index: number): number {
  return segments[index + 1]?.start ?? frameCount;
}
