const TEXT_LIKE = new Set(["INPUT", "TEXTAREA", "SELECT"]);

/**
 * Whether the focused element needs this key itself: fields and sliders take every key, a button
 * takes Space (to press it). Everything else is free for the transport.
 */
export function ownsKey(target: EventTarget | null, key: string): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (TEXT_LIKE.has(target.tagName) || target.isContentEditable) return true;
  return target.tagName === "BUTTON" && key === " ";
}
