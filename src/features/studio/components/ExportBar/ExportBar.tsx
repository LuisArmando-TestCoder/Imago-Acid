import type { JSX } from "react";
import type { ExportFormat, LoadedMedia } from "@/media";
import type { ExportStatus, FrameRate, Phase } from "../../model";
import { FilePicker } from "../FilePicker";
import { ExportActions } from "./ExportActions";
import { MediaMeta } from "./MediaMeta";
import styles from "./ExportBar.module.scss";

interface Props {
  readonly media: LoadedMedia | null;
  readonly phase: Phase;
  readonly status: ExportStatus;
  readonly loading: boolean;
  readonly suggestedRate: FrameRate;
  readonly onExport: (format: ExportFormat, rate: FrameRate) => void;
  readonly onCancel: () => void;
  readonly onFile: (file: File) => void;
}

export function ExportBar({ media, phase, status, loading, suggestedRate, onExport, onCancel, onFile }: Props): JSX.Element {
  return (
    <footer className={styles.bar}>
      <MediaMeta media={media} />
      {media && <FilePicker label={loading ? "Decoding…" : "Replace"} onFile={onFile} disabled={loading || status.kind === "working"} />}
      {media && <ExportActions media={media} phase={phase} status={status} suggestedRate={suggestedRate} onExport={onExport} onCancel={onCancel} />}
    </footer>
  );
}
