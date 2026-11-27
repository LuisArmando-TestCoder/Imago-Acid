import type { Rgb } from "@/engine";

export function pixelAt(rgba: Float32Array, index: number): Rgb {
  return [rgba[index * 4] ?? 0, rgba[index * 4 + 1] ?? 0, rgba[index * 4 + 2] ?? 0];
}
