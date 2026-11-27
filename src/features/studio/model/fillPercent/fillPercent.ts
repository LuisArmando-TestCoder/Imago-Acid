export function fillPercent(value: number, min: number, max: number): string {
  const fraction = max === min ? 0 : (value - min) / (max - min);
  return `${Math.min(100, Math.max(0, fraction * 100))}%`;
}
