/** Fills a framebuffer with transparent black: the "nothing yet" of feedback and history. */
export function clearTarget(gl: WebGL2RenderingContext, framebuffer: WebGLFramebuffer): void {
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
