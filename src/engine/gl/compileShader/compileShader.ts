export function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not allocate a shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  const log = gl.getShaderInfoLog(shader) ?? "";
  gl.deleteShader(shader);
  const numbered = source.split("\n").map((line, i) => `${String(i + 1).padStart(3)} ${line}`);
  throw new Error(`Shader compile failed:\n${log}\n${numbered.join("\n")}`);
}
