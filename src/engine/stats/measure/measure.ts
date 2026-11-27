import type { StatRequest } from "../../types";
import { borderMedian } from "../borderMedian";
import { massCenterX } from "../massCenterX";
import { otsuThreshold } from "../otsuThreshold";
import { percentile } from "../percentile";

/** A "percentile" request without a fraction reads the near-maximum (robust to a few hot pixels). */
const DEFAULT_FRACTION = 0.995;

export function measure(request: Pick<StatRequest, "kind" | "fraction">, values: Float32Array, width: number): number {
  const measures: Record<StatRequest["kind"], () => number> = {
    otsu: () => otsuThreshold(values),
    percentile: () => percentile(values, request.fraction ?? DEFAULT_FRACTION),
    massCenterX: () => massCenterX(values, width),
    borderMedian: () => borderMedian(values, width),
  };
  return measures[request.kind]();
}
