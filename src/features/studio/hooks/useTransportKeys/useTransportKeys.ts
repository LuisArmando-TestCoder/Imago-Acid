import { useEffect } from "react";
import type { LoadedMedia } from "@/media";
import { ownsKey, transportCommand } from "../../model";
import type { TimelineHandle } from "../useTimeline";

/** Keyboard transport for clips (see transportCommand); off while a file is being written. */
export function useTransportKeys(media: LoadedMedia | null, timeline: TimelineHandle, locked: boolean): void {
  const { split } = timeline;
  useEffect(() => {
    if (media?.kind !== "motion" || locked) return undefined;
    const { player, times } = media;
    const run = {
      play: () => player.play(),
      pause: () => player.pause(),
      cut: split,
      seek: (frame: number) => player.seek(frame),
    };
    const onKey = (event: KeyboardEvent): void => {
      if (event.metaKey || event.ctrlKey || event.altKey || ownsKey(event.target, event.key)) return;
      const command = transportCommand(event, player.state(), times.length - 1);
      if (!command) return;
      event.preventDefault();
      if (command.kind === "seek") run.seek(command.frame);
      else run[command.kind]();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [media, split, locked]);
}
