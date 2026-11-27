import { ALL_FORMATS, BlobSource, CanvasSink, Input } from "mediabunny";
import { frameIndexAt } from "../frameIndexAt";
import { frameMidpoint } from "../frameMidpoint";
import type { VideoScan } from "../scanVideo";
import type { FrameReader } from "../types";

/** Decodes a video file frame by frame (WebCodecs), each frame at the video's own resolution. */
export function createVideoReader(file: File, { times, duration, origin, native }: VideoScan): FrameReader {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  let sink: Promise<CanvasSink> | null = null;
  const open = (): Promise<CanvasSink> =>
    (sink ??= input.getPrimaryVideoTrack().then((track) => {
      if (!track) throw new Error(`"${file.name}" has no video track`);
      return new CanvasSink(track, { width: native.width, height: native.height, fit: "fill", poolSize: 2 });
    }));

  return {
    frames: async function* (start = 0, end = times.length) {
      const from = origin + (times[start] ?? 0);
      const until = origin + (times[end] ?? duration + 1);
      for await (const { canvas, timestamp, duration: shown } of (await open()).canvases(from, until)) {
        const time = timestamp - origin;
        yield { index: frameIndexAt(times, time), image: canvas, timestamp: time, duration: shown };
      }
    },
    frameAt: async (index) => {
      const wrapped = await (await open()).getCanvas(origin + frameMidpoint(times, duration, index));
      if (!wrapped) throw new Error(`Frame ${index} of "${file.name}" could not be decoded`);
      return createImageBitmap(wrapped.canvas);
    },
    dispose: () => input.dispose(),
  };
}
