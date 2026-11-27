import { BALANCE_PUBLISH_MS } from "../constants";
import type { BalanceRecord, BalanceStore } from "../types";

const EMPTY: BalanceRecord = { owner: null, view: { phase: "off", fit: null, values: {} } };

/**
 * The latest view of whichever homeostat is running, for the interface. Throttled, but a new
 * owner or a change of phase always gets through; an unchanged view never notifies anyone.
 */
export function createBalanceStore(intervalMs = BALANCE_PUBLISH_MS): BalanceStore {
  const listeners = new Set<() => void>();
  let published = EMPTY;
  let lastPublish = -Infinity;
  return {
    publish: (owner, view) => {
      const { view: shown } = published;
      const sameOwner = owner === published.owner;
      if (sameOwner && view.phase === shown.phase && view.values === shown.values && view.fit === shown.fit) return;
      const due = performance.now() - lastPublish >= intervalMs;
      if (sameOwner && view.phase === shown.phase && !due) return;
      lastPublish = performance.now();
      published = { owner, view };
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => published,
  };
}
