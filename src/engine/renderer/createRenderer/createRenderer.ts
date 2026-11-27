import { createGl, createTexture } from "../../gl";
import type { Renderer } from "../../types";
import { disposeState } from "../disposeState";
import { forgetLanes } from "../forgetLanes";
import { presentPass } from "../presentPass";
import { readProbe } from "../readProbe";
import { renderPasses } from "../renderPasses";
import type { RendererState } from "../types";

export function createRenderer(canvas: HTMLCanvasElement): Renderer {
  const { gl, floatTargets } = createGl(canvas);
  const state: RendererState = {
    gl,
    floatTargets,
    vao: gl.createVertexArray(),
    upload: createTexture(gl),
    programs: new Map(),
    targets: new Map(),
    feedback: new Map(),
    histories: new Map(),
    previews: new Map(),
    memories: new Map(),
  };

  return {
    canvas,
    maxSide: Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE) as number, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number),
    render: (passes, frame, settings) => {
      if (canvas.width !== settings.full.width) canvas.width = settings.full.width;
      if (canvas.height !== settings.full.height) canvas.height = settings.full.height;
      return renderPasses(state, passes, frame, settings);
    },
    present: (key) => presentPass(state, key),
    snapshot: (key, target) => {
      presentPass(state, key);
      target.getContext("2d")?.drawImage(canvas, 0, 0, target.width, target.height);
    },
    read: (key) => readProbe(state, key),
    reset: (lane) => forgetLanes(state, (each) => each === lane, false),
    retain: (lanes) => forgetLanes(state, (each) => each !== "" && !lanes.includes(each), true),
    dispose: () => disposeState(state),
  };
}
