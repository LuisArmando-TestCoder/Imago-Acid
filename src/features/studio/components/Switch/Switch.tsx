import type { JSX } from "react";
import styles from "./Switch.module.scss";

interface Props {
  readonly label: string;
  readonly on: boolean;
  readonly onChange: (on: boolean) => void;
}

export function Switch({ label, on, onChange }: Props): JSX.Element {
  return (
    <button type="button" role="switch" aria-checked={on} className={styles.switch} onClick={() => onChange(!on)}>
      <span className={styles.track} aria-hidden>
        <span className={styles.knob} />
      </span>
      <span className={styles.label}>{label}</span>
      <span className={styles.state}>{on ? "on" : "off"}</span>
    </button>
  );
}
