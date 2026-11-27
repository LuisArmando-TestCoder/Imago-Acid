import { colorSignature, referencePalettes } from "@/balance";
import { REFERENCE_SIDE } from "../constants";
import { imagePixels } from "../imagePixels";
import type { Reference } from "../types";

/** Reads a reference image (a path under public/, or a file the user picked) into a set point. */
export async function loadReference(source: string | File): Promise<Reference> {
  const custom = typeof source !== "string";
  const blob = custom ? source : await fetch(source).then((response) => {
    if (!response.ok) throw new Error(`Reference ${source} could not be loaded (${response.status})`);
    return response.blob();
  });
  const bitmap = await createImageBitmap(blob);
  const pixels = imagePixels(bitmap, REFERENCE_SIDE);
  bitmap.close();
  return {
    name: custom ? source.name : (source.split("/").pop() ?? source),
    url: custom ? URL.createObjectURL(source) : source,
    signature: colorSignature(pixels),
    palettes: referencePalettes(pixels, REFERENCE_SIDE),
    custom,
  };
}
