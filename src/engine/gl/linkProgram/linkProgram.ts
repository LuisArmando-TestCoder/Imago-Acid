import { FULLSCREEN_VERTEX } from "../../shaders";
import type { Program } from "../../types";
import { compileShader } from "../compileShader";
import { readUniforms } from "../readUniforms";

export function linkProgram(gl: WebGL2RenderingContext, fragmentSource: string): Program {
  const program = gl.createProgram();
  const vertex = compileShader(gl, gl.VERTEX_SHADER, FULLSCREEN_VERTEX);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Program link failed: ${gl.getProgramInfoLog(program) ?? ""}`);
  }
  return { program, uniforms: readUniforms(gl, program) };
}
