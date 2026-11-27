import { createLayers, deleteLayers, sameSize } from "../../gl";
import { COPY_FRAGMENT } from "../../shaders";
import type { RenderTarget } from "../../types";
import { drawInto } from "../drawInto";
import { getProgram } from "../getProgram";
import type { RendererState } from "../types";

/** Copies a pass's output into the next layer of its history ring (made or remade as needed). */
export function pushHistory(state: RendererState, key: string, source: RenderTarget, length: number): void {
  const { gl } = state;
  let history = state.histories.get(key);
  if (history && (history.length !== length || !sameSize(history.layers.size, source.size))) {
    deleteLayers(gl, history.layers);
    history = undefined;
  }
  history ??= { layers: createLayers(gl, source.size, length, state.floatTargets), length, head: length - 1, count: 0 };
  const head = (history.head + 1) % length;
  const program = getProgram(state, COPY_FRAGMENT);
  gl.useProgram(program.program);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, source.texture);
  const sampler = program.uniforms.get("u_input");
  if (sampler) gl.uniform1i(sampler.location, 0);
  drawInto(state, history.layers.framebuffers[head] ?? null, source.size);
  state.histories.set(key, { ...history, head, count: Math.min(length, history.count + 1) });
}
