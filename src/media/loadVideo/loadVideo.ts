import { createVideoPlayer } from "../createVideoPlayer";
import { createVideoReader } from "../createVideoReader";
import { openVideoElement } from "../openVideoElement";
import { scanVideo } from "../scanVideo";
import type { LoadedMotion } from "../types";

/** MP4, MOV, WebM…: a <video> for the preview, and a decoder for exact frames when rendering. */
export async function loadVideo(file: File): Promise<LoadedMotion> {
  const [scan, video] = await Promise.all([scanVideo(file), openVideoElement(file)]);
  const player = createVideoPlayer(video, scan.times);
  const reader = createVideoReader(file, scan);
  const { size, native, times, duration, origin } = scan;
  return { kind: "motion", format: "video", name: file.name, file, size, native, times, duration, origin, player, reader, source: video };
}
