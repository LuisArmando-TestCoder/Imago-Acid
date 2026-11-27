import type { JSX } from "react";
import { FilePicker } from "../FilePicker";
import styles from "./Dropzone.module.scss";

interface Props {
  readonly onFile: (file: File) => void;
  readonly loading: boolean;
}

export function Dropzone({ onFile, loading }: Props): JSX.Element {
  return (
    <div className={styles.dropzone}>
      <div className={styles.blob} aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <p className={styles.headline}>
        Drop an image,
        <br />
        <em>a GIF or a video.</em>
      </p>
      <p className={styles.formats}>PNG · JPG · WEBP · GIF · MP4 · MOV · WEBM — or paste</p>
      <FilePicker variant="solid" label={loading ? "Decoding…" : "Browse files"} onFile={onFile} disabled={loading} />
    </div>
  );
}
