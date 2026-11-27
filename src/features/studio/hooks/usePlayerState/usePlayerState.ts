import { useSyncExternalStore } from "react";
import type { LoadedMedia, PlayerState } from "@/media";
import { subscribeNever } from "../../model";

const STILL: PlayerState = { frame: 0, playing: false };

/** Which frame is on show and whether it plays. A still is always frame 0. */
export function usePlayerState(media: LoadedMedia | null): PlayerState {
  const player = media?.kind === "motion" ? media.player : null;
  const read = player ? player.state : () => STILL;
  return useSyncExternalStore(player ? player.subscribe : subscribeNever, read, read);
}
