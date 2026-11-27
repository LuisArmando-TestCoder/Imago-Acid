/** 0..1 fit → "87%", or a dash when nothing has been measured. */
export function formatFit(fit: number | null): string {
  return fit === null ? "—" : `${Math.round(fit * 100)}%`;
}
