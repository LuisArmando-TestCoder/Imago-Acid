import type { CSSProperties, JSX } from "react";
import type { PassReport } from "@/engine";
import { formatMs, padIndex, THUMB_WIDTH, type EntryState } from "../../../model";
import styles from "./PassLogEntry.module.scss";

interface Props {
  readonly entry: PassReport;
  readonly index: number;
  readonly state: EntryState;
  readonly aspect: number;
  readonly thumbRef: (canvas: HTMLCanvasElement | null) => void;
}

export function PassLogEntry({ entry, index, state, aspect, thumbRef }: Props): JSX.Element {
  const delay = { "--delay": `${index * 22}ms` } as CSSProperties;
  return (
    <li className={styles.entry} data-state={state} style={delay}>
      <span className={styles.index}>{padIndex(index)}</span>
      <canvas
        ref={thumbRef}
        className={styles.thumb}
        width={THUMB_WIDTH}
        height={Math.max(1, Math.round(THUMB_WIDTH / aspect))}
      />
      <span className={styles.label}>{entry.label}</span>
      <span className={styles.ms}>{state === "pending" ? "—" : formatMs(entry.ms)}</span>
    </li>
  );
}
