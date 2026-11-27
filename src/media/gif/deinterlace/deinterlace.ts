const PASSES: readonly (readonly [number, number])[] = [
  [0, 8],
  [4, 8],
  [2, 4],
  [1, 2],
];

/** Interlaced GIFs store rows in four passes (every 8th from 0, every 8th from 4, every 4th from 2, every 2nd from 1). */
export function deinterlace(indices: Uint8Array, width: number, height: number): Uint8Array {
  const rows = new Uint8Array(indices.length);
  let stored = 0;
  for (const [start, step] of PASSES) {
    for (let row = start; row < height; row += step) {
      rows.set(indices.subarray(stored * width, (stored + 1) * width), row * width);
      stored += 1;
    }
  }
  return rows;
}
