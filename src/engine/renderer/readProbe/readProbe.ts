import { readTarget } from "../../gl";
import { fillProbe } from "../fillProbe";
import type { RendererState } from "../types";

/** A pass as PROBE_SIZE² interleaved RGBA floats: what the CPU gets to see of a frame. */
export function readProbe(state: RendererState, passId: string): Float32Array {
  return readTarget(state.gl, fillProbe(state, passId), state.floatTargets);
}
