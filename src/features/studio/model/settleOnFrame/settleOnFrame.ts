import type { Effect } from "@/effects";
import type { LoadedImage } from "@/media";
import { LOCK_MAX_STEPS, LOCK_YIELD_EVERY } from "../constants";
import { createBalanceStore } from "../createBalanceStore";
import { createHomeostat, type HomeostatConfig } from "../createHomeostat";
import type { Conditions } from "../types";

type Settle = Omit<HomeostatConfig, "media" | "store" | "effect"> & {
  readonly effect: Effect;
  readonly frame: LoadedImage;
  readonly signal: AbortSignal;
};

/** Lets the homeostat run on one still frame until it settles (bounded), and returns what it found. */
export async function settleOnFrame({ frame, signal, ...config }: Settle): Promise<Conditions> {
  const homeostat = createHomeostat({ ...config, media: frame, store: createBalanceStore(Infinity) });
  for (let step = 0; step < LOCK_MAX_STEPS && homeostat.seeking(); step++) {
    homeostat.balance();
    if (step % LOCK_YIELD_EVERY === LOCK_YIELD_EVERY - 1) await new Promise((resolve) => setTimeout(resolve, 0));
    signal.throwIfAborted();
  }
  return homeostat.conditions();
}
