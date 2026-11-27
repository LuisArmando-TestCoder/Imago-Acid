import type { PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DITHER_INKS, type Inks } from "../inks";

const FALLBACK: Inks = { label: "", ink: [0, 0, 0], paper: [1, 1, 1] };

/** The chosen two inks; "Reference" prints the reference's darkest colour on its lightest. */
export function ditherInks(context: PassContext): Inks {
  const ink = referenceRamp(context, "inks", "dark")?.[0]?.color;
  const paper = referenceRamp(context, "inks", "light")?.[0]?.color;
  if (ink && paper) return { label: "Reference", ink, paper };
  return pick(DITHER_INKS, context.params, "inks", FALLBACK);
}
