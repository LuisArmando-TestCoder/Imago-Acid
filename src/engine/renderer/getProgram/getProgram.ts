import { linkProgram } from "../../gl";
import type { Program } from "../../types";
import type { RendererState } from "../types";

/** Programs are cached by fragment source, so effects can share shaders freely. */
export function getProgram(state: RendererState, fragment: string): Program {
  const cached = state.programs.get(fragment);
  if (cached) return cached;
  const program = linkProgram(state.gl, fragment);
  state.programs.set(fragment, program);
  return program;
}
