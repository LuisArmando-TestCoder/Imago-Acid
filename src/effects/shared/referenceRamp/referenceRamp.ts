import type { ColorStop, PassContext } from "@/engine";
import { REFERENCE } from "../constants";

/**
 * The reference image's ramp called `name`, when the palette param `paramId` is set to
 * "Reference" and a reference is loaded. Otherwise null: use a hand-made palette.
 */
export function referenceRamp(
  { params, palettes }: Pick<PassContext, "params" | "palettes">,
  paramId: string,
  name: string,
): readonly ColorStop[] | null {
  const ramp = palettes[name];
  return params[paramId] === REFERENCE && ramp && ramp.length > 0 ? ramp : null;
}
