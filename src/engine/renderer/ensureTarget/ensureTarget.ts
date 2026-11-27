import { createTarget, deleteTarget, sameSize } from "../../gl";
import type { RenderTarget, Size } from "../../types";
import type { RendererState } from "../types";

/** The target named `id` at `size`, reallocated only when the size changes. */
export function ensureTarget(state: RendererState, id: string, size: Size): RenderTarget {
  const existing = state.targets.get(id);
  if (existing && sameSize(existing.size, size)) return existing;
  if (existing) deleteTarget(state.gl, existing);
  const target = createTarget(state.gl, size, state.floatTargets);
  state.targets.set(id, target);
  return target;
}
