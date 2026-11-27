import type { BalancePhase, BalanceStore, BalanceView, Conditions, Homeostat } from "../types";

/** A homeostat that leaves the user's settings alone: switched off, or with nothing to aim at. */
export function idleHomeostat(conditions: Conditions, phase: BalancePhase, store: BalanceStore): Homeostat {
  const view: BalanceView = { phase, fit: null, values: {} };
  const homeostat: Homeostat = {
    balance: () => {
      store.publish(homeostat, view);
      return conditions;
    },
    conditions: () => conditions,
    seeking: () => false,
    view: () => view,
  };
  return homeostat;
}
