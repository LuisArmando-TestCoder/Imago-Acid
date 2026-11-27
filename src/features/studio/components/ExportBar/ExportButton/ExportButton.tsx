import type { CSSProperties, JSX } from "react";
import { exportLabel, type ExportStatus } from "../../../model";
import styles from "./ExportButton.module.scss";

interface Props {
  readonly status: ExportStatus;
  readonly disabled: boolean;
  readonly isMotion: boolean;
  readonly onClick: () => void;
}

export function ExportButton({ status, disabled, isMotion, onClick }: Props): JSX.Element {
  const working = status.kind === "working";
  const progress = { "--progress": working ? status.progress : 0 } as CSSProperties;
  return (
    <button type="button" className={styles.button} disabled={disabled || working} data-working={working} onClick={onClick} style={progress}>
      <span className={styles.fill} aria-hidden />
      <span className={styles.label}>{exportLabel(status, isMotion)}</span>
      <span className={styles.arrow} aria-hidden>
        ↓
      </span>
    </button>
  );
}
