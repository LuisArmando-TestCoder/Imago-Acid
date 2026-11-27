/** For useSyncExternalStore when there is nothing to listen to. */
export function subscribeNever(): () => void {
  return () => undefined;
}
