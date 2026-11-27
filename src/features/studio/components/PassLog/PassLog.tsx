import type { JSX } from "react";
import { entryState, formatMs, type Reveal, type ThumbRegistry } from "../../model";
import { useFollow } from "../../hooks/useFollow";
import { SectionTitle } from "../SectionTitle";
import { PassLogEntry } from "./PassLogEntry";
import styles from "./PassLog.module.scss";

interface Props {
  readonly reveal: Reveal;
  readonly aspect: number;
  readonly thumbs: ThumbRegistry;
}

export function PassLog({ reveal, aspect, thumbs }: Props): JSX.Element {
  const { entries, active, phase, totalMs } = reveal;
  const landed = phase === "live" ? entries.length : active + 1;
  const list = useFollow<HTMLOListElement>(active);
  return (
    <section className={styles.log} aria-labelledby="passes-title">
      <SectionTitle id="passes-title" index="04" title="Passes" aside={`${landed}/${entries.length}`} />
      <ol className={styles.list} ref={list}>
        {entries.map((entry, index) => (
          <PassLogEntry
            key={entry.id}
            entry={entry}
            index={index}
            state={entryState(index, active, phase)}
            aspect={aspect}
            thumbRef={thumbs.register(entry.id)}
          />
        ))}
      </ol>
      {entries.length === 0 && <p className={styles.empty}>Every shader pass lands here, one by one.</p>}
      <p className={styles.total}>
        <span>Total</span>
        <span>{entries.length ? formatMs(totalMs) : "—"}</span>
      </p>
    </section>
  );
}
