import { useCallback, useMemo } from "react";
import type { ParamValue, ParamValues } from "@/engine";
import type { ParamSpec } from "@/effects";
import type { Balance } from "../useBalance";
import type { Studio } from "../useStudio";

export interface ParamPanel {
  /** The effect's controls, then the range's Motion and Transition controls. */
  readonly params: readonly ParamSpec[];
  /** What is in force: the user's values, what the homeostat holds, the range's choices. */
  readonly values: ParamValues;
  /** Effect params go through the balance (a steered one becomes the user's); the rest to the range. */
  readonly onChange: (id: string, value: ParamValue) => void;
}

export function useParamPanel(studio: Studio, balance: Balance): ParamPanel {
  const { effect, params: user, rangeParams, rangeValues, setRangeParam } = studio;
  const { changeParam, view } = balance;
  const values = useMemo(() => ({ ...user, ...view.values, ...rangeValues }), [user, view.values, rangeValues]);
  const params = useMemo(() => [...effect.params, ...rangeParams], [effect.params, rangeParams]);
  const onChange = useCallback(
    (id: string, value: ParamValue) => (rangeParams.some((param) => param.id === id) ? setRangeParam : changeParam)(id, value),
    [rangeParams, setRangeParam, changeParam],
  );
  return { params, values, onChange };
}
