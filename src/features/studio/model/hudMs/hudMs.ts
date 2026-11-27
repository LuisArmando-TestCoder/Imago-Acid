import type { Reveal } from "../types";

/** Live: the latest render time. Revealing: the time of the pass on stage. */
export function hudMs({ phase, entries, active, totalMs }: Reveal, liveMs: number): number {
  if (phase === "live") return liveMs || totalMs;
  return entries[active]?.ms ?? 0;
}
