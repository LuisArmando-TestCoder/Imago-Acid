import { EFFECTS } from "../registry";
import type { Effect } from "../types";

export function findEffect(id: string): Effect {
  const effect = EFFECTS.find((candidate) => candidate.id === id) ?? EFFECTS[0];
  if (!effect) throw new Error("No effects registered");
  return effect;
}
