import type { Timeline } from "../types";

/** One range over the whole clip (a still is a clip of one frame). */
export function createTimeline(frameCount: number, effectId: string): Timeline {
  return { frameCount: Math.max(1, frameCount), segments: [{ id: "s1", start: 0, anchor: 0, effectId, params: {} }], issued: 1 };
}
