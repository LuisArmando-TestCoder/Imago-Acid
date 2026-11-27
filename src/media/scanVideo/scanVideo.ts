import { ALL_FORMATS, BlobSource, EncodedPacketSink, Input } from "mediabunny";
import type { Size } from "@/engine";
import { MAX_OUTPUT_SIDE, MAX_VIDEO_SIDE, TIME_EPSILON } from "../constants";
import { fitSize } from "../fitSize";

export interface VideoScan {
  /** Preview size. */
  readonly size: Size;
  /** The video's own size (as displayed, sides even). */
  readonly native: Size;
  /** Start of every frame, from 0. */
  readonly times: readonly number[];
  readonly duration: number;
  readonly origin: number;
}

/** Reads a video's frame list from its container (no decoding): exactly where each frame starts. */
export async function scanVideo(file: File): Promise<VideoScan> {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const track = await input.getPrimaryVideoTrack();
    if (!track) throw new Error(`"${file.name}" has no video track`);
    if (!(await track.canDecode())) throw new Error(`This browser cannot decode the video in "${file.name}"`);
    const stamps: number[] = [];
    for await (const packet of new EncodedPacketSink(track).packets(undefined, undefined, { metadataOnly: true })) {
      stamps.push(packet.timestamp);
    }
    stamps.sort((a, b) => a - b);
    const origin = stamps[0] ?? 0;
    const times = stamps.map((stamp) => stamp - origin).filter((time, i, all) => i === 0 || time - (all[i - 1] ?? 0) > TIME_EPSILON);
    const display = { width: await track.getDisplayWidth(), height: await track.getDisplayHeight() };
    const duration = (await track.computeDuration()) - origin;
    return { size: fitSize(display, MAX_VIDEO_SIDE), native: fitSize(display, MAX_OUTPUT_SIDE), times, duration, origin };
  } finally {
    input.dispose();
  }
}
