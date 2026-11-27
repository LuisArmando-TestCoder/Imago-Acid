/**
 * A position along the track (0..1) as a frame. Frames are cells: `cell` gives the frame under
 * the position (for seeking); otherwise the nearest boundary between frames (for cuts).
 */
export function frameAtRatio(ratio: number, frameCount: number, cell: boolean): number {
  const exact = Math.min(1, Math.max(0, ratio)) * frameCount;
  return cell ? Math.min(frameCount - 1, Math.floor(exact)) : Math.round(exact);
}
