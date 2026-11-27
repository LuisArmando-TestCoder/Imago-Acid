import type { MediaFrame } from "../../types";

/** Uploads an image or the current video frame as-is (top row first); UPLOAD_FRAGMENT flips it. */
export function uploadFrame(gl: WebGL2RenderingContext, texture: WebGLTexture, frame: MediaFrame): void {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame);
}
