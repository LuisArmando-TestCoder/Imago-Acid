import type { LoadedMotion } from "@/media";
import { lockSegment } from "../lockSegment";
import { rangeLook } from "../rangeLook";
import type { BalanceFor, BalanceMemory, RangeLook, Timeline, TrialBench } from "../types";

export interface LockJob {
  readonly timeline: Timeline;
  readonly media: LoadedMotion;
  readonly bench: TrialBench;
  readonly balanceFor: BalanceFor;
  readonly memory: BalanceMemory;
  readonly signal: AbortSignal;
  /** Called as each range starts locking. */
  readonly onRange: (index: number) => void;
}

/**
 * Fixes what every range will be rendered with. Where the homeostat is on, it settles once more
 * on the range's chosen frame (resuming from what it found while you edited) and that result is
 * kept for every frame of the range: rendering is then exact and repeatable, not re-balanced.
 * Motion layers and transitions come along as they are.
 */
export async function lockTimeline(job: LockJob): Promise<readonly RangeLook[]> {
  const ranges: RangeLook[] = [];
  for (const [index, segment] of job.timeline.segments.entries()) {
    job.onRange(index);
    ranges.push(rangeLook(segment, job.media, await lockSegment(job, segment)));
  }
  return ranges;
}
