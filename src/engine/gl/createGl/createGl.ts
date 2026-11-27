export interface GlContext {
  readonly gl: WebGL2RenderingContext;
  /** Half-float render targets: smooth masks and glows without 8-bit banding. */
  readonly floatTargets: boolean;
}

export function createGl(canvas: HTMLCanvasElement): GlContext {
  const gl = canvas.getContext("webgl2", {
    preserveDrawingBuffer: true,
    premultipliedAlpha: false,
    antialias: false,
  });
  if (!gl) throw new Error("This browser has no WebGL2. Try a recent Chrome, Edge, Firefox or Safari.");
  return { gl, floatTargets: gl.getExtension("EXT_color_buffer_float") !== null };
}
