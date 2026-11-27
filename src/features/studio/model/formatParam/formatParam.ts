/** Shows a slider value with as many decimals as its step has. */
export function formatParam(value: number, step: number): string {
  const decimals = (String(step).split(".")[1] ?? "").length;
  return value.toFixed(decimals);
}
