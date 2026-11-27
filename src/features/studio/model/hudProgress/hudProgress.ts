import type { Reveal } from "../types";

export function hudProgress({ entries, active }: Reveal): number {
  return entries.length ? (active + 1) / entries.length : 0;
}
