import type { CSSProperties, JSX } from "react";
import { formatFit, type BalancePhase } from "../../../model";
import styles from "./FitMeter.module.scss";

interface Props {
  readonly fit: number | null;
  readonly phase: BalancePhase;
}

/** How closely the output's colours fit the reference right now. */
export function FitMeter({ fit, phase }: Props): JSX.Element {
  const fill = { "--fit": fit ?? 0 } as CSSProperties;
  return (
    <div className={styles.meter} data-phase={phase}>
      <span className={styles.caption}>Colour fit</span>
      <output className={styles.value} aria-label="Colour fit to the reference">
        {formatFit(fit)}
      </output>
      <span className={styles.bar} style={fill} aria-hidden />
    </div>
  );
}
