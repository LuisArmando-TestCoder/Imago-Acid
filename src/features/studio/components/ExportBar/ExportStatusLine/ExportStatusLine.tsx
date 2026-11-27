import type { JSX } from "react";
import { formatBytes, type ExportStatus } from "../../../model";
import styles from "./ExportStatusLine.module.scss";

export function ExportStatusLine({ status }: { readonly status: ExportStatus }): JSX.Element | null {
  if (status.kind === "done") {
    return (
      <p className={styles.line} data-kind="done">
        Saved {status.fileName} · {formatBytes(status.bytes)}
      </p>
    );
  }
  if (status.kind === "cancelled") {
    return <p className={styles.line}>Render cancelled</p>;
  }
  if (status.kind === "error") {
    return (
      <p className={styles.line} data-kind="error" role="alert">
        {status.message}
      </p>
    );
  }
  return null;
}
