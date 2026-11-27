import { waitForEvent } from "../waitForEvent";

/** A muted, looping <video> for the preview, once its first frame is ready. Its blob URL lives until the player is disposed. */
export async function openVideoElement(file: File): Promise<HTMLVideoElement> {
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  Object.assign(video, { src: url, muted: true, loop: true, playsInline: true, preload: "auto" });
  try {
    await waitForEvent(video, "loadeddata");
    return video;
  } catch {
    URL.revokeObjectURL(url);
    throw new Error(`This browser cannot play "${file.name}"`);
  }
}
