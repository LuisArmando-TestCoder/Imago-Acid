import type { Renderer } from "@/engine";
import type { LoadedMotion, MotionContainer } from "@/media";
import { LOCK_SHARE } from "../constants";
import { lockTimeline } from "../lockTimeline";
import { renderMotion } from "../renderMotion";
import type { BalanceFor, BalanceMemory, ExportResult, ExportStatus, FrameRate, Timeline, TrialBench } from "../types";

export interface MotionExport {
  readonly renderer: Renderer;
  readonly media: LoadedMotion;
  readonly timeline: Timeline;
  readonly bench: TrialBench;
  readonly balanceFor: BalanceFor;
  readonly memory: BalanceMemory;
  readonly container: MotionContainer;
  readonly rate: FrameRate;
  readonly signal: AbortSignal;
  readonly onStatus: (status: ExportStatus) => void;
}

/** Locks every range's settings, then renders the clip frame by frame into the chosen container. */
export async function exportMotion(job: MotionExport): Promise<ExportResult> {
  const { renderer, media, container, rate, signal, onStatus } = job;
  const ranges = job.timeline.segments.length;
  const locking = (done: number): ExportStatus => ({ kind: "working", stage: "locking", done, total: ranges, progress: (LOCK_SHARE * done) / ranges });
  const rendering = (done: number, total: number): ExportStatus => ({
    kind: "working",
    stage: "rendering",
    done,
    total,
    progress: LOCK_SHARE + ((1 - LOCK_SHARE) * done) / total,
  });
  const locked = await lockTimeline({ ...job, onRange: (index) => onStatus(locking(index)) });
  onStatus(rendering(0, 1));
  const onFrame = (done: number, total: number): void => onStatus(rendering(done, total));
  const blob = await renderMotion({ renderer, media, ranges: locked, container, rate, signal, onFrame });
  return { blob, extension: container };
}
