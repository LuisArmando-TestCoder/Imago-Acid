import type { Effect } from "@/effects";

export function finalPassId(effect: Effect): string {
  const last = effect.passes.at(-1);
  if (!last) throw new Error(`Effect "${effect.id}" has no passes`);
  return last.id;
}
