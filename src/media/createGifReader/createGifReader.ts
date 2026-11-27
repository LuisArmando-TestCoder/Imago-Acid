import type { FrameReader } from "../types";

/** The decoded frames of a GIF, in order or one by one. */
export function createGifReader(frames: readonly ImageBitmap[], times: readonly number[], duration: number): FrameReader {
  return {
    frames: async function* (start = 0, end = frames.length) {
      for (let index = Math.max(0, start); index < Math.min(end, frames.length); index++) {
        const image = frames[index];
        if (!image) continue;
        const timestamp = times[index] ?? 0;
        yield { index, image, timestamp, duration: (times[index + 1] ?? duration) - timestamp };
      }
    },
    frameAt: (index) => {
      const image = frames[Math.min(frames.length - 1, Math.max(0, index))];
      return image ? createImageBitmap(image) : Promise.reject(new Error("The GIF has no such frame"));
    },
    dispose: () => undefined,
  };
}
