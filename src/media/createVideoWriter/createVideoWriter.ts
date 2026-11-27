import { BufferTarget, CanvasSource, getFirstEncodableVideoCodec, MovOutputFormat, Mp4OutputFormat, Output, QUALITY_VERY_HIGH } from "mediabunny";
import type { Size } from "@/engine";
import { KEY_FRAME_INTERVAL } from "../constants";
import { openAudioCopy } from "../openAudioCopy";
import type { FrameWriter } from "../types";

export interface VideoWriterOptions {
  readonly container: "mp4" | "mov";
  readonly size: Size;
  /** Copy the sound of this file, if it has any the container can hold. */
  readonly soundFrom: File | null;
  readonly origin: number;
}

/** Encodes what is on `canvas`, frame by frame (WebCodecs), into an MP4 or a QuickTime MOV. Film grain needs a generous bitrate, or P-frames smooth it away. */
export async function createVideoWriter(canvas: HTMLCanvasElement, options: VideoWriterOptions): Promise<FrameWriter> {
  const { container, size, soundFrom, origin } = options;
  const format = container === "mov" ? new MovOutputFormat({ fastStart: "in-memory" }) : new Mp4OutputFormat({ fastStart: "in-memory" });
  const target = new BufferTarget();
  const output = new Output({ format, target });
  const codec = await getFirstEncodableVideoCodec(format.getSupportedVideoCodecs(), size);
  if (!codec) throw new Error("This browser cannot encode video. Try a recent Chrome, Edge, Safari or Firefox.");
  const video = new CanvasSource(canvas, { codec, bitrate: QUALITY_VERY_HIGH, keyFrameInterval: KEY_FRAME_INTERVAL });
  output.addVideoTrack(video);
  const sound = soundFrom ? await openAudioCopy(soundFrom, format) : null;
  if (sound) output.addAudioTrack(sound.source);
  await output.start();
  await sound?.copy(origin);
  return {
    add: ({ timestamp, duration }) => video.add(timestamp, duration),
    finish: async () => {
      video.close();
      await output.finalize();
      if (!target.buffer) throw new Error("The video came out empty");
      return new Blob([target.buffer], { type: format.mimeType });
    },
    cancel: () => output.cancel(),
  };
}
