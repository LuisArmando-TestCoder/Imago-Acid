import { EXTENSION, GRAPHIC_CONTROL, IMAGE, NO_CONTROL, TRAILER } from "../constants";
import { createByteReader } from "../createByteReader";
import { readColorTable } from "../readColorTable";
import { readGraphicControl } from "../readGraphicControl";
import { readImageRecord } from "../readImageRecord";
import type { GifControl, GifRecord, ParsedGif } from "../types";

const SIGNATURE = /^GIF8[79]a$/;

/** Reads a GIF's structure: canvas size and every image block with the control that applies to it. */
export function parseGif(data: Uint8Array): ParsedGif {
  const reader = createByteReader(data);
  if (!SIGNATURE.test(String.fromCharCode(...reader.bytes(6)))) throw new Error("This is not a GIF file");
  const width = reader.u16();
  const height = reader.u16();
  const packed = reader.u8();
  reader.bytes(2);
  const globalPalette = readColorTable(reader, packed);
  const records: GifRecord[] = [];
  let control: GifControl = NO_CONTROL;
  for (let block = reader.u8(); block !== TRAILER && !reader.done(); block = reader.u8()) {
    if (block === IMAGE) {
      records.push(readImageRecord(reader, globalPalette, control));
      control = NO_CONTROL;
    } else if (block === EXTENSION) {
      const label = reader.u8();
      if (label === GRAPHIC_CONTROL) control = readGraphicControl(reader);
      else reader.subBlocks();
    } else {
      throw new Error("The GIF is damaged");
    }
  }
  if (records.length === 0) throw new Error("The GIF has no frames");
  return { width, height, records };
}
