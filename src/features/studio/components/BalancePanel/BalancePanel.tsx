import type { JSX } from "react";
import type { RangeParam } from "@/effects";
import type { Balance } from "../../hooks";
import { balanceLabel } from "../../model";
import { RangeControl } from "../ParamControls/RangeControl";
import { SectionTitle } from "../SectionTitle";
import { Switch } from "../Switch";
import { FitMeter } from "./FitMeter";
import { ReferenceCard } from "./ReferenceCard";
import styles from "./BalancePanel.module.scss";

interface Props {
  readonly balance: Pick<Balance, "view" | "controls" | "reference">;
  readonly hasMedia: boolean;
}

const FREEDOM: RangeParam = { kind: "range", group: "", id: "freedom", label: "Freedom", min: 0, max: 1, step: 0.05, initial: 0.5 };

/** The homeostat: what it aims at, how well the output fits, and how much room it has to move. */
export function BalancePanel({ balance, hasMedia }: Props): JSX.Element {
  const { view, controls, reference } = balance;
  const { settings } = controls;
  return (
    <section className={styles.panel} aria-labelledby="balance-title" data-balance={view.phase}>
      <SectionTitle
        id="balance-title"
        index="03"
        title="Balance"
        aside={<span className={styles.phase}>{balanceLabel(view.phase, hasMedia)}</span>}
      />
      <ReferenceCard reference={reference.reference} onChoose={reference.choose} onRestore={reference.restore} />
      {reference.error && (
        <p className={styles.error} role="alert">
          {reference.error}
        </p>
      )}
      <FitMeter fit={view.fit} phase={view.phase} />
      <Switch label="Homeostat" on={settings.enabled} onChange={controls.setEnabled} />
      <RangeControl param={FREEDOM} value={settings.freedom} onChange={controls.setFreedom} />
    </section>
  );
}
