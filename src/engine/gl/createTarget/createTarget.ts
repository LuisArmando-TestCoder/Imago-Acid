import type { RenderTarget, Size } from "../../types";
import { createTexture } from "../createTexture";

export function createTarget(gl: WebGL2RenderingContext, size: Size, float: boolean): RenderTarget {
  const texture = createTexture(gl);
  const [internal, type] = float ? [gl.RGBA16F, gl.HALF_FLOAT] : [gl.RGBA8, gl.UNSIGNED_BYTE];
  gl.texImage2D(gl.TEXTURE_2D, 0, internal, size.width, size.height, 0, gl.RGBA, type, null);

  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { texture, framebuffer, size };
}
