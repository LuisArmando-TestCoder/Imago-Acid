import { createGifPlayer } from "../createGifPlayer";
import { createGifReader } from "../createGifReader";
import { decodeGifFrames } from "../decodeGifFrames";
import type { LoadedMotion } from "../types";

export async function loadGif(file: File): Promise<LoadedMotion> {
  const { size, frames, times, duration } = await decodeGifFrames(new Uint8Array(await file.arrayBuffer()));
  const player = createGifPlayer(frames, times, duration, size);
  const reader = createGifReader(frames, times, duration);
  return { kind: "motion", format: "gif", name: file.name, file, size, native: size, times, duration, origin: 0, player, reader, source: player.source };
}
