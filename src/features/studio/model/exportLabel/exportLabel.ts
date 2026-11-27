import type { ExportStatus } from "../types";

/** What the export button says: the action, or how far the job has got. */
export function exportLabel(status: ExportStatus, isMotion: boolean): string {
  if (status.kind !== "working") return isMotion ? "Render" : "Export";
  if (status.stage === "locking") return `Locking range ${status.done + 1}/${status.total}`;
  return isMotion ? `Rendering ${status.done}/${status.total}` : "Encoding";
}
