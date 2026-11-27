import type { Size } from "@/engine";

export function shortSide(size: Size): number {
  return Math.min(size.width, size.height);
}
