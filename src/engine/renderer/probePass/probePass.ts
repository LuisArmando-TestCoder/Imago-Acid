import { PROBE_SIZE } from "../../constants";
import { channelOf, measure } from "../../stats";
import type { StatRequest } from "../../types";
import { readProbe } from "../readProbe";
import type { RendererState } from "../types";

/** Reads a pass back once and computes every requested statistic from that one probe. */
export function probePass(
  state: RendererState,
  passId: string,
  requests: readonly StatRequest[],
): Record<string, number> {
  const rgba = readProbe(state, passId);
  return Object.fromEntries(
    requests.map((request) => [request.key, measure(request, channelOf(rgba, request.channel), PROBE_SIZE)]),
  );
}
