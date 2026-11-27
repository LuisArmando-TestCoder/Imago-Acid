/** What the homeostat found is remembered per range and effect, so each range resumes its own balance. */
export function balanceKey(segmentId: string, effectId: string): string {
  return `${segmentId}/${effectId}`;
}
