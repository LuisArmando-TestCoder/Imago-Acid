import { GIFEncoder } from "gifenc";
import { describe, expect, it } from "vitest";
import { composeGif, deinterlace, encodeGifFrame, gifDelay, lzwDecode, parseGif } from ".";

/** A w×h RGBA image of one colour. */
function flat(width: number, height: number, [r, g, b]: readonly [number, number, number]): Uint8ClampedArray {
  return Uint8ClampedArray.from({ length: width * height * 4 }, (_, k) => [r, g, b, 255][k % 4] ?? 0);
}

/** A 2×2 frame with four distinct colours. */
const QUAD = Uint8ClampedArray.from([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 255, 255, 255]);

function encode(frames: readonly { rgba: Uint8ClampedArray; width: number; delay: number }[]): Uint8Array {
  const writer = GIFEncoder();
  frames.forEach(({ rgba, width, delay }) => encodeGifFrame(writer, rgba, width, delay));
  writer.finish();
  return writer.bytes();
}

describe("gif", () => {
  it("round-trips frames, colours and delays through the encoder", () => {
    const bytes = encode([
      { rgba: QUAD, width: 2, delay: 40 },
      { rgba: flat(2, 2, [12, 200, 90]), width: 2, delay: 120 },
    ]);
    const parsed = parseGif(bytes);
    expect([parsed.width, parsed.height, parsed.records.length]).toEqual([2, 2, 2]);
    const frames = [...composeGif(parsed)];
    expect([...(frames[0]?.rgba ?? [])]).toEqual([...QUAD]);
    expect(frames.map((frame) => frame.delayMs)).toEqual([40, 120]);
    expect([...(frames[1]?.rgba.subarray(0, 4) ?? [])]).toEqual([12, 200, 90, 255]);
  });

  it("decodes large frames whose code table fills up", () => {
    const noise = Uint8ClampedArray.from({ length: 64 * 64 * 4 }, (_, k) => (k % 4 === 3 ? 255 : (k * 7919) % 251));
    const [frame] = [...composeGif(parseGif(encode([{ rgba: noise, width: 64, delay: 50 }])))];
    const error = [...noise].reduce((sum, value, k) => sum + Math.abs(value - (frame?.rgba[k] ?? 0)), 0) / noise.length;
    expect(error).toBeLessThan(12);
  });

  it("decodes a hand-made LZW stream, including a code that refers to itself (KwKwK)", () => {
    // Min code size 2: clear = 4, end = 5, codes 3 bits wide. 1 → "1". Code 6 is not defined yet,
    // so it means the previous string plus its own first index: "11". Then 6 again → "11".
    const value = [4, 1, 6, 6].reduce((packed, code, i) => packed | (code << (3 * i)), 0);
    const data = Uint8Array.from([value & 0xff, (value >> 8) & 0xff]);
    expect([...lzwDecode(data, 2, 5)]).toEqual([1, 1, 1, 1, 1]);
  });

  it("puts interlaced rows back in order", () => {
    const stored = Uint8Array.from([0, 8, 4, 2, 6, 1, 3, 5, 7, 9]);
    expect([...deinterlace(stored, 1, 10)]).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("shows instant frames for 100 ms, like browsers", () => {
    expect([gifDelay(0), gifDelay(1), gifDelay(2), gifDelay(7)]).toEqual([100, 100, 20, 70]);
  });

  it("refuses what is not a GIF", () => {
    expect(() => parseGif(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0]))).toThrow("not a GIF");
    expect(() => parseGif(Uint8Array.from([0x47, 0x49, 0x46]))).toThrow("ends too early");
  });
});
