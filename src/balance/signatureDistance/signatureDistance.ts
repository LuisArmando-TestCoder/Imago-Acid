import { ACCENT_ALLOWANCE, DRAIN_COST, PRESENT_SHARE } from "../constants";
import { coverage } from "../coverage";
import type { Signature } from "../types";
import { vividness } from "../vividness";

/**
 * How badly an output's colours fit a reference's, in Oklab units; 0 = a perfect fit. Three parts.
 * The output should only use colours the reference has, and not flood the frame with one the
 * reference merely hints at (the reference must have at least ACCENT_ALLOWANCE times as much of
 * it). Each of the reference's colours should really turn up in the output (more than a few stray
 * pixels). And the output must not be less colourful than the reference, or draining everything
 * to grey would pass for "close to every colour".
 */
export function signatureDistance(output: Signature, reference: Signature): number {
  const foreign = coverage(output, reference, (colour) => ACCENT_ALLOWANCE * colour.share);
  const missing = coverage(reference, output, () => PRESENT_SHARE);
  const drained = Math.max(0, vividness(reference, 0) - vividness(output, PRESENT_SHARE));
  return (foreign + missing) / 2 + DRAIN_COST * drained;
}
