import type { Size } from "../../types";
import type { RendererState } from "../types";

/** Draws the fullscreen triangle into a framebuffer (null = the canvas). */
export function drawInto(state: RendererState, framebuffer: WebGLFramebuffer | null, size: Size): void {
  const { gl } = state;
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.viewport(0, 0, size.width, size.height);
  gl.bindVertexArray(state.vao);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
