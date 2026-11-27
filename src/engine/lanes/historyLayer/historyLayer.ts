/**
 * Which layer of a history ring holds the frame `age` frames ago (0 = the newest), given the
 * newest layer and how many are filled. Ages beyond what is kept give the oldest kept frame.
 */
export function historyLayer(head: number, count: number, length: number, age: number): number {
  const kept = Math.max(0, Math.min(Math.round(age), count - 1));
  return (((head - kept) % length) + length) % length;
}
