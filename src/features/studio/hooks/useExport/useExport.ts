import { useCallback, useRef, useState } from "react";
import type { Renderer } from "@/engine";
import { downloadBlob, outputFileName, type ExportFormat } from "@/media";
import { errorMessage, startExport, timelineLabel, type ExportStatus, type FrameRate } from "../../model";
import type { Balance } from "../useBalance";
import type { Studio } from "../useStudio";

export interface Exporter {
  readonly status: ExportStatus;
  /** Settings are frozen while a file is being written. */
  readonly locked: boolean;
  readonly run: (format: ExportFormat, rate: FrameRate) => void;
  readonly cancel: () => void;
}

const IDLE: ExportStatus = { kind: "idle" };

/** Stills: the picture on stage (`shown`). Clips: lock every range, then render the file frame by frame. */
export function useExport(renderer: Renderer | null, studio: Studio, balance: Balance, shown: string): Exporter {
  const { media, timeline } = studio;
  const { bench, memory, balanceFor } = balance;
  const [held, setHeld] = useState<{ media: unknown; status: ExportStatus }>({ media: null, status: IDLE });
  const controller = useRef<AbortController | null>(null);
  const status = held.media === media ? held.status : IDLE;

  const run = useCallback(
    (format: ExportFormat, rate: FrameRate) => {
      if (!renderer || !media) return;
      const setStatus = (next: ExportStatus): void => setHeld({ media, status: next });
      const signal = (controller.current = new AbortController()).signal;
      if (media.kind === "motion") media.player.pause();
      setStatus({ kind: "working", stage: "rendering", done: 0, total: 1, progress: 0 });
      const job = { renderer, media, format, rate, shown, timeline: timeline.timeline, bench, balanceFor, memory, signal };
      startExport({ ...job, onStatus: setStatus }).then(
        ({ blob, extension }) => {
          const fileName = outputFileName(media.name, timelineLabel(timeline.timeline), extension);
          downloadBlob(blob, fileName);
          setStatus({ kind: "done", fileName, bytes: blob.size });
        },
        (reason: unknown) => setStatus(signal.aborted ? { kind: "cancelled" } : { kind: "error", message: errorMessage(reason) }),
      );
    },
    [renderer, media, shown, timeline.timeline, bench, balanceFor, memory],
  );
  const cancel = useCallback(() => controller.current?.abort(), []);

  return { status, locked: status.kind === "working", run, cancel };
}
