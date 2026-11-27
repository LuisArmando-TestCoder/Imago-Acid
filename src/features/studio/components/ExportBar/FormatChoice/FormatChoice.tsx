import type { JSX } from "react";
import styles from "./FormatChoice.module.scss";

export interface Choice<Value extends string | number> {
  readonly value: Value;
  readonly label: string;
}

interface Props<Value extends string | number> {
  readonly choices: readonly Choice<Value>[];
  readonly value: Value;
  readonly label: string;
  readonly onChange: (value: Value) => void;
}

/** A small segmented radio group: file format, frame rate. */
export function FormatChoice<Value extends string | number>({ choices, value, label, onChange }: Props<Value>): JSX.Element {
  return (
    <div className={styles.formats} role="radiogroup" aria-label={label}>
      {choices.map((choice) => (
        <button
          key={choice.value}
          type="button"
          role="radio"
          aria-checked={choice.value === value}
          className={styles.format}
          onClick={() => onChange(choice.value)}
        >
          {choice.label}
        </button>
      ))}
    </div>
  );
}
