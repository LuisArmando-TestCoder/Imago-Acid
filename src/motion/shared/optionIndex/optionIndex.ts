import type { ParamValue } from "@/engine";

/** A select's value as the index shaders branch on (unknown values → 0). */
export function optionIndex(options: readonly string[], value: ParamValue | undefined): number {
  return Math.max(0, options.indexOf(String(value)));
}
