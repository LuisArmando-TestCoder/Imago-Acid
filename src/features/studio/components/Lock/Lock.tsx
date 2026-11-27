import type { JSX, ReactNode } from "react";
import styles from "./Lock.module.scss";

interface Props {
  readonly locked: boolean;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}

/** Disables every control inside while a file is being written: settings are locked for rendering. */
export function Lock({ locked, className, children }: Props): JSX.Element {
  return (
    <fieldset disabled={locked} className={[styles.lock, className].filter(Boolean).join(" ")} data-locked={locked}>
      {children}
    </fieldset>
  );
}
