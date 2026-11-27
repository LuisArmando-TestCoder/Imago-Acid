import type { Size } from "@/engine";
import type { LoadedMedia } from "@/media";

/** Copies the media's current frame, shrunk to `size`, onto the trial canvas. */
export function drawTrialFrame(canvas: HTMLCanvasElement, media: LoadedMedia, size: Size): void {
  if (canvas.width !== size.width) canvas.width = size.width;
  if (canvas.height !== size.height) canvas.height = size.height;
  canvas.getContext("2d")?.drawImage(media.source, 0, 0, size.width, size.height);
}
