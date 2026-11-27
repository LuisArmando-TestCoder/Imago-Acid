import { fileKindOf } from "../fileKindOf";
import { loadGif } from "../loadGif";
import { loadImage } from "../loadImage";
import { loadVideo } from "../loadVideo";
import type { LoadedMedia } from "../types";

export function loadMedia(file: File): Promise<LoadedMedia> {
  const kind = fileKindOf(file.type, file.name);
  if (kind === "gif") return loadGif(file);
  if (kind === "video") return loadVideo(file);
  if (kind === "image") return loadImage(file);
  return Promise.reject(new Error(`"${file.name}" is not an image, a GIF or a video`));
}
