import { useMemo } from "react";
import { createScene, type BalanceMemory, type Scene } from "../../model";
import type { Studio } from "../useStudio";

/** What the preview draws from, rebuilt only when the timeline, the media or the range changes. */
export function useScene({ timeline, media }: Studio, memory: BalanceMemory): Scene {
  const { timeline: ranges, index } = timeline;
  return useMemo(() => createScene({ timeline: ranges, media, index, memory }), [ranges, media, index, memory]);
}
