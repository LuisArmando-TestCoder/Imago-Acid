import { HISTORY, PREVIOUS, UPLOAD } from "../../constants";
import { laneKey } from "../laneKey";

/**
 * What a pass input names, as a key in the renderer:
 * - UPLOAD: the media frame;
 * - "@previous": this pass's own output from the last frame (feedback passes);
 * - "@previous:id": another feedback pass's output from the last frame;
 * - "@history:id": the ring of past outputs a pass keeps (bound as a sampler2DArray);
 * - anything else: an earlier pass of this frame, in the same lane.
 */
export function resolveInput(lane: string, passKey: string, id: string): string {
  if (id === UPLOAD) return UPLOAD;
  if (id === PREVIOUS) return `${passKey}${PREVIOUS}`;
  if (id.startsWith(`${PREVIOUS}:`)) return `${laneKey(lane, id.slice(PREVIOUS.length + 1))}${PREVIOUS}`;
  if (id.startsWith(HISTORY)) return `${HISTORY}${laneKey(lane, id.slice(HISTORY.length))}`;
  return laneKey(lane, id);
}
