import type { Timeline } from "../types";

/** An id no range of this timeline has ever had. */
export function nextSegmentId({ issued }: Timeline): string {
  return `s${issued + 1}`;
}
