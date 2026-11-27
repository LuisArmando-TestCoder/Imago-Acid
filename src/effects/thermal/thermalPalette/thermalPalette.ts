import type { ColorStop, PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DEFAULT_THERMAL, THERMAL_PALETTES } from "../palettes";

export function thermalPalette(context: PassContext): readonly ColorStop[] {
  const chosen = pick(THERMAL_PALETTES, context.params, "palette", DEFAULT_THERMAL);
  return referenceRamp(context, "palette", "whole") ?? chosen.stops;
}
