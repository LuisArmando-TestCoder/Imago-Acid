/** 81.4 → "01:21.40" (minutes, seconds, hundredths). */
export function formatTimecode(seconds: number): string {
  const hundredths = Number.isFinite(seconds) ? Math.max(0, Math.round(seconds * 100)) : 0;
  const minutes = String(Math.floor(hundredths / 6000)).padStart(2, "0");
  const rest = String(Math.floor((hundredths % 6000) / 100)).padStart(2, "0");
  return `${minutes}:${rest}.${String(hundredths % 100).padStart(2, "0")}`;
}
