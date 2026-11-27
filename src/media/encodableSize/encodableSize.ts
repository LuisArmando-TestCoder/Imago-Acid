import { canEncodeVideo, MovOutputFormat, Mp4OutputFormat } from "mediabunny";
import type { Size } from "@/engine";
import { shrinkSteps } from "../shrinkSteps";

/**
 * The largest size, up to `wanted`, at which this browser can encode an MP4 or MOV (hardware
 * encoders top out at 4K or so). Null if it cannot encode video at all.
 */
export async function encodableSize(container: "mp4" | "mov", wanted: Size): Promise<Size | null> {
  const format = container === "mov" ? new MovOutputFormat() : new Mp4OutputFormat();
  for (const size of shrinkSteps(wanted, 240)) {
    for (const codec of format.getSupportedVideoCodecs()) {
      if (await canEncodeVideo(codec, size)) return size;
    }
  }
  return null;
}
