import type { ColorStop, PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DEFAULT_GLASS, PRISM_GLASSES } from "../glasses";

export function prismGlass(context: PassContext): readonly ColorStop[] {
  return referenceRamp(context, "glass", "whole") ?? pick(PRISM_GLASSES, context.params, "glass", DEFAULT_GLASS).stops;
}
