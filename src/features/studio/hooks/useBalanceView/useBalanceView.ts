import { useSyncExternalStore } from "react";
import type { BalanceStore, BalanceView, Homeostat } from "../../model";

/** The current homeostat's view: its published one once it has run, its own starting view before. */
export function useBalanceView(store: BalanceStore, homeostat: Homeostat): BalanceView {
  const published = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return published.owner === homeostat ? published.view : homeostat.view();
}
