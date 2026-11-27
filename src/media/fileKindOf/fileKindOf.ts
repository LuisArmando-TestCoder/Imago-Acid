import type { FileKind } from "../types";

/** Tried in order: GIF before image, since a GIF is also an image/* type. */
const KINDS: readonly { readonly kind: FileKind; readonly mime: RegExp; readonly name: RegExp }[] = [
  { kind: "gif", mime: /^image\/gif$/, name: /\.gif$/i },
  { kind: "video", mime: /^video\//, name: /\.(mp4|m4v|mov|qt|webm|mkv)$/i },
  { kind: "image", mime: /^image\//, name: /\.(png|jpe?g|webp|avif|bmp|heic|heif)$/i },
];

/** By mime type, or by extension when the system did not say (some leave .mov untyped). */
export function fileKindOf(mime: string, name: string): FileKind | null {
  const match = KINDS.find((entry) => (mime ? entry.mime.test(mime) : entry.name.test(name)));
  return match?.kind ?? null;
}
