import { setUniform } from "../../gl";
import type { Program, Uniforms } from "../../types";

/** Sets every uniform the program actually uses; the rest were optimised away by the compiler. */
export function applyUniforms(gl: WebGL2RenderingContext, program: Program, uniforms: Uniforms): void {
  for (const [name, value] of Object.entries(uniforms)) {
    const info = program.uniforms.get(name);
    if (info) setUniform(gl, info, value);
  }
}
