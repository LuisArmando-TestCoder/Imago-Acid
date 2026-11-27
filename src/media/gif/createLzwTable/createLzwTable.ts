import { MAX_CODE_WIDTH, MAX_CODES } from "../constants";
import type { LzwTable } from "../types";

/** The growing string table of a GIF LZW stream: each code is a previous code plus one index. */
export function createLzwTable(minCodeSize: number): LzwTable {
  const clear = 1 << minCodeSize;
  const prefix = new Uint16Array(MAX_CODES);
  const suffix = new Uint8Array(MAX_CODES);
  const stack = new Uint8Array(MAX_CODES + 1);
  for (let code = 0; code < clear; code++) suffix[code] = code;
  let width = minCodeSize + 1;
  let next = clear + 2;
  let previous = -1;
  let first = 0;

  const grow = (): void => {
    if (next >= MAX_CODES) return;
    prefix[next] = previous;
    suffix[next] = first;
    next += 1;
    if (next === 1 << width && width < MAX_CODE_WIDTH) width += 1;
  };
  const spell = (code: number): number => {
    let top = 0;
    let cursor = code;
    if (code >= next) {
      stack[top++] = first;
      cursor = previous;
    }
    while (cursor >= clear) {
      stack[top++] = suffix[cursor] ?? 0;
      cursor = prefix[cursor] ?? 0;
    }
    first = suffix[cursor] ?? 0;
    stack[top++] = first;
    return top;
  };

  return {
    clear,
    end: clear + 1,
    width: () => width,
    reset: () => {
      width = minCodeSize + 1;
      next = clear + 2;
      previous = -1;
    },
    emit: (code, out, at) => {
      let top = spell(code);
      if (previous >= 0) grow();
      previous = code;
      let written = at;
      while (top > 0 && written < out.length) out[written++] = stack[--top] ?? 0;
      return written;
    },
  };
}
