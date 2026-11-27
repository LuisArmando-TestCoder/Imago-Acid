import type { JSX } from "react";
import type { LoadedMotion, PlayerState } from "@/media";
import { formatFrame, formatTimecode } from "../../../model";
import styles from "./Transport.module.scss";

interface Props {
  readonly media: LoadedMotion;
  readonly playhead: PlayerState;
}

export function Transport({ media, playhead }: Props): JSX.Element {
  const { player, times } = media;
  const { frame, playing } = playhead;
  const last = times.length - 1;
  return (
    <div className={styles.transport}>
      <button type="button" className={styles.step} aria-label="Previous frame" onClick={() => player.seek(frame - 1)} disabled={frame <= 0}>
        ‹
      </button>
      <button
        type="button"
        className={styles.play}
        aria-label={playing ? "Pause" : "Play"}
        data-playing={playing}
        onClick={() => (playing ? player.pause() : player.play())}
      >
        <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
      </button>
      <button type="button" className={styles.step} aria-label="Next frame" onClick={() => player.seek(frame + 1)} disabled={frame >= last}>
        ›
      </button>
      <p className={styles.readout} aria-live="off">
        <span className={styles.frame} data-testid="frame-readout">
          {formatFrame(frame)}
          <small> / {formatFrame(last)}</small>
        </span>
        <span className={styles.time}>{formatTimecode(times[frame] ?? 0)}</span>
      </p>
    </div>
  );
}
