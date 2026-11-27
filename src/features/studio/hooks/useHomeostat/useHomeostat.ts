import { useMemo, useState } from "react";
import { createBalanceMemory, createBalanceStore, homeostatFor } from "../../model";
import type { BalanceMemory, BalanceStore, Homeostat, Situation } from "../../model";

type Options = Omit<Situation, "memory" | "store">;

/**
 * The homeostat for the studio's present situation. Any change to the media, effect, range,
 * reference, the user's params or the balance settings makes a new one, which resumes from what
 * the last one had found for this range and effect.
 */
export function useHomeostat(options: Options): {
  readonly homeostat: Homeostat;
  readonly store: BalanceStore;
  readonly memory: BalanceMemory;
} {
  const { bench, effect, media, reference, user, settings, key } = options;
  const [store] = useState(() => createBalanceStore());
  const [memory] = useState(createBalanceMemory);
  const homeostat = useMemo(
    () => homeostatFor({ bench, effect, media, reference, user, settings, key, memory, store }),
    [bench, effect, media, reference, user, settings, key, memory, store],
  );
  return { homeostat, store, memory };
}
