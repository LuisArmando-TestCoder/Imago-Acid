/** The pixels of a square RGBA image whose normalised position (0..1, y down) passes `inside`. */
export function regionOf(rgba: Float32Array, side: number, inside: (x: number, y: number) => boolean): Float32Array {
  const kept: number[] = [];
  for (let i = 0; i < side * side; i++) {
    const x = ((i % side) + 0.5) / side;
    const y = (Math.floor(i / side) + 0.5) / side;
    if (inside(x, y)) kept.push(rgba[i * 4] ?? 0, rgba[i * 4 + 1] ?? 0, rgba[i * 4 + 2] ?? 0, 1);
  }
  return Float32Array.from(kept);
}
