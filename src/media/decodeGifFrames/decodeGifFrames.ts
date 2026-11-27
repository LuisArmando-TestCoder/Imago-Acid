import type { Size } from "@/engine";
import { MAX_GIF_FRAMES, MAX_VIDEO_SIDE } from "../constants";
import { fitSize } from "../fitSize";
import { composeGif, parseGif } from "../gif";

export interface DecodedFrames {
  readonly size: Size;
  readonly frames: readonly ImageBitmap[];
  readonly times: readonly number[];
  readonly duration: number;
}

/** Every frame of a GIF as a ready-to-draw picture, sized for the stage, with when it starts. */
export async function decodeGifFrames(bytes: Uint8Array): Promise<DecodedFrames> {
  const parsed = parseGif(bytes);
  if (parsed.records.length > MAX_GIF_FRAMES) throw new Error(`GIFs of up to ${MAX_GIF_FRAMES} frames, please`);
  const size = fitSize(parsed, MAX_VIDEO_SIDE);
  const frames: ImageBitmap[] = [];
  const times: number[] = [];
  let clock = 0;
  for (const { rgba, delayMs } of composeGif(parsed)) {
    const image = new ImageData(rgba, parsed.width, parsed.height);
    frames.push(await createImageBitmap(image, { resizeWidth: size.width, resizeHeight: size.height, resizeQuality: "high" }));
    times.push(clock);
    clock += delayMs / 1000;
  }
  return { size, frames, times, duration: clock };
}
