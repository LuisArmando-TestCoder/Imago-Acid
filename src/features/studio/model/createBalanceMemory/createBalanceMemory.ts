import type { ParamValues } from "@/engine";
import type { BalanceMemory } from "../types";

export function createBalanceMemory(): BalanceMemory {
  const found = new Map<string, ParamValues>();
  return {
    recall: (key) => found.get(key),
    remember: (key, values) => void found.set(key, values),
  };
}
