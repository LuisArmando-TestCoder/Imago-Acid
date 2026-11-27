import type { CSSProperties, JSX, KeyboardEvent, PointerEvent } from "react";
import { frameAtRatio } from "../../../model";
import styles from "./CutHandle.module.scss";

interface Props {
  /** The range whose start this cut is. */
  readonly index: number;
  readonly frame: number;
  readonly frameCount: number;
  readonly onMove: (index: number, frame: number) => void;
}

/** A cut between two ranges: drag it, or focus it and use ←/→ (Shift: ten frames). */
export function CutHandle({ index, frame, frameCount, onMove }: Props): JSX.Element {
  const style = { "--at": `${(frame / frameCount) * 100}%` } as CSSProperties;
  const drag = (event: PointerEvent<HTMLButtonElement>): void => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const track = event.currentTarget.parentElement?.getBoundingClientRect();
    if (track) onMove(index, frameAtRatio((event.clientX - track.left) / track.width, frameCount, false));
  };
  const nudge = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    onMove(index, frame + step * (event.shiftKey ? 10 : 1));
  };
  return (
    <button
      type="button"
      className={styles.cut}
      style={style}
      aria-label={`Cut at frame ${frame}`}
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={drag}
      onKeyDown={nudge}
    />
  );
}
