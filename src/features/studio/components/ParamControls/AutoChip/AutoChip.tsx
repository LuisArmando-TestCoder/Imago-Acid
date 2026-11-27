import type { JSX } from "react";
import styles from "./AutoChip.module.scss";

export interface Steer {
  /** The homeostat steers this control (true) or the user holds it (false). */
  readonly auto: boolean;
  readonly onToggle: () => void;
}

export function AutoChip({ auto, onToggle, label }: Steer & { readonly label: string }): JSX.Element {
  return (
    <button
      type="button"
      className={styles.chip}
      aria-pressed={auto}
      aria-label={`${label}: steered by the homeostat`}
      title={auto ? "Steered toward the reference. Click to hold it yourself." : "Yours. Click to let the homeostat steer it."}
      onClick={onToggle}
    >
      {auto ? "auto" : "manual"}
    </button>
  );
}
