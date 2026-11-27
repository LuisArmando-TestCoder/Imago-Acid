/** Horizontal centre of mass, 0..1 (0.5 for an empty image). */
export function massCenterX(values: Float32Array, width: number): number {
  let weighted = 0;
  let total = 0;
  values.forEach((value, i) => {
    weighted += ((i % width) + 0.5) * value;
    total += value;
  });
  return total === 0 ? 0.5 : weighted / total / width;
}
