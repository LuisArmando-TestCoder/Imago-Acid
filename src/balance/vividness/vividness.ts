import type { Signature } from "../types";

/** The share of an image's colours, most chromatic first, that sets how vivid it is. */
const VIVID_PART = 1 / 3;

/**
 * How colourful an image's colours get: the mean Oklab chroma of the most chromatic third of the
 * colours it really contains (those covering at least `presentShare` of it). Like coverage, it
 * ignores how much area each colour takes: a small vivid subject on black is as vivid as a frame
 * full of it.
 */
export function vividness(signature: Signature, presentShare: number): number {
  const chromas = signature
    .filter((swatch) => swatch.share >= presentShare)
    .map((swatch) => Math.hypot(swatch.a, swatch.b))
    .sort((first, second) => second - first);
  const vivid = chromas.slice(0, Math.max(1, Math.ceil(chromas.length * VIVID_PART)));
  return vivid.length === 0 ? 0 : vivid.reduce((sum, chroma) => sum + chroma, 0) / vivid.length;
}
