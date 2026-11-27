import { TRANSITIONS } from "../transitions";
import type { Transition } from "../types";

/** The transition with this id; null for a plain cut. */
export function findTransition(id: string): Transition | null {
  return TRANSITIONS.find((transition) => transition.id === id) ?? null;
}
