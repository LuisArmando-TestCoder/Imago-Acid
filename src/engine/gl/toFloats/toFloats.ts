import type { UniformValue } from "../../types";

export function toFloats(value: UniformValue): Float32Array {
  if (typeof value === "boolean") return Float32Array.of(value ? 1 : 0);
  if (typeof value === "number") return Float32Array.of(value);
  return Float32Array.from(value);
}
