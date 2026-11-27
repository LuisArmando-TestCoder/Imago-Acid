import type { LoadedMedia } from "../types";

export function disposeMedia(media: LoadedMedia): void {
  if (media.kind === "image") {
    media.source.close();
    return;
  }
  media.player.dispose();
  media.reader.dispose();
}
