import type { Transition } from "../types";

/** The ways a range can arrive at its cut (besides a plain cut). */
export const TRANSITIONS: readonly Transition[] = [
  { id: "dissolve", name: "Dissolve", kind: 0 },
  { id: "dipBlack", name: "Dip to black", kind: 1 },
  { id: "dipWhite", name: "Dip to white", kind: 2 },
  { id: "luma", name: "Luma fade", kind: 3 },
  { id: "wipe", name: "Wipe", kind: 4 },
  { id: "zoom", name: "Zoom blur", kind: 5 },
  { id: "swirl", name: "Swirl", kind: 6 },
  { id: "glitch", name: "Glitch", kind: 7 },
  { id: "pixelate", name: "Pixelate", kind: 8 },
];
