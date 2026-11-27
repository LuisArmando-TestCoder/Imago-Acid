import type { ByteReader } from "../types";

/** Little-endian reading through a GIF file; reading past the end fails loudly. */
export function createByteReader(data: Uint8Array): ByteReader {
  let at = 0;
  const take = (count: number): Uint8Array => {
    if (at + count > data.length) throw new Error("The GIF ends too early");
    const slice = data.subarray(at, at + count);
    at += count;
    return slice;
  };
  const reader: ByteReader = {
    u8: () => take(1)[0] ?? 0,
    u16: () => {
      const [low = 0, high = 0] = take(2);
      return low | (high << 8);
    },
    bytes: take,
    subBlocks: () => {
      const parts: Uint8Array[] = [];
      for (let size = reader.u8(); size > 0; size = reader.u8()) parts.push(take(size));
      const joined = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
      parts.reduce((offset, part) => (joined.set(part, offset), offset + part.length), 0);
      return joined;
    },
    done: () => at >= data.length,
  };
  return reader;
}
