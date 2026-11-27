import type { UniformInfo, UniformValue } from "../../types";
import { toFloats } from "../toFloats";

export function setUniform(gl: WebGL2RenderingContext, info: UniformInfo, value: UniformValue): void {
  const floats = toFloats(value);
  const setters: Record<number, () => void> = {
    [gl.FLOAT]: () => gl.uniform1fv(info.location, floats),
    [gl.FLOAT_VEC2]: () => gl.uniform2fv(info.location, floats),
    [gl.FLOAT_VEC3]: () => gl.uniform3fv(info.location, floats),
    [gl.FLOAT_VEC4]: () => gl.uniform4fv(info.location, floats),
    [gl.INT]: () => gl.uniform1iv(info.location, Int32Array.from(floats)),
    [gl.BOOL]: () => gl.uniform1iv(info.location, Int32Array.from(floats)),
    [gl.SAMPLER_2D]: () => gl.uniform1i(info.location, floats[0] ?? 0),
  };
  const set = setters[info.type];
  if (!set) throw new Error(`Unsupported uniform type 0x${info.type.toString(16)}`);
  set();
}
