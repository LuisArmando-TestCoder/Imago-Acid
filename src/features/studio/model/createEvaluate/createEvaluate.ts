import { colorSignature, signatureDistance, type Evaluate } from "@/balance";
import type { Effect } from "@/effects";
import type { LoadedMedia } from "@/media";
import { finalPassId } from "../finalPassId";
import { trialSettings } from "../trialSettings";
import type { Conditions, Reference, TrialBench } from "../types";

interface Subject {
  readonly bench: TrialBench;
  readonly effect: Effect;
  readonly media: LoadedMedia;
  readonly reference: Reference;
  readonly user: Conditions["params"];
}

/**
 * The homeostat's sense organ: renders a candidate configuration on the trial frame and returns
 * how far its colours are from the reference's.
 */
export function createEvaluate({ bench, effect, media, reference, user }: Subject): Evaluate {
  const final = finalPassId(effect);
  return (values) => {
    const conditions = { params: { ...user, ...values }, palettes: reference.palettes };
    const renderer = bench.renderer();
    renderer.render(effect.passes, bench.frame(), trialSettings(media, conditions));
    return signatureDistance(colorSignature(renderer.read(final)), reference.signature);
  };
}
