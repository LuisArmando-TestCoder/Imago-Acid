/** One channel of interleaved RGBA values. */
export function channelOf(rgba: Float32Array, channel: number): Float32Array {
  return Float32Array.from({ length: rgba.length / 4 }, (_, i) => rgba[i * 4 + channel] ?? 0);
}
