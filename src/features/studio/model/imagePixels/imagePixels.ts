/** An image squeezed onto a `side`² square, as interleaved RGBA floats (0..1), top row first. */
export function imagePixels(image: CanvasImageSource, side: number): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = side;
  canvas.height = side;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("This browser cannot read image pixels");
  context.drawImage(image, 0, 0, side, side);
  return Float32Array.from(context.getImageData(0, 0, side, side).data, (byte) => byte / 255);
}
