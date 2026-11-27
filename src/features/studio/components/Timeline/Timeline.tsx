import type { JSX } from "react";
import type { LoadedMotion, PlayerState } from "@/media";
import type { TimelineHandle } from "../../hooks";
import { Lock } from "../Lock";
import { RangeBar } from "./RangeBar";
import { TimelineTrack } from "./TimelineTrack";
import { Transport } from "./Transport";
import styles from "./Timeline.module.scss";

interface Props {
  readonly media: LoadedMotion;
  readonly playhead: PlayerState;
  readonly timeline: TimelineHandle;
  /** A file is rendering: the timeline is frozen with everything else. */
  readonly locked: boolean;
}

/** Play, stop on any frame, cut the clip into ranges: each range has its own effect and settings. */
export function Timeline({ media, playhead, timeline, locked }: Props): JSX.Element {
  return (
    <Lock locked={locked}>
      <section className={styles.timeline} aria-label="Timeline">
        <Transport media={media} playhead={playhead} />
        <TimelineTrack media={media} playhead={playhead} timeline={timeline} />
        <RangeBar timeline={timeline} />
      </section>
    </Lock>
  );
}
