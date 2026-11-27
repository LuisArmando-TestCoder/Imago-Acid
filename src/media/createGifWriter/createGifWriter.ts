import { GIFEncoder } from "gifenc";
import type { Size } from "@/engine";
import { encodeGifFrame } from "../gif";
import type { FrameWriter } from "../types";

/** Reads what is on `canvas` at `size`, frame by frame, into an endlessly looping GIF. */
export function createGifWriter(canvas: HTMLCanvasElement, size: Size): FrameWriter {
  const scratch = document.createElement("canvas");
  Object.assign(scratch, size);
  const context = scratch.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("This browser cannot read pixels back");
  const gif = GIFEncoder();
  return {
    add: async ({ duration }) => {
      context.drawImage(canvas, 0, 0, size.width, size.height);
      const { data } = context.getImageData(0, 0, size.width, size.height);
      encodeGifFrame(gif, data, size.width, Math.round(duration * 1000));
      await new Promise((resolve) => setTimeout(resolve, 0));
    },
    finish: () => {
      gif.finish();
      return Promise.resolve(new Blob([gif.bytes().slice()], { type: "image/gif" }));
    },
    cancel: () => Promise.resolve(),
  };
}
