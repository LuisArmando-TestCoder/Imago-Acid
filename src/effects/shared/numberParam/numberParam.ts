import type { ParamValues } from "@/engine";

export function numberParam(params: ParamValues, id: string): number {
  const value = Number(params[id]);
  return Number.isFinite(value) ? value : 0;
}
