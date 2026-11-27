import { useEffect } from "react";
import { createLaneClock, drawPlan, planAt, THUMB_REFRESH_MS, type Conditions } from "../../model";
import type { LiveOptions } from "../liveOptions";

/**
 * Live filtering for stills. Whenever anything changes, frames keep coming while the homeostat
 * seeks: each one is a regulation step, re-rendered on stage only when the configuration moved.
 * When it settles, the loop stops and the log thumbnails catch up.
 */
export function useLiveImage({ renderer, media, scene, homeostat, phase, locked, entries, thumbs, meter }: LiveOptions): void {
  useEffect(() => {
    if (phase !== "live" || locked || !renderer || media?.kind !== "image") return undefined;
    const clock = createLaneClock();
    let shown: Conditions | null = null;
    let showing = "";
    let request = 0;
    let timer = 0;
    const settle = (): void => {
      entries.forEach(({ id }) => thumbs.snapshot(renderer, id));
      renderer.present(showing);
    };
    const tick = (): void => {
      const conditions = homeostat.balance();
      if (conditions !== shown) {
        const plan = planAt(scene.ranges(conditions), 0, 0, [0]);
        const drawn = drawPlan({ renderer, media, plan, image: media.source, frame: 0, time: 0, clock });
        meter.push(drawn.report.totalMs);
        showing = drawn.shown;
        shown = conditions;
      }
      if (homeostat.seeking()) request = requestAnimationFrame(tick);
      else timer = window.setTimeout(settle, THUMB_REFRESH_MS);
    };
    tick();
    return () => {
      cancelAnimationFrame(request);
      window.clearTimeout(timer);
    };
  }, [renderer, media, scene, homeostat, phase, locked, entries, thumbs, meter]);
}
