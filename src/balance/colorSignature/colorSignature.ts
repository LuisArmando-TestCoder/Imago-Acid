import { swatchesOf } from "../swatchesOf";
import type { Signature } from "../types";

/** The colour signature of interleaved RGBA pixels (0..1, sRGB-encoded): the swatches they use. */
export function colorSignature(rgba: Float32Array): Signature {
  return swatchesOf(rgba);
}
