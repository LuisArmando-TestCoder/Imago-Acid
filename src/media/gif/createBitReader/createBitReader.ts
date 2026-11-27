/** Reads LZW codes of any width, least significant bit first; -1 once the data runs out. */
export function createBitReader(data: Uint8Array): (width: number) => number {
  let at = 0;
  let held = 0;
  let count = 0;
  return (width) => {
    while (count < width) {
      if (at >= data.length) return -1;
      held |= (data[at++] ?? 0) << count;
      count += 8;
    }
    const code = held & ((1 << width) - 1);
    held >>>= width;
    count -= width;
    return code;
  };
}
