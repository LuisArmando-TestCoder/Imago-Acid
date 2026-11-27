import { useState } from "react";
import type { ExportFormat, LoadedMedia } from "@/media";
import type { FrameRate } from "../../model";

const IMAGE_FORMATS: readonly ExportFormat[] = ["webp", "jpeg", "png"];
const MOTION_FORMATS: readonly ExportFormat[] = ["mp4", "mov", "gif"];

export interface ExportChoice {
  readonly formats: readonly ExportFormat[];
  readonly format: ExportFormat;
  readonly setFormat: (format: ExportFormat) => void;
  readonly rate: FrameRate;
  readonly setRate: (rate: FrameRate) => void;
}

/** The format (for the kind of media on stage) and frame rate to export with; the suggestion until the user picks. */
export function useExportChoice(media: LoadedMedia, suggestedRate: FrameRate): ExportChoice {
  const formats = media.kind === "motion" ? MOTION_FORMATS : IMAGE_FORMATS;
  const [chosen, setFormat] = useState<ExportFormat | null>(null);
  const [picked, setRate] = useState<FrameRate | null>(null);
  const format = chosen && formats.includes(chosen) ? chosen : (formats[0] ?? "webp");
  return { formats, format, setFormat, rate: picked ?? suggestedRate, setRate };
}
