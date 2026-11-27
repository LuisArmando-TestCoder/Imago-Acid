import type { Renderer, Size } from "@/engine";
import { encodableSize, fitSize, type LoadedMotion, type MotionContainer } from "@/media";

/**
 * What a rendered file is made at: the clip's own resolution, unless the GPU cannot render that
 * big, or (MP4 / MOV) the browser's encoder cannot take it, then the largest size that works.
 */
export async function outputSize(renderer: Renderer, media: LoadedMotion, container: MotionContainer): Promise<Size> {
  const largest = fitSize(media.native, renderer.maxSide);
  if (container === "gif") return largest;
  const size = await encodableSize(container, largest);
  if (!size) throw new Error("This browser cannot encode video. Try a recent Chrome, Edge, Safari or Firefox.");
  return size;
}
