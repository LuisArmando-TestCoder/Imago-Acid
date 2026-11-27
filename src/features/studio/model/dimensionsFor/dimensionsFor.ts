import type { Dimension } from "@/balance";
import type { ParamSpec } from "@/effects";
import type { BalanceSettings, Conditions } from "../types";

/**
 * What the homeostat may move: every regulated param the user hasn't taken over. A range may go
 * `freedom` × its viable band either side of the user's own value, and never outside that band;
 * a choice may take any option.
 */
export function dimensionsFor(
  params: readonly ParamSpec[],
  user: Conditions["params"],
  { manual, freedom }: Pick<BalanceSettings, "manual" | "freedom">,
): Dimension[] {
  if (freedom <= 0) return [];
  return params
    .filter((param) => param.regulated && !manual.includes(param.id))
    .map((param): Dimension => {
      if (param.kind === "select") {
        return { kind: "choice", id: param.id, options: param.options.map((option) => option.value) };
      }
      const [low, high] = param.viable ?? [param.min, param.max];
      const leeway = freedom * (high - low);
      const home = Math.min(high, Math.max(low, Number(user[param.id] ?? param.initial)));
      return { kind: "range", id: param.id, min: Math.max(low, home - leeway), max: Math.min(high, home + leeway), step: param.step };
    });
}
