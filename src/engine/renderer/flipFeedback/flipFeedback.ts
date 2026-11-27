import { clearTarget, createTarget, deleteTarget, sameSize } from "../../gl";
import type { RenderTarget, Size } from "../../types";
import type { RendererState } from "../types";

/** Swaps a feedback pass's targets: last frame's output becomes `back`; returns the one to draw into. */
export function flipFeedback(state: RendererState, key: string, size: Size): RenderTarget {
  const { gl, floatTargets } = state;
  const pair = state.feedback.get(key);
  if (pair && sameSize(pair.front.size, size)) {
    state.feedback.set(key, { front: pair.back, back: pair.front });
    return pair.back;
  }
  if (pair) [pair.front, pair.back].forEach((target) => deleteTarget(gl, target));
  const [front, back] = [createTarget(gl, size, floatTargets), createTarget(gl, size, floatTargets)];
  [front, back].forEach((target) => clearTarget(gl, target.framebuffer));
  state.feedback.set(key, { front, back });
  return front;
}
