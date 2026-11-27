import type { JSX, ReactNode, Ref } from "react";
import type { LoadedMedia } from "@/media";
import type { Reveal } from "../../model";
import { Dropzone } from "../Dropzone";
import { StageHud } from "./StageHud";
import styles from "./Stage.module.scss";

interface Props {
  readonly canvasRef: Ref<HTMLCanvasElement>;
  readonly media: LoadedMedia | null;
  readonly reveal: Reveal;
  readonly liveMs: number;
  readonly effectName: string;
  /** What a running render is doing, shown in the HUD. */
  readonly busy: string | null;
  readonly dragging: boolean;
  readonly loading: boolean;
  readonly error: string | null;
  readonly onFile: (file: File) => void;
  /** Under the picture: the timeline of a clip. */
  readonly footer?: ReactNode;
}

export function Stage({ canvasRef, media, reveal, liveMs, effectName, busy, dragging, loading, error, onFile, footer }: Props): JSX.Element {
  return (
    <section className={styles.stage} aria-label="Preview" data-phase={reveal.phase}>
      <div className={styles.view}>
        <div className={styles.frame}>
          <canvas ref={canvasRef} className={styles.canvas} data-visible={media !== null && reveal.active >= 0} />
          {media && reveal.phase === "revealing" && <span key={reveal.active} className={styles.scan} aria-hidden />}
          {media && <StageHud reveal={reveal} size={media.size} liveMs={liveMs} effectName={effectName} busy={busy} />}
          {!media && <Dropzone onFile={onFile} loading={loading} />}
          {dragging && <p className={styles.dropHint}>Release to load</p>}
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </div>
        <span className={styles.corners} aria-hidden />
      </div>
      {footer}
    </section>
  );
}
