import { IMAGE_QUALITY } from "../constants";
import type { ImageFormat } from "../types";

export function canvasToBlob(canvas: HTMLCanvasElement, format: ImageFormat): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error(`This browser cannot encode ${format}`))),
      `image/${format}`,
      IMAGE_QUALITY,
    );
  });
}
