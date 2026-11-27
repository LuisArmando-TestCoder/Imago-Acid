import { forgetLanes } from "../forgetLanes";
import type { RendererState } from "../types";

export function disposeState(state: RendererState): void {
  const { gl } = state;
  forgetLanes(state, () => true, true);
  state.programs.forEach(({ program }) => gl.deleteProgram(program));
  gl.deleteTexture(state.upload);
  gl.deleteVertexArray(state.vao);
  state.programs.clear();
}
