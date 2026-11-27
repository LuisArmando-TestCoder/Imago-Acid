import type { JSX } from "react";
import { findEffect } from "@/effects";
import type { TimelineHandle } from "../../../hooks";
import { formatFrame, segmentEnd } from "../../../model";
import styles from "./RangeBar.module.scss";

/** Which range you are editing, and the cut / join actions. */
export function RangeBar({ timeline }: { readonly timeline: TimelineHandle }): JSX.Element {
  const { index, segment, split, join } = timeline;
  const count = timeline.timeline.segments.length;
  const end = segmentEnd(timeline.timeline, index) - 1;
  return (
    <div className={styles.bar}>
      <p className={styles.info} data-testid="range-info">
        Range {index + 1} / {count} · {formatFrame(segment.start)}–{formatFrame(end)} · <em>{findEffect(segment.effectId).name}</em>
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.action} onClick={split} title="Shortcut: C">
          Cut here
        </button>
        <button type="button" className={styles.action} onClick={() => join(index)} disabled={index === 0}>
          Join with previous
        </button>
      </div>
    </div>
  );
}
