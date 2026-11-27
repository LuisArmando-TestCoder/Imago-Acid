import { MOTIONS } from "../registry";
import type { Motion } from "../types";

/** The motion layer with this id; null for "none" or anything unknown. */
export function findMotion(id: string): Motion | null {
  return MOTIONS.find((motion) => motion.id === id) ?? null;
}
