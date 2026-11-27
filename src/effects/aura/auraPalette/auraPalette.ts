import type { PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { AURA_PALETTES, DEFAULT_AURA_PALETTE, type AuraPalette } from "../palettes";

/** The chosen palette; "Reference" lights the left from the reference's left half, right from its right. */
export function auraPalette(context: PassContext): AuraPalette {
  const cool = referenceRamp(context, "palette", "left");
  const warm = referenceRamp(context, "palette", "right");
  if (cool && warm) return { label: "Reference", cool, warm };
  return pick(AURA_PALETTES, context.params, "palette", DEFAULT_AURA_PALETTE);
}
