import { percentile } from "../percentile";

/**
 * Median of the outermost ring of a grid of values (the frame's edge). A median, not a mean: a
 * subject touching the edge in a few places must not drag the backdrop's value around.
 */
export function borderMedian(values: Float32Array, width: number): number {
  const height = Math.max(1, Math.floor(values.length / width));
  const ring = values.filter((_, i) => {
    const [x, y] = [i % width, Math.floor(i / width)];
    return x === 0 || y === 0 || x === width - 1 || y === height - 1;
  });
  return percentile(ring, 0.5);
}
