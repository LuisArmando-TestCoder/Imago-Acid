import type { ColorStop, PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DEFAULT_INKS, INK_SETS } from "../inkSets";

export function risoInks(context: PassContext): readonly ColorStop[] {
  return referenceRamp(context, "inks", "whole") ?? pick(INK_SETS, context.params, "inks", DEFAULT_INKS).inks;
}
