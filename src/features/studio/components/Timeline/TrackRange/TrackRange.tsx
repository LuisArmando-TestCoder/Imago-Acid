import type { CSSProperties, JSX } from "react";
import styles from "./TrackRange.module.scss";

interface Props {
  readonly left: string;
  readonly width: string;
  /** Where the range's chosen frame sits, as a share of the whole track. */
  readonly anchor: string;
  /** The range's length in frames (to place the anchor inside it). */
  readonly relativeTo: number;
  readonly label: string;
  readonly current: boolean;
}

/** One range on the track: its effect, and a mark on the frame it was tuned on. */
export function TrackRange({ left, width, anchor, relativeTo, label, current }: Props): JSX.Element {
  const box = { left, width } as CSSProperties;
  const mark = { left: `calc(${anchor} * ${100 / Math.max(1, relativeTo / 100)} / 100)` } as CSSProperties;
  return (
    <div className={styles.range} style={box} data-current={current}>
      <span className={styles.label}>{label}</span>
      <span className={styles.anchor} style={mark} title="Tuned on this frame" aria-hidden />
    </div>
  );
}
