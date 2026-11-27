import { useSyncExternalStore } from "react";
import type { Meter } from "../../model";

export function useMeter(meter: Meter): number {
  return useSyncExternalStore(meter.subscribe, meter.getSnapshot, () => 0);
}
