import { findEffect } from "@/effects";
import type { LoadedMotion } from "@/media";
import { balanceKey } from "../balanceKey";
import { segmentParams } from "../segmentParams";
import { settleOnFrame } from "../settleOnFrame";
import type { BalanceFor, BalanceMemory, Conditions, Segment, TrialBench } from "../types";

interface Context {
  readonly media: LoadedMotion;
  readonly bench: TrialBench;
  readonly balanceFor: BalanceFor;
  readonly memory: BalanceMemory;
  readonly signal: AbortSignal;
}

/** What one range renders with: its own settings, balanced on its chosen frame if the homeostat is on. */
export async function lockSegment({ media, bench, balanceFor, memory, signal }: Context, segment: Segment): Promise<Conditions> {
  const effect = findEffect(segment.effectId);
  const user = segmentParams(segment, effect);
  const { reference, settings } = await balanceFor(effect);
  if (!reference || !settings.enabled) return { params: user, palettes: reference?.palettes ?? {} };
  const source = await media.reader.frameAt(segment.anchor);
  try {
    const frame = { kind: "image", name: media.name, size: media.size, source } as const;
    const key = balanceKey(segment.id, effect.id);
    return await settleOnFrame({ frame, signal, bench, effect, reference, user, settings, memory, key });
  } finally {
    source.close();
  }
}
