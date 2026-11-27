import { isMotionContainer, type ExportFormat, type LoadedMedia } from "@/media";
import { exportMotion, type MotionExport } from "../exportMotion";
import { exportStill } from "../exportStill";
import type { ExportResult } from "../types";

export interface ExportJob extends Omit<MotionExport, "media" | "container"> {
  readonly media: LoadedMedia;
  readonly format: ExportFormat;
  /** For a still: the key of the picture on stage. */
  readonly shown: string;
}

/** A still exports the picture on stage as an image; a clip is rendered into a video or a GIF. */
export function startExport({ media, format, shown, ...job }: ExportJob): Promise<ExportResult> {
  const motion = isMotionContainer(format);
  if (media.kind === "image" && !motion) return exportStill(job.renderer, shown, format);
  if (media.kind === "motion" && motion) return exportMotion({ ...job, media, container: format });
  return Promise.reject(new Error(`A ${media.kind === "image" ? "still" : "clip"} cannot be saved as ${format.toUpperCase()}`));
}
