import { TICKS_PER_SECOND } from "@/engine";
import { MAX_CONTINUOUS_GAP } from "../constants";
import type { LaneClock } from "../types";

/**
 * Time as each lane last saw it. `advance` gives the ticks (1/60 s) since that lane's last frame,
 * or null when time jumped (a seek, a loop, a first frame): the lane's memory must start over.
 */
export function createLaneClock(): LaneClock {
  const seen = new Map<string, number>();
  return {
    advance: (lane, time) => {
      const last = seen.get(lane);
      seen.set(lane, time);
      if (last === undefined || time < last - 1e-6 || time - last > MAX_CONTINUOUS_GAP) return null;
      return (time - last) * TICKS_PER_SECOND;
    },
    forget: () => seen.clear(),
  };
}
