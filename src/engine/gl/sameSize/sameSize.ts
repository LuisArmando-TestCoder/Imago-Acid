import type { Size } from "../../types";

export function sameSize(a: Size, b: Size): boolean {
  return a.width === b.width && a.height === b.height;
}
