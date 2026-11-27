import type { JSX } from "react";
import type { LoadedMedia } from "@/media";
import { formatDuration, mediaKindLabel } from "../../../model";
import styles from "./MediaMeta.module.scss";

export function MediaMeta({ media }: { readonly media: LoadedMedia | null }): JSX.Element {
  if (!media) return <p className={styles.meta}>No media yet</p>;
  const resolution = media.kind === "motion" ? media.native : media.size;
  const length = media.kind === "motion" ? ` · ${formatDuration(media.duration)} · ${media.times.length} frames` : "";
  return (
    <p className={styles.meta}>
      <span className={styles.name}>{media.name}</span>
      <span className={styles.detail}>
        {mediaKindLabel(media)}
        {length} · {resolution.width}×{resolution.height}
      </span>
    </p>
  );
}
