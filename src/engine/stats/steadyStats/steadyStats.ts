/**
 * Blends freshly measured statistics with the previous frame's (kept in `memory`), so thresholds
 * and levels glide instead of flickering on video. inertia 0 = no carry-over (stills, first frame).
 */
export function steadyStats(
  memory: Map<string, number>,
  measured: Readonly<Record<string, number>>,
  inertia: number,
): Record<string, number> {
  const steadied = Object.entries(measured).map(([key, value]) => {
    const previous = memory.get(key);
    const steady = previous === undefined || inertia <= 0 ? value : previous * inertia + value * (1 - inertia);
    memory.set(key, steady);
    return [key, steady] as const;
  });
  return Object.fromEntries(steadied);
}
