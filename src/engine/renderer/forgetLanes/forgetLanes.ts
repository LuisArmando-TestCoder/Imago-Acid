import { deleteLayers, deleteTarget } from "../../gl";
import { laneOf } from "../../lanes";
import type { RendererState } from "../types";

/**
 * Frees what lanes matching `drop` hold on the GPU. `everything` also frees their ordinary targets
 * and statistics; otherwise only their feedback and history go (they restart from nothing).
 */
export function forgetLanes(state: RendererState, drop: (lane: string) => boolean, everything: boolean): void {
  const { gl } = state;
  const sweep = <Value>(map: Map<string, Value>, free: (value: Value) => void): void => {
    for (const [key, value] of map) {
      if (!drop(laneOf(key))) continue;
      free(value);
      map.delete(key);
    }
  };
  sweep(state.feedback, (pair) => [pair.front, pair.back].forEach((target) => deleteTarget(gl, target)));
  sweep(state.histories, (history) => deleteLayers(gl, history.layers));
  if (!everything) return;
  sweep(state.targets, (target) => deleteTarget(gl, target));
  for (const lane of state.memories.keys()) if (drop(lane)) state.memories.delete(lane);
}
