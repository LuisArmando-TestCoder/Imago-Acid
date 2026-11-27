import type { Renderer } from "@/engine";
import { canvasToBlob, type ImageFormat } from "@/media";
import type { ExportResult } from "../types";

/** The picture on stage (`shown`: the key the live loop presents), as an image file. */
export async function exportStill(renderer: Renderer, shown: string, format: ImageFormat): Promise<ExportResult> {
  renderer.present(shown);
  const blob = await canvasToBlob(renderer.canvas, format);
  return { blob, extension: format === "jpeg" ? "jpg" : format };
}
