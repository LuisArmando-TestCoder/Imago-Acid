import type { CSSProperties, JSX } from "react";
import type { RangeParam } from "@/effects";
import { fillPercent, formatParam } from "../../../model";
import { AutoChip, type Steer } from "../AutoChip";
import styles from "./RangeControl.module.scss";

interface Props {
  readonly param: RangeParam;
  readonly value: number;
  readonly onChange: (value: number) => void;
  /** Present on params the homeostat can steer. */
  readonly steer?: Steer;
}

export function RangeControl({ param, value, onChange, steer }: Props): JSX.Element {
  const fill = { "--fill": fillPercent(value, param.min, param.max) } as CSSProperties;
  const inputId = `param-${param.id}`;
  return (
    <div className={styles.control} data-auto={steer?.auto ?? false}>
      <div className={styles.head}>
        <label className={styles.label} htmlFor={inputId}>
          {param.label}
        </label>
        {steer && <AutoChip {...steer} label={param.label} />}
        <output className={styles.value} htmlFor={inputId}>
          {formatParam(value, param.step)}
        </output>
      </div>
      <input
        id={inputId}
        className={styles.input}
        type="range"
        min={param.min}
        max={param.max}
        step={param.step}
        value={value}
        style={fill}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}
