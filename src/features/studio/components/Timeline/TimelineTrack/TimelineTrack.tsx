import type { CSSProperties, JSX } from "react";
import { findEffect } from "@/effects";
import type { LoadedMotion, PlayerState } from "@/media";
import type { TimelineHandle } from "../../../hooks";
import { segmentEnd } from "../../../model";
import { CutHandle } from "../CutHandle";
import { TrackRange } from "../TrackRange";
import styles from "./TimelineTrack.module.scss";

interface Props {
  readonly media: LoadedMotion;
  readonly playhead: PlayerState;
  readonly timeline: TimelineHandle;
}

/** The clip as a strip of ranges, a scrubber over it, and a handle on every cut. */
export function TimelineTrack({ media, playhead, timeline }: Props): JSX.Element {
  const { frameCount, segments } = timeline.timeline;
  const at = (frame: number): string => `${(frame / frameCount) * 100}%`;
  const playheadStyle = { "--at": `${((playhead.frame + 0.5) / frameCount) * 100}%` } as CSSProperties;
  return (
    <div className={styles.track}>
      {segments.map((segment, index) => (
        <TrackRange
          key={segment.id}
          left={at(segment.start)}
          width={at(segmentEnd(timeline.timeline, index) - segment.start)}
          anchor={at(segment.anchor - segment.start + 0.5)}
          relativeTo={segmentEnd(timeline.timeline, index) - segment.start}
          label={findEffect(segment.effectId).name}
          current={index === timeline.index}
        />
      ))}
      <input
        className={styles.scrub}
        type="range"
        min={0}
        max={frameCount - 1}
        step={1}
        value={playhead.frame}
        aria-label="Frame"
        onChange={(event) => media.player.seek(Number(event.target.value))}
      />
      <span className={styles.playhead} style={playheadStyle} aria-hidden />
      {segments.slice(1).map((segment, k) => (
        <CutHandle key={segment.id} index={k + 1} frame={segment.start} frameCount={frameCount} onMove={timeline.moveCut} />
      ))}
    </div>
  );
}
