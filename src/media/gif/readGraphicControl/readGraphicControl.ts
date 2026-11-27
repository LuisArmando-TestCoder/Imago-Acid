import { gifDelay } from "../gifDelay";
import type { ByteReader, GifControl } from "../types";

export function readGraphicControl(reader: ByteReader): GifControl {
  const block = reader.subBlocks();
  const packed = block[0] ?? 0;
  const delay = (block[1] ?? 0) | ((block[2] ?? 0) << 8);
  return {
    delayMs: gifDelay(delay),
    disposal: (packed >> 2) & 0x07,
    transparentIndex: packed & 0x01 ? (block[3] ?? 0) : null,
  };
}
