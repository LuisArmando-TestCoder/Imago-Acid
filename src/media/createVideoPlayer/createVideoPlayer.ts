import { createSignal } from "../createSignal";
import { frameIndexAt } from "../frameIndexAt";
import { frameMidpoint } from "../frameMidpoint";
import type { Player, PlayerState } from "../types";

/** Plays a <video> and reports which of the clip's frames is on show. */
export function createVideoPlayer(video: HTMLVideoElement, times: readonly number[]): Player {
  const signal = createSignal();
  let state: PlayerState = { frame: 0, playing: false };
  let version = 0;
  let shownTime = -1;
  let watching = 0;

  const update = (): void => {
    const next = { frame: frameIndexAt(times, video.currentTime), playing: !video.paused };
    if (next.frame === state.frame && next.playing === state.playing) return;
    state = next;
    signal.emit();
  };
  const watch = (): void => {
    update();
    watching = video.paused ? 0 : requestAnimationFrame(watch);
  };
  const onSeeked = (): void => {
    version += 1;
    update();
  };
  video.addEventListener("seeked", onSeeked);
  video.addEventListener("play", watch);
  video.addEventListener("pause", update);

  return {
    source: video,
    state: () => state,
    subscribe: signal.subscribe,
    version: () => {
      if (!video.seeking && video.currentTime !== shownTime) {
        shownTime = video.currentTime;
        version += 1;
      }
      return version;
    },
    ready: () => video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !video.seeking,
    time: () => (video.paused ? (times[state.frame] ?? 0) : video.currentTime),
    play: () => void video.play().catch(() => undefined),
    pause: () => video.pause(),
    seek: (frame) => {
      const index = Math.min(times.length - 1, Math.max(0, Math.round(frame)));
      video.pause();
      video.currentTime = frameMidpoint(times, video.duration, index);
      state = { frame: index, playing: false };
      signal.emit();
    },
    dispose: () => {
      cancelAnimationFrame(watching);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("play", watch);
      video.removeEventListener("pause", update);
      const url = video.src;
      video.pause();
      video.removeAttribute("src");
      video.load();
      if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    },
  };
}
