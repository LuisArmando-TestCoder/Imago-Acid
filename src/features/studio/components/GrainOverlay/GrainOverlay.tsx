import type { JSX } from "react";
import styles from "./GrainOverlay.module.scss";

export function GrainOverlay(): JSX.Element {
  return <div className={styles.grain} aria-hidden />;
}
