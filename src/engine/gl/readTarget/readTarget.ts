import type { RenderTarget } from "../../types";

/** Reads a (small) target back to the CPU as interleaved RGBA floats, 0..1. One GPU round trip. */
export function readTarget(gl: WebGL2RenderingContext, target: RenderTarget, float: boolean): Float32Array {
  const { width, height } = target.size;
  const length = width * height * 4;
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  if (float) {
    const floats = new Float32Array(length);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.FLOAT, floats);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return floats;
  }
  const bytes = new Uint8Array(length);
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return Float32Array.from(bytes, (byte) => byte / 255);
}
