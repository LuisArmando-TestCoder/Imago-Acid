import type { LoadedMedia } from "@/media";

export function mediaKindLabel(media: LoadedMedia): string {
  if (media.kind === "image") return "Image";
  return media.format === "gif" ? "GIF" : "Video";
}
