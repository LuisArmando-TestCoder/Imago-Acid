import type { Effect } from "@/effects";
import type { Motion } from "@/motion";
import { finalPassId } from "../finalPassId";
import type { Look } from "../types";

const LOOKS = new Map<string, Look>();

/**
 * An effect with an optional motion layer laid over its output, as one pass graph. The same pair
 * always gives the same object, so React and the renderer can tell when the look really changed.
 */
export function lookOf(effect: Effect, motion: Motion | null): Look {
  const key = `${effect.id}|${motion?.id ?? ""}`;
  const known = LOOKS.get(key);
  if (known) return known;
  const layer = motion?.passes(finalPassId(effect)) ?? [];
  const passes = [...effect.passes, ...layer];
  const look = { effect, motion, passes, final: layer.at(-1)?.id ?? finalPassId(effect) };
  LOOKS.set(key, look);
  return look;
}
