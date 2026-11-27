import type { ParamValues } from "@/engine";
import type { ParamSpec } from "../../types";

/** Every param at its initial value: for an effect, a motion layer, any list of controls. */
export function defaultParams({ params }: { readonly params: readonly ParamSpec[] }): ParamValues {
  return Object.fromEntries(params.map((param) => [param.id, param.initial]));
}
