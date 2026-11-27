import { laneKey, type MediaFrame, type Renderer, type Size } from "@/engine";
import type { LoadedMedia } from "@/media";
import { transitionPass } from "@/motion";
import { renderSettings } from "../renderSettings";
import type { DrawResult, FramePlan, LaneClock, RangeLook } from "../types";

export interface DrawJob {
  readonly renderer: Renderer;
  readonly media: LoadedMedia;
  readonly plan: FramePlan;
  readonly image: MediaFrame;
  /** Source frame index and clip time of what is drawn. */
  readonly frame: number;
  readonly time: number;
  readonly clock: LaneClock;
  /** Render at this size instead of the preview's (a file at the clip's own resolution). */
  readonly full?: Size | undefined;
}

/**
 * Renders a frame plan and presents it: the range's look in its own lane and, during a
 * transition, the outgoing range in its lane too, blended by the transition. Lanes no longer on
 * screen are freed. Returns the main look's report (what the pass log shows) and the key on show.
 */
export function drawPlan({ renderer, media, plan, image, frame, time, clock, full }: DrawJob): DrawResult {
  const run = (range: RangeLook, uploaded: MediaFrame | null): DrawResult["report"] => {
    const step = clock.advance(range.lane, time);
    if (step === null) renderer.reset(range.lane);
    const { params, palettes, lane } = range;
    const settings = renderSettings(media, { params, palettes, lane, time, step: step ?? 0, frame: Math.max(0, frame - range.start), full });
    return renderer.render(range.look.passes, uploaded, settings);
  };
  const { main, outgoing } = plan;
  if (outgoing) run(outgoing, image);
  const report = run(main, outgoing ? null : image);
  let shown = laneKey(main.lane, main.look.final);
  if (outgoing && main.transition) {
    const blend = transitionPass(main.transition.transition, laneKey(outgoing.lane, outgoing.look.final), shown, plan.progress);
    renderer.render([blend], null, renderSettings(media, { params: {}, palettes: {}, lane: "", time, step: 0, frame: 0, full }));
    shown = blend.id;
  }
  renderer.retain(outgoing ? [main.lane, outgoing.lane] : [main.lane]);
  renderer.present(shown);
  return { report, shown };
}
