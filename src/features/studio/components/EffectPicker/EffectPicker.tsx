import type { JSX } from "react";
import type { Effect } from "@/effects";
import { padIndex } from "../../model";
import { SectionTitle } from "../SectionTitle";
import styles from "./EffectPicker.module.scss";

interface Props {
  readonly effects: readonly Effect[];
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
}

export function EffectPicker({ effects, activeId, onSelect }: Props): JSX.Element {
  return (
    <section className={styles.picker} aria-labelledby="effect-title">
      <SectionTitle id="effect-title" index="01" title="Effect" />
      <ul className={styles.list}>
        {effects.map((effect, index) => (
          <li key={effect.id}>
            <button
              type="button"
              className={styles.item}
              aria-pressed={effect.id === activeId}
              onClick={() => onSelect(effect.id)}
            >
              <span className={styles.index}>{padIndex(index)}</span>
              <span className={styles.name}>{effect.name}</span>
              <span className={styles.tagline}>{effect.tagline}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
