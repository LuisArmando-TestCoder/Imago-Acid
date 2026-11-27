import type { JSX } from "react";
import type { SelectParam } from "@/effects";
import { AutoChip, type Steer } from "../AutoChip";
import styles from "./ChoiceControl.module.scss";

interface Props {
  readonly param: SelectParam;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Present on params the homeostat can steer. */
  readonly steer?: Steer;
}

export function ChoiceControl({ param, value, onChange, steer }: Props): JSX.Element {
  return (
    <div className={styles.control} data-auto={steer?.auto ?? false}>
      <div className={styles.head}>
        <span className={styles.label} id={`param-${param.id}`}>
          {param.label}
        </span>
        {steer && <AutoChip {...steer} label={param.label} />}
      </div>
      <div className={styles.options} role="radiogroup" aria-labelledby={`param-${param.id}`}>
        {param.options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={option.value === value}
            className={styles.option}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
