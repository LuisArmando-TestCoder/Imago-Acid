import type { Size } from "@/engine";

/** Scales down (never up) so the longest side is at most `maxSide`; even sides suit video codecs. */
export function fitSize(size: Size, maxSide: number): Size {
  const scale = Math.min(1, maxSide / Math.max(size.width, size.height, 1));
  const even = (value: number): number => Math.max(2, Math.round((value * scale) / 2) * 2);
  return { width: even(size.width), height: even(size.height) };
}
