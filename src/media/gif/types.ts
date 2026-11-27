/** One image block of a GIF, as stored: palette indices for a rectangle of the canvas. */
export interface GifRecord {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  /** RGB triplets. */
  readonly palette: Uint8Array;
  /** One palette index per pixel, row by row (already de-interlaced). */
  readonly indices: Uint8Array;
  readonly delayMs: number;
  /** 0/1 keep, 2 clear to transparent, 3 restore what was there before. */
  readonly disposal: number;
  readonly transparentIndex: number | null;
}

export interface ParsedGif {
  readonly width: number;
  readonly height: number;
  readonly records: readonly GifRecord[];
}

/** A whole frame as it is shown: the canvas after this record was drawn. */
export interface GifFrame {
  readonly rgba: Uint8ClampedArray<ArrayBuffer>;
  readonly delayMs: number;
}

/** What a Graphic Control Extension says about the image that follows it. */
export interface GifControl {
  readonly delayMs: number;
  readonly disposal: number;
  readonly transparentIndex: number | null;
}

export interface ByteReader {
  u8(): number;
  u16(): number;
  bytes(count: number): Uint8Array;
  /** Reads a chain of data sub-blocks (each prefixed by its length, ended by 0) as one array. */
  subBlocks(): Uint8Array;
  done(): boolean;
}

export interface LzwTable {
  readonly clear: number;
  readonly end: number;
  /** Current code width in bits. */
  width(): number;
  reset(): void;
  /** Writes the string for `code` into `out` from `at`; returns where writing stopped. */
  emit(code: number, out: Uint8Array, at: number): number;
}
