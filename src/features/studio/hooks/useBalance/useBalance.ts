import { useCallback } from "react";
import type { ParamValue } from "@/engine";
import type { Effect } from "@/effects";
import { balanceKey } from "../../model";
import type { BalanceFor, BalanceMemory, BalanceView, Homeostat, TrialBench } from "../../model";
import { useBalanceSettings, type BalanceControls } from "../useBalanceSettings";
import { useBalanceView } from "../useBalanceView";
import { useHomeostat } from "../useHomeostat";
import { useReference, type ReferenceHandle } from "../useReference";
import type { Studio } from "../useStudio";
import { useTrialBench } from "../useTrialBench";

export interface Balance {
  readonly homeostat: Homeostat;
  readonly view: BalanceView;
  readonly controls: BalanceControls;
  readonly reference: ReferenceHandle;
  /** Sets a param for the user; a regulated one becomes theirs. */
  readonly changeParam: (id: string, value: ParamValue) => void;
  /** For locking ranges before a render: the trial bench, what was found so far, each effect's set point. */
  readonly bench: TrialBench;
  readonly memory: BalanceMemory;
  readonly balanceFor: BalanceFor;
}

/** Everything about fitting the output to a reference: settings, the reference, the homeostat. */
export function useBalance({ effect, media, params, setParam, timeline }: Studio): Balance {
  const controls = useBalanceSettings(effect);
  const reference = useReference(effect);
  const bench = useTrialBench();
  const { settings, takeOver, settingsFor } = controls;
  const key = balanceKey(timeline.segment.id, effect.id);
  const situation = { bench, effect, media, reference: reference.reference, user: params, settings, key };
  const { homeostat, store, memory } = useHomeostat(situation);
  const view = useBalanceView(store, homeostat);
  const { referenceFor } = reference;

  const changeParam = useCallback(
    (id: string, value: ParamValue) => {
      setParam(id, value);
      takeOver(id);
    },
    [setParam, takeOver],
  );
  const balanceFor = useCallback(
    async (other: Effect) => ({ reference: await referenceFor(other), settings: settingsFor(other.id) }),
    [referenceFor, settingsFor],
  );

  return { homeostat, view, controls, reference, changeParam, bench, memory, balanceFor };
}
