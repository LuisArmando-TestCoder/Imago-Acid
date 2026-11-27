import type { ChangeEvent, JSX } from "react";
import styles from "./FilePicker.module.scss";

interface Props {
  readonly label: string;
  readonly onFile: (file: File) => void;
  readonly disabled?: boolean;
  readonly variant?: "solid" | "ghost" | "small";
  readonly accept?: string;
}

export function FilePicker({ label, onFile, disabled = false, variant = "ghost", accept = "image/*,video/*,.mov,.gif,.mkv" }: Props): JSX.Element {
  const pick = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    if (file) onFile(file);
    event.target.value = "";
  };
  return (
    <label className={styles.picker} data-variant={variant} aria-disabled={disabled}>
      <input type="file" accept={accept} onChange={pick} disabled={disabled} className={styles.input} />
      {label}
    </label>
  );
}
