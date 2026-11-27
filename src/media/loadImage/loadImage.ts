import { MAX_IMAGE_SIDE } from "../constants";
import { fitSize } from "../fitSize";
import type { LoadedImage } from "../types";

export async function loadImage(file: File): Promise<LoadedImage> {
  const original = await createImageBitmap(file, { imageOrientation: "from-image" });
  const size = fitSize(original, MAX_IMAGE_SIDE);
  if (size.width === original.width && size.height === original.height) {
    return { kind: "image", name: file.name, size, source: original };
  }
  const source = await createImageBitmap(original, {
    resizeWidth: size.width,
    resizeHeight: size.height,
    resizeQuality: "high",
  });
  original.close();
  return { kind: "image", name: file.name, size, source };
}
