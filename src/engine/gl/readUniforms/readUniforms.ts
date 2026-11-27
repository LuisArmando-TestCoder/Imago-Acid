import type { UniformInfo } from "../../types";

/** Active uniforms by name; arrays are listed without their "[0]" suffix. */
export function readUniforms(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
): Map<string, UniformInfo> {
  const uniforms = new Map<string, UniformInfo>();
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    const location = info && gl.getUniformLocation(program, info.name);
    if (info && location) uniforms.set(info.name.replace(/\[0\]$/, ""), { location, type: info.type });
  }
  return uniforms;
}
