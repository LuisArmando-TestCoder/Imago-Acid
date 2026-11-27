import { laneKey, resolveInput } from "../../lanes";
import type { PassContext, PassSpec } from "../../types";
import { applyUniforms } from "../applyUniforms";
import { bindInputs } from "../bindInputs";
import { drawInto } from "../drawInto";
import { ensureTarget } from "../ensureTarget";
import { flipFeedback } from "../flipFeedback";
import { getProgram } from "../getProgram";
import { pushHistory } from "../pushHistory";
import type { RendererState } from "../types";

/** Runs one pass in the settings' lane; returns the key its output is stored under. */
export function runPass(state: RendererState, pass: PassSpec, context: PassContext): string {
  const key = laneKey(context.lane, pass.id);
  const size = context[pass.scale];
  const target = pass.feedback ? flipFeedback(state, key, size) : ensureTarget(state, key, size);
  const program = getProgram(state, pass.fragment);
  state.gl.useProgram(program.program);
  const inputs = Object.fromEntries(Object.entries(pass.inputs).map(([sampler, id]) => [sampler, resolveInput(context.lane, key, id)]));
  bindInputs(state, program, inputs);
  applyUniforms(state.gl, program, {
    u_resolution: [size.width, size.height],
    u_frame: context.frame,
    u_time: context.time,
    u_step: context.step,
    ...pass.uniforms?.(context),
  });
  drawInto(state, target.framebuffer, size);
  if (pass.keep) pushHistory(state, key, target, pass.keep);
  state.previews.set(key, pass.preview);
  return key;
}
