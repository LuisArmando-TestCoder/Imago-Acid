/** The lane a target key belongs to ("" for the default lane). Pass ids never contain "/". */
export function laneOf(key: string): string {
  const slash = key.indexOf("/");
  return slash < 0 ? "" : key.slice(0, slash);
}
