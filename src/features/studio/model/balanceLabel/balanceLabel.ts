import type { BalancePhase } from "../types";

const LABELS: Record<BalancePhase, string> = {
  off: "off",
  "no-reference": "no reference",
  seeking: "seeking",
  settled: "settled",
};

/** The homeostat's state in a word, for the panel. */
export function balanceLabel(phase: BalancePhase, hasMedia: boolean): string {
  return hasMedia || phase === "no-reference" ? LABELS[phase] : "waiting";
}
