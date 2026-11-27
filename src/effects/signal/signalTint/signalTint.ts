import type { PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { DEFAULT_TINT, SIGNAL_TINTS, type Tint } from "../tints";

/** The chosen phosphor; "Reference" takes the reference's whole ramp and its most vivid colour. */
export function signalTint(context: PassContext): Tint {
  const ramp = referenceRamp(context, "phosphor", "whole");
  const glow = referenceRamp(context, "phosphor", "accent")?.[0]?.color;
  if (ramp && glow) return { label: "Reference", ramp, glow };
  return pick(SIGNAL_TINTS, context.params, "phosphor", DEFAULT_TINT);
}
