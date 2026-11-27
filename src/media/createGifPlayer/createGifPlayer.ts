import type { Size } from "@/engine";
import { createSignal } from "../createSignal";
import type { Player, PlayerState } from "../types";

/** Plays decoded GIF frames onto a canvas, each for its own delay, looping. */
export function createGifPlayer(frames: readonly ImageBitmap[], times: readonly number[], duration: number, size: Size): Player {
  const canvas = document.createElement("canvas");
  Object.assign(canvas, size);
  const context = canvas.getContext("2d");
  const signal = createSignal();
  let state: PlayerState = { frame: 0, playing: false };
  let version = 0;
  let timer = 0;
  let shownAt = performance.now();

  const show = (frame: number, playing: boolean): void => {
    const image = frames[frame];
    if (image) context?.drawImage(image, 0, 0, size.width, size.height);
    version += 1;
    shownAt = performance.now();
    state = { frame, playing };
    signal.emit();
  };
  const advance = (): void => {
    const next = (state.frame + 1) % frames.length;
    show(next, true);
    const end = times[next + 1] ?? duration;
    timer = window.setTimeout(advance, Math.max(20, (end - (times[next] ?? 0)) * 1000));
  };
  show(0, false);

  return {
    source: canvas,
    state: () => state,
    subscribe: signal.subscribe,
    version: () => version,
    ready: () => true,
    time: () => {
      const start = times[state.frame] ?? 0;
      if (!state.playing) return start;
      const end = times[state.frame + 1] ?? duration;
      return Math.min(end - 1e-4, start + (performance.now() - shownAt) / 1000);
    },
    play: () => {
      if (state.playing) return;
      window.clearTimeout(timer);
      state = { ...state, playing: true };
      signal.emit();
      const end = times[state.frame + 1] ?? duration;
      timer = window.setTimeout(advance, Math.max(20, (end - (times[state.frame] ?? 0)) * 1000));
    },
    pause: () => {
      window.clearTimeout(timer);
      if (state.playing) show(state.frame, false);
    },
    seek: (frame) => {
      window.clearTimeout(timer);
      show(Math.min(frames.length - 1, Math.max(0, Math.round(frame))), false);
    },
    dispose: () => {
      window.clearTimeout(timer);
      frames.forEach((frame) => frame.close());
    },
  };
}
