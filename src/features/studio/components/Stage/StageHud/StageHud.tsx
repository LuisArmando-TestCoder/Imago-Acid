import type { CSSProperties, JSX } from "react";
import type { Size } from "@/engine";
import { formatMs, hudCounter, hudMs, hudProgress, type Reveal } from "../../../model";
import styles from "./StageHud.module.scss";

interface Props {
  readonly reveal: Reveal;
  readonly size: Size;
  readonly liveMs: number;
  readonly effectName: string;
  /** Shown instead of the effect while a file is being rendered. */
  readonly busy: string | null;
}

export function StageHud({ reveal, size, liveMs, effectName, busy }: Props): JSX.Element {
  const live = reveal.phase === "live";
  const entry = reveal.entries[reveal.active];
  const progress = { "--progress": hudProgress(reveal) } as CSSProperties;
  return (
    <div className={styles.hud} data-live={live}>
      <div className={styles.status}>
        <span className={styles.counter}>{busy ?? hudCounter(reveal, effectName)}</span>
        {!live && (
          <span key={entry?.id ?? "boot"} className={styles.passName}>
            {entry?.label ?? "compiling shaders"}
          </span>
        )}
      </div>
      <div className={styles.meta}>
        <span>
          {size.width} × {size.height}
        </span>
        <span>{formatMs(hudMs(reveal, liveMs))}</span>
      </div>
      <div className={styles.progress} style={progress} />
    </div>
  );
}
