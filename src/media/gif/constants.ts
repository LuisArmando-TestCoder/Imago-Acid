export const EXTENSION = 0x21;
export const IMAGE = 0x2c;
export const TRAILER = 0x3b;
export const GRAPHIC_CONTROL = 0xf9;
export const MAX_CODES = 4096;
export const MAX_CODE_WIDTH = 12;
/** Browsers show frames with a delay of 0 or 10 ms for 100 ms; so does this decoder. */
export const FAST_DELAY_MS = 100;
export const NO_CONTROL = { delayMs: FAST_DELAY_MS, disposal: 0, transparentIndex: null } as const;
