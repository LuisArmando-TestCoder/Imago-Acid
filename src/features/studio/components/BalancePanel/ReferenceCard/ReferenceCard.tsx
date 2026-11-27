/* eslint-disable @next/next/no-img-element -- a blob: or public/ thumbnail; next/image adds nothing in a static export */
import type { JSX } from "react";
import type { Reference } from "../../../model";
import { FilePicker } from "../../FilePicker";
import styles from "./ReferenceCard.module.scss";

interface Props {
  readonly reference: Reference | null;
  readonly onChoose: (file: File) => void;
  readonly onRestore: () => void;
}

/** The set point: the image whose colours the output is steered toward. */
export function ReferenceCard({ reference, onChoose, onRestore }: Props): JSX.Element {
  return (
    <div className={styles.card}>
      <div className={styles.thumb}>
        {reference ? <img src={reference.url} alt="Reference image" /> : <span>none</span>}
      </div>
      <div className={styles.body}>
        <span className={styles.caption}>Reference</span>
        <span className={styles.name}>{reference?.name ?? "Add an image to aim at"}</span>
        <div className={styles.actions}>
          <FilePicker variant="small" label={reference ? "Change" : "Choose"} accept="image/*" onFile={onChoose} />
          {reference?.custom && (
            <button type="button" className={styles.restore} onClick={onRestore}>
              Default
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
