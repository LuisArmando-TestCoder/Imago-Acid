import type { ParamValues } from "@/engine";

/** The table entry chosen by a select param, falling back to `fallback`. */
export function pick<T>(table: Readonly<Record<string, T>>, params: ParamValues, id: string, fallback: T): T {
  return table[String(params[id])] ?? fallback;
}
