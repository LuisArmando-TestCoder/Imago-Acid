import type { Timeline } from "../types";

/** Which range a frame belongs to. */
export function segmentIndexAt({ segments }: Timeline, frame: number): number {
  const after = segments.findIndex((segment) => segment.start > frame);
  return Math.max(0, (after < 0 ? segments.length : after) - 1);
}
