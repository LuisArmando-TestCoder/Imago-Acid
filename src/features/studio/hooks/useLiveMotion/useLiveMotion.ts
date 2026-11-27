import { useEffect } from "react";
import { startMotionLoop } from "../../model";
import type { LiveOptions } from "../liveOptions";
import { useLatest } from "../useLatest";

/** Runs the clip live loop (see startMotionLoop) while the studio is live and not rendering a file. */
export function useLiveMotion({ renderer, media, scene, homeostat, phase, locked, entries, thumbs, meter }: LiveOptions): void {
  const homeostatRef = useLatest(homeostat);
  useEffect(() => {
    if (phase !== "live" || locked || !renderer || media?.kind !== "motion") return undefined;
    return startMotionLoop({ renderer, media, scene, homeostat: () => homeostatRef.current, entries, thumbs, meter });
  }, [renderer, media, scene, phase, locked, entries, thumbs, meter, homeostatRef]);
}
