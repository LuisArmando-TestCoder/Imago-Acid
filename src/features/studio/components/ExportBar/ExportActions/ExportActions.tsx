import type { JSX } from "react";
import type { ExportFormat, LoadedMedia } from "@/media";
import { useExportChoice } from "../../../hooks";
import type { ExportStatus, FrameRate, Phase } from "../../../model";
import { ExportButton } from "../ExportButton";
import { ExportStatusLine } from "../ExportStatusLine";
import { FormatChoice, type Choice } from "../FormatChoice";
import styles from "./ExportActions.module.scss";

interface Props {
  readonly media: LoadedMedia;
  readonly phase: Phase;
  readonly status: ExportStatus;
  /** The frame rate to offer first: 60 once motion layers or transitions are in use. */
  readonly suggestedRate: FrameRate;
  readonly onExport: (format: ExportFormat, rate: FrameRate) => void;
  readonly onCancel: () => void;
}

const RATES: readonly Choice<FrameRate>[] = [
  { value: "source", label: "src fps" },
  { value: 30, label: "30" },
  { value: 60, label: "60" },
];

/** Format (and frame rate), status, and the button: a still exports, a clip renders (and can be cancelled). */
export function ExportActions({ media, phase, status, suggestedRate, onExport, onCancel }: Props): JSX.Element {
  const isMotion = media.kind === "motion";
  const { formats, format, setFormat, rate, setRate } = useExportChoice(media, suggestedRate);
  const working = status.kind === "working";
  return (
    <div className={styles.actions}>
      <ExportStatusLine status={status} />
      {isMotion && <FormatChoice choices={RATES} value={rate} label="Frame rate" onChange={setRate} />}
      <FormatChoice
        choices={formats.map((value) => ({ value, label: value }))}
        value={format}
        label={isMotion ? "Video format" : "Image format"}
        onChange={setFormat}
      />
      {working && isMotion && (
        <button type="button" className={styles.cancel} onClick={onCancel}>
          Cancel
        </button>
      )}
      <ExportButton status={status} disabled={phase !== "live"} isMotion={isMotion} onClick={() => onExport(format, rate)} />
    </div>
  );
}
