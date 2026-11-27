import type { Layers } from "../../types";

export function deleteLayers(gl: WebGL2RenderingContext, layers: Layers): void {
  layers.framebuffers.forEach((framebuffer) => gl.deleteFramebuffer(framebuffer));
  gl.deleteTexture(layers.texture);
}
