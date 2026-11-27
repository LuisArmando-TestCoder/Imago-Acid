import { useEffect, useState } from "react";
import type { Renderer } from "@/engine";
import type { LoadedMedia } from "@/media";
import { createLaneClock, drawPlan, planAt, REVEAL_BOOT_MS, REVEAL_SETTLE_MS, REVEAL_STEP_MS } from "../../model";
import type { Homeostat, Reveal, RevealRecord, Scene, ThumbRegistry } from "../../model";
import { useLatest } from "../useLatest";

interface Options {
  readonly renderer: Renderer | null;
  readonly media: LoadedMedia | null;
  readonly scene: Scene;
  readonly homeostat: Homeostat;
  readonly thumbs: ThumbRegistry;
}

const EMPTY: RevealRecord = { phase: "idle", entries: [], active: -1, totalMs: 0, media: null, look: null, lane: "" };

/**
 * New media, a new look or another range: render every pass once, then land them on stage one by
 * one, each logged with its thumbnail and timing, until the final pass. Then the studio goes live.
 * A clip holds still during the reveal; one playing across a cut does not stop for it.
 */
export function usePassReveal({ renderer, media, scene, homeostat, thumbs }: Options): Reveal {
  const [record, setRecord] = useState<RevealRecord>(EMPTY);
  const homeostatRef = useLatest(homeostat);
  const sceneRef = useLatest(scene);
  const { look, lane } = scene;

  useEffect(() => {
    if (!renderer || !media) return undefined;
    const playing = media.kind === "motion" && media.player.state().playing;
    const frame = media.kind === "motion" ? media.player.state().frame : 0;
    const time = media.kind === "motion" ? media.player.time() : 0;
    const times = media.kind === "motion" ? media.times : [0];
    const plan = planAt(sceneRef.current.ranges(homeostatRef.current.conditions()), frame, time, times);
    const { report } = drawPlan({ renderer, media, plan, image: media.source, frame, time, clock: createLaneClock() });
    const entries = report.passes.filter((pass) => !pass.hidden);
    const start = { ...EMPTY, phase: "revealing" as const, entries, totalMs: report.totalMs, media, look, lane };
    if (playing) {
      entries.forEach(({ id }) => thumbs.snapshot(renderer, id));
      const timer = window.setTimeout(() => setRecord({ ...start, phase: "live", active: entries.length - 1 }), 0);
      return () => window.clearTimeout(timer);
    }
    const timers = [
      window.setTimeout(() => setRecord(start), 0),
      ...entries.map((entry, index) =>
        window.setTimeout(() => {
          thumbs.snapshot(renderer, entry.id);
          setRecord((current) => ({ ...current, active: index }));
        }, REVEAL_BOOT_MS + index * REVEAL_STEP_MS),
      ),
      window.setTimeout(
        () => setRecord((current) => ({ ...current, phase: "live" })),
        REVEAL_BOOT_MS + entries.length * REVEAL_STEP_MS + REVEAL_SETTLE_MS,
      ),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [renderer, media, look, lane, homeostatRef, sceneRef, thumbs]);

  const isCurrent = record.media === media && record.look === look && record.lane === lane;
  if (isCurrent) return record;
  return { ...EMPTY, phase: media ? "revealing" : "idle" };
}
