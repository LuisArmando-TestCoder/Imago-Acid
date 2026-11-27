import type { JSX } from "react";
import type { ParamValue, ParamValues } from "@/engine";
import type { ParamGroup } from "../../../model";
import { ParamControl } from "../ParamControl";
import styles from "./ParamGroupSection.module.scss";

interface Props {
  readonly group: ParamGroup;
  readonly open: boolean;
  readonly values: ParamValues;
  /** Ids of regulated params the user holds. */
  readonly manual: readonly string[];
  readonly onChange: (id: string, value: ParamValue) => void;
  readonly onToggleAuto: (id: string) => void;
}

/** One collapsible group of controls, with how many of them the homeostat is steering. */
export function ParamGroupSection({ group, open, values, manual, onChange, onToggleAuto }: Props): JSX.Element {
  const steered = group.params.filter((param) => param.regulated && !manual.includes(param.id)).length;
  return (
    <details className={styles.group} open={open}>
      <summary className={styles.summary}>
        <span className={styles.name}>{group.name}</span>
        {steered > 0 && <span className={styles.steered}>{steered} auto</span>}
        <span className={styles.count}>{group.params.length}</span>
      </summary>
      <div className={styles.list}>
        {group.params.map((param) => (
          <ParamControl
            key={param.id}
            param={param}
            value={values[param.id]}
            onChange={onChange}
            {...(param.regulated
              ? { steer: { auto: !manual.includes(param.id), onToggle: () => onToggleAuto(param.id) } }
              : {})}
          />
        ))}
      </div>
    </details>
  );
}
