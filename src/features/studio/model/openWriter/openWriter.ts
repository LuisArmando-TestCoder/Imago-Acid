import type { Renderer, Size } from "@/engine";
import { createGifWriter, createVideoWriter, type FrameWriter, type LoadedMotion, type MotionContainer } from "@/media";

/** A GIF writer, or an MP4/MOV encoder keeping the clip's sound, for frames of `size` on the renderer's canvas. */
export function openWriter(renderer: Renderer, media: LoadedMotion, container: MotionContainer, size: Size): Promise<FrameWriter> {
  if (container === "gif") return Promise.resolve(createGifWriter(renderer.canvas, size));
  const soundFrom = media.format === "video" ? media.file : null;
  return createVideoWriter(renderer.canvas, { container, size, soundFrom, origin: media.origin });
}
