import { useCallback, useMemo, useState } from "react";
import type { Effect } from "@/effects";
import { DEFAULT_FREEDOM, type BalanceSettings } from "../../model";

export interface BalanceControls {
  readonly settings: BalanceSettings;
  readonly setEnabled: (enabled: boolean) => void;
  readonly setFreedom: (freedom: number) => void;
  /** Hands a regulated param to the user, or back to the homeostat. */
  readonly toggleManual: (id: string) => void;
  /** The user moved a control: if the homeostat was steering it, it is the user's from now on. */
  readonly takeOver: (id: string) => void;
  /** The settings another effect would balance with. */
  readonly settingsFor: (effectId: string) => BalanceSettings;
}

const NONE: readonly string[] = [];

/** On/off, freedom, and which regulated params the user has taken over, per effect. */
export function useBalanceSettings(effect: Effect): BalanceControls {
  const [enabled, setEnabled] = useState(true);
  const [freedom, setFreedom] = useState(DEFAULT_FREEDOM);
  const [manualByEffect, setManualByEffect] = useState<Readonly<Record<string, readonly string[]>>>({});
  const manual = manualByEffect[effect.id] ?? NONE;
  const settings = useMemo(() => ({ enabled, freedom, manual }), [enabled, freedom, manual]);

  const toggleManual = useCallback(
    (id: string) =>
      setManualByEffect((all) => {
        const mine = all[effect.id] ?? NONE;
        return { ...all, [effect.id]: mine.includes(id) ? mine.filter((other) => other !== id) : [...mine, id] };
      }),
    [effect.id],
  );
  const takeOver = useCallback(
    (id: string) => {
      const steered = effect.params.some((param) => param.id === id && param.regulated);
      if (steered && !manual.includes(id)) toggleManual(id);
    },
    [effect.params, manual, toggleManual],
  );
  const settingsFor = useCallback(
    (effectId: string) => ({ enabled, freedom, manual: manualByEffect[effectId] ?? NONE }),
    [enabled, freedom, manualByEffect],
  );

  return { settings, setEnabled, setFreedom, toggleManual, takeOver, settingsFor };
}
