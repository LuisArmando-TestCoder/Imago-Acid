import { TICKS_PER_SECOND, type Renderer } from "@/engine";
import type { LoadedMotion } from "@/media";
import { WARM_UP_SECONDS } from "../constants";
import { drawPlan } from "../drawPlan";
import { planAt } from "../planAt";
import type { LaneClock, RangeLook } from "../types";

export interface WarmUp {
  readonly renderer: Renderer;
  readonly media: LoadedMotion;
  readonly ranges: readonly RangeLook[];
  /** The frame to end on: the one paused on. */
  readonly frame: number;
  readonly clock: LaneClock;
  readonly signal: AbortSignal;
}

/**
 * Plays the second before a paused frame through the pipeline, tick by tick at 60 per second, so
 * trails, echoes and feedback look on the paused frame as they will in the file. Ends on the frame.
 * Aborting stops it between ticks; whatever it drew stays.
 */
export async function warmUp({ renderer, media, ranges, frame, clock, signal }: WarmUp): Promise<void> {
  const { times, duration } = media;
  const end = times[frame] ?? 0;
  const start = Math.max(0, end - WARM_UP_SECONDS);
  const first = Math.max(0, times.findLastIndex((time) => time <= start));
  clock.forget();
  try {
    for await (const { index, image } of media.reader.frames(first, frame + 1)) {
      const until = index === frame ? end : Math.min(times[index + 1] ?? duration, end) - 1e-6;
      for (let time = Math.max(start, times[index] ?? 0); time <= until + 1e-9; time += 1 / TICKS_PER_SECOND) {
        signal.throwIfAborted();
        drawPlan({ renderer, media, plan: planAt(ranges, index, time, times), image, frame: index, time, clock });
      }
    }
  } finally {
    clock.forget();
  }
}
