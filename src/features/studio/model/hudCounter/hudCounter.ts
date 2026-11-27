import { padIndex } from "../padIndex";
import type { Reveal } from "../types";

export function hudCounter({ phase, entries, active }: Reveal, effectName: string): string {
  if (phase === "live") return `${effectName} · live`;
  return `Pass ${padIndex(Math.max(active, 0))} / ${padIndex(entries.length - 1)}`;
}
