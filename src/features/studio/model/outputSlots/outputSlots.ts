import { frameIndexAt, gifTiming, type GifTiming, type MotionContainer } from "@/media";
import type { FrameRate } from "../types";

/**
 * The frames of the output file: when each starts, how long it shows, and which source frame it
 * shows. At the source rate that is every frame; at a fixed rate (60 fps: one frame per tick, so
 * feedback runs smoothly) source frames repeat or drop as time demands. A GIF then keeps the frames
 * it can show (see gifTiming).
 */
export function outputSlots(times: readonly number[], duration: number, rate: FrameRate, container: MotionContainer): readonly GifTiming[] {
  const slots: GifTiming[] =
    rate === "source"
      ? times.map((timestamp, index) => ({ index, timestamp, duration: (times[index + 1] ?? duration) - timestamp }))
      : Array.from({ length: Math.max(1, Math.round(duration * rate)) }, (_, k) => ({
          index: frameIndexAt(times, k / rate),
          timestamp: k / rate,
          duration: 1 / rate,
        }));
  if (container !== "gif") return slots;
  const kept = gifTiming(
    slots.map((slot) => slot.timestamp),
    duration,
  );
  return kept.map(({ index, timestamp, duration: shown }) => ({ index: slots[index]?.index ?? 0, timestamp, duration: shown }));
}
