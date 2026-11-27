import { METER_INTERVAL_MS } from "../constants";
import type { Meter } from "../types";

export function createMeter(intervalMs = METER_INTERVAL_MS): Meter {
  const listeners = new Set<() => void>();
  let published = 0;
  let lastPublish = -Infinity;
  return {
    push: (value) => {
      const now = performance.now();
      if (now - lastPublish < intervalMs) return;
      lastPublish = now;
      published = value;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => published,
  };
}
