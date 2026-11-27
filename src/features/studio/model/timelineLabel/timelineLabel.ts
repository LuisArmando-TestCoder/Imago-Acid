import type { Timeline } from "../types";

/** The effects a timeline uses, in order of first use, for a file name: "aura", "gel+cross". */
export function timelineLabel({ segments }: Timeline): string {
  return [...new Set(segments.map((segment) => segment.effectId))].join("+");
}
