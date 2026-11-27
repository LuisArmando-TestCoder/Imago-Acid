import type { JSX } from "react";
import type { ParamValue } from "@/engine";
import type { ParamSpec } from "@/effects";
import type { Steer } from "../AutoChip";
import { ChoiceControl } from "../ChoiceControl";
import { RangeControl } from "../RangeControl";

interface Props {
  readonly param: ParamSpec;
  readonly value: ParamValue | undefined;
  readonly onChange: (id: string, value: ParamValue) => void;
  readonly steer?: Steer;
}

/** The right control for a param's kind. */
export function ParamControl({ param, value, onChange, steer }: Props): JSX.Element {
  const steering = steer ? { steer } : {};
  if (param.kind === "select") {
    const choice = String(value ?? param.initial);
    return <ChoiceControl param={param} value={choice} onChange={(next) => onChange(param.id, next)} {...steering} />;
  }
  const amount = Number(value ?? param.initial);
  return <RangeControl param={param} value={amount} onChange={(next) => onChange(param.id, next)} {...steering} />;
}
