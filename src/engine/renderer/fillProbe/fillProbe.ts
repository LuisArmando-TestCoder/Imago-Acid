import { PROBE_SIZE } from "../../constants";
import { COPY_FRAGMENT } from "../../shaders";
import type { RenderTarget } from "../../types";
import { applyUniforms } from "../applyUniforms";
import { bindInputs } from "../bindInputs";
import { drawInto } from "../drawInto";
import { ensureTarget } from "../ensureTarget";
import { getProgram } from "../getProgram";
import type { RendererState } from "../types";

const PROBE = "@probe";

/** Shrinks a pass into the small probe target, ready to be read back. */
export function fillProbe(state: RendererState, passId: string): RenderTarget {
  const size = { width: PROBE_SIZE, height: PROBE_SIZE };
  const probe = ensureTarget(state, PROBE, size);
  const program = getProgram(state, COPY_FRAGMENT);
  state.gl.useProgram(program.program);
  bindInputs(state, program, { u_input: passId });
  applyUniforms(state.gl, program, { u_resolution: [size.width, size.height] });
  drawInto(state, probe.framebuffer, size);
  return probe;
}
