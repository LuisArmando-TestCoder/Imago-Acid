/** Where a pass's output lives: its id inside a lane ("s2/glow"), or just its id in the default lane. */
export function laneKey(lane: string, id: string): string {
  return lane ? `${lane}/${id}` : id;
}
