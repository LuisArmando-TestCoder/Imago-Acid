/** 7 → "0007": frame numbers line up in the transport. */
export function formatFrame(frame: number): string {
  return String(Math.max(0, Math.round(frame))).padStart(4, "0");
}
