import type { Layers, Size } from "../../types";

/** A texture array of `count` layers, each with its own framebuffer to draw into. */
export function createLayers(gl: WebGL2RenderingContext, size: Size, count: number, float: boolean): Layers {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, float ? gl.RGBA16F : gl.RGBA8, size.width, size.height, count);
  const framebuffers = Array.from({ length: count }, (_, layer) => {
    const framebuffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, texture, 0, layer);
    return framebuffer;
  });
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { texture, framebuffers, size };
}
