import type { PassSpec } from "@/engine";
import { TRANSITION_FRAGMENT } from "../transitionFragment";
import type { Transition } from "../../types";

/** Blends the outgoing range's picture into the incoming one's (both given as renderer keys). */
export function transitionPass(transition: Transition, fromKey: string, toKey: string, progress: number): PassSpec {
  return {
    id: "transition",
    label: transition.name.toLowerCase(),
    fragment: TRANSITION_FRAGMENT,
    inputs: { u_from: fromKey, u_to: toKey },
    scale: "full",
    preview: "rgb",
    uniforms: () => ({ u_kind: transition.kind, u_progress: Math.min(1, Math.max(0, progress)) }),
  };
}
