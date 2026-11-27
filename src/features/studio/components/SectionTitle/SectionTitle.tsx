import type { JSX, ReactNode } from "react";
import styles from "./SectionTitle.module.scss";

interface Props {
  readonly index: string;
  readonly title: string;
  readonly id: string;
  readonly aside?: ReactNode;
}

export function SectionTitle({ index, title, id, aside }: Props): JSX.Element {
  return (
    <h2 className={styles.title} id={id}>
      <span className={styles.index}>{index}</span>
      <span>{title}</span>
      {aside !== undefined && <span className={styles.aside}>{aside}</span>}
    </h2>
  );
}
