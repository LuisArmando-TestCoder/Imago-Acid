import { DISPLAY_FRAGMENT } from "../../shaders";
import type { Preview } from "../../types";
import { applyUniforms } from "../applyUniforms";
import { bindInputs } from "../bindInputs";
import { drawInto } from "../drawInto";
import { getProgram } from "../getProgram";
import type { RendererState } from "../types";

const MODES: Record<Preview, number> = { rgb: 0, mask: 1, alpha: 2 };

/** Draws a pass onto the visible canvas, masks shown as grey. */
export function presentPass(state: RendererState, passId: string): void {
  const { gl } = state;
  const size = { width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const program = getProgram(state, DISPLAY_FRAGMENT);
  gl.useProgram(program.program);
  bindInputs(state, program, { u_input: passId });
  applyUniforms(gl, program, {
    u_resolution: [size.width, size.height],
    u_mode: MODES[state.previews.get(passId) ?? "rgb"],
  });
  drawInto(state, null, size);
}
