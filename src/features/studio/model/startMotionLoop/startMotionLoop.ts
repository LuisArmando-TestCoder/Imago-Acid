import type { PassReport, Renderer } from "@/engine";
import type { LoadedMotion } from "@/media";
import { VIDEO_THUMB_REFRESH_MS, WARM_UP_DELAY_MS } from "../constants";
import { createLaneClock } from "../createLaneClock";
import { drawPlan } from "../drawPlan";
import { planAt } from "../planAt";
import type { Conditions, Homeostat, Meter, Scene, ThumbRegistry } from "../types";
import { warmUp } from "../warmUp";

export interface MotionLoop {
  readonly renderer: Renderer;
  readonly media: LoadedMotion;
  readonly scene: Scene;
  /** The homeostat of the moment (it is rebuilt as settings change; the loop is not). */
  readonly homeostat: () => Homeostat;
  readonly entries: readonly PassReport[];
  readonly thumbs: ThumbRegistry;
  readonly meter: Meter;
}

/**
 * The live loop for clips. Each animation frame draws only when something changed: a new frame
 * on show, a homeostat still seeking, new conditions, or — with motion layers or transitions —
 * time passing while it plays (so feedback runs at up to 60 ticks a second). Paused with motion,
 * the second before the frame is replayed once things quiet down, so trails look as in the file.
 * Returns the stop function.
 */
export function startMotionLoop({ renderer, media, scene, homeostat, entries, thumbs, meter }: MotionLoop): () => void {
  const { player, times } = media;
  const clock = createLaneClock();
  let shown = { version: -1, time: -1, conditions: null as Conditions | null };
  let lastThumbs = performance.now();
  let request = 0;
  let warmTimer = 0;
  let warming: AbortController | null = null;

  const draw = (conditions: Conditions): void => {
    const { frame } = player.state();
    const time = player.time();
    const plan = planAt(scene.ranges(conditions), frame, time, times);
    meter.push(drawPlan({ renderer, media, plan, image: media.source, frame, time, clock }).report.totalMs);
    shown = { version: player.version(), time, conditions };
    if (performance.now() - lastThumbs < VIDEO_THUMB_REFRESH_MS) return;
    lastThumbs = performance.now();
    entries.forEach(({ id }) => thumbs.snapshot(renderer, id));
  };
  const warm = (conditions: Conditions): void => {
    window.clearTimeout(warmTimer);
    warming?.abort();
    warmTimer = window.setTimeout(() => {
      const controller = (warming = new AbortController());
      const job = { renderer, media, ranges: scene.ranges(conditions), frame: player.state().frame, clock, signal: controller.signal };
      void warmUp(job)
        .catch(() => undefined)
        .finally(() => {
          if (warming === controller) warming = null;
        });
    }, WARM_UP_DELAY_MS);
  };
  const busy = (): boolean => {
    if (warming && player.state().playing) warming.abort();
    if (warming?.signal.aborted) warming = null;
    return warming !== null || !player.ready();
  };
  const moved = (): boolean =>
    player.version() !== shown.version || (scene.animated && player.state().playing && player.time() !== shown.time);
  const due = (): Conditions | null => {
    const balancer = homeostat();
    const fresh = moved();
    if (!fresh && !balancer.seeking() && balancer.conditions() === shown.conditions) return null;
    return fresh || balancer.seeking() ? balancer.balance() : balancer.conditions();
  };
  const tick = (): void => {
    request = requestAnimationFrame(tick);
    const conditions = busy() ? null : due();
    if (!conditions) return;
    draw(conditions);
    if (scene.animated && !player.state().playing) warm(conditions);
  };
  request = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(request);
    window.clearTimeout(warmTimer);
    warming?.abort();
  };
}
