import type { PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DEFAULT_GEL, GELS, type Gel } from "../gels";

/** The chosen gels; "Reference" lights the figure from the reference's centre, the wash from its edges. */
export function gelLights(context: PassContext): Gel {
  const subject = referenceRamp(context, "gel", "center");
  const wash = referenceRamp(context, "gel", "border");
  if (subject && wash) return { label: "Reference", subject, wash };
  return pick(GELS, context.params, "gel", DEFAULT_GEL);
}
