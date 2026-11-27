export function formatDuration(seconds: number): string {
  const total = Number.isFinite(seconds) ? Math.round(seconds) : 0;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}
