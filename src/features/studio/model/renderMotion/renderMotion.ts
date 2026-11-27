import type { Renderer } from "@/engine";
import type { GifTiming, LoadedMotion, MotionContainer } from "@/media";
import { createLaneClock } from "../createLaneClock";
import { drawPlan } from "../drawPlan";
import { openWriter } from "../openWriter";
import { outputSize } from "../outputSize";
import { outputSlots } from "../outputSlots";
import { planAt } from "../planAt";
import type { FrameRate, RangeLook } from "../types";

export interface RenderJob {
  readonly renderer: Renderer;
  readonly media: LoadedMotion;
  readonly ranges: readonly RangeLook[];
  readonly container: MotionContainer;
  readonly rate: FrameRate;
  readonly signal: AbortSignal;
  readonly onFrame: (done: number, total: number) => void;
}

/**
 * Decodes the clip once, frame by frame, and writes every output frame it covers with the locked
 * settings of its range (and transition): frame-exact, at the clip's own resolution (see
 * outputSize), as fast as the device allows.
 */
export async function renderMotion({ renderer, media, ranges, container, rate, signal, onFrame }: RenderJob): Promise<Blob> {
  const full = await outputSize(renderer, media, container);
  const writer = await openWriter(renderer, media, container, full);
  const slots = outputSlots(media.times, media.duration, rate, container);
  const bySource = new Map<number, GifTiming[]>();
  slots.forEach((slot) => bySource.set(slot.index, [...(bySource.get(slot.index) ?? []), slot]));
  const clock = createLaneClock();
  let done = 0;
  try {
    for await (const { index, image } of media.reader.frames()) {
      for (const slot of bySource.get(index) ?? []) {
        signal.throwIfAborted();
        const plan = planAt(ranges, index, slot.timestamp, media.times);
        drawPlan({ renderer, media, plan, image, frame: index, time: slot.timestamp, clock, full });
        await writer.add(slot);
        onFrame(++done, slots.length);
      }
    }
    return await writer.finish();
  } catch (error) {
    await writer.cancel().catch(() => undefined);
    throw error;
  }
}
