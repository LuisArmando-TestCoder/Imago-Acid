import { fitScore, rearm, regulate, startRegulator } from "@/balance";
import type { Effect } from "@/effects";
import type { LoadedMedia } from "@/media";
import { STILL_TRIALS, VIDEO_TRIALS } from "../constants";
import { createEvaluate } from "../createEvaluate";
import { dimensionsFor } from "../dimensionsFor";
import { drawTrialFrame } from "../drawTrialFrame";
import { trialSettings } from "../trialSettings";
import type { BalanceMemory, BalanceSettings, BalanceStore, BalanceView, Conditions, Homeostat, Reference, TrialBench } from "../types";

export interface HomeostatConfig {
  readonly bench: TrialBench;
  readonly effect: Effect;
  readonly media: LoadedMedia;
  readonly reference: Reference;
  readonly user: Conditions["params"];
  readonly settings: BalanceSettings;
  readonly memory: BalanceMemory;
  /** Where in `memory` this homeostat keeps what it finds (see balanceKey). */
  readonly key: string;
  readonly store: BalanceStore;
}

/**
 * Per-frame colour homeostasis. Each call to balance() senses the frame on show through a small
 * trial render, tries a few nearby configurations, keeps whichever brings the output's colours
 * closer to the reference, and returns what to render the frame with. Once nothing improves it
 * holds still, until the frame, the reference or the user's settings disturb the balance.
 */
export function createHomeostat(config: HomeostatConfig): Homeostat {
  const { bench, effect, media, reference, user, settings, memory, key, store } = config;
  const dimensions = dimensionsFor(effect.params, user, settings);
  const evaluate = createEvaluate(config);
  const remembered = memory.recall(key);
  const fresh = startRegulator(dimensions, { ...user, ...remembered });
  let state = remembered ? rearm(fresh, dimensions) : fresh;
  let conditions: Conditions = { params: { ...user, ...state.values }, palettes: reference.palettes };
  let drawn = -1;

  const view = (): BalanceView => ({
    phase: state.settled ? "settled" : "seeking",
    fit: Number.isFinite(state.error) ? fitScore(state.error) : null,
    values: state.values,
  });
  const homeostat: Homeostat = {
    balance: () => {
      if (dimensions.length === 0) return conditions;
      const shown = media.kind === "motion" ? media.player.version() : 0;
      if (shown !== drawn) drawTrialFrame(bench.frame(), media, trialSettings(media, conditions).full);
      drawn = shown;
      const held = state.values;
      const moving = media.kind === "motion" && media.player.state().playing;
      state = regulate(state, dimensions, evaluate, moving ? VIDEO_TRIALS : STILL_TRIALS);
      if (state.values !== held) conditions = { ...conditions, params: { ...user, ...state.values } };
      memory.remember(key, state.values);
      store.publish(homeostat, view());
      return conditions;
    },
    conditions: () => conditions,
    seeking: () => !state.settled,
    view,
  };
  return homeostat;
}
