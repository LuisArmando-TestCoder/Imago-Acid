import type { ColorStop, PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DEFAULT_RAMP, EMBER_RAMPS } from "../ramps";

export function emberRamp(context: PassContext): readonly ColorStop[] {
  return referenceRamp(context, "ramp", "whole") ?? pick(EMBER_RAMPS, context.params, "ramp", DEFAULT_RAMP).stops;
}
