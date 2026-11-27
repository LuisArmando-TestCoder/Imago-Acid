import type { ThumbRegistry } from "../types";

/** Log thumbnails by pass id; a snapshot puts the pass on stage and copies it into its thumb. */
export function createThumbRegistry(): ThumbRegistry {
  const canvases = new Map<string, HTMLCanvasElement>();
  return {
    register: (id) => (canvas) => {
      if (canvas) canvases.set(id, canvas);
      else canvases.delete(id);
    },
    snapshot: (renderer, id) => {
      const canvas = canvases.get(id);
      if (canvas) renderer.snapshot(id, canvas);
      else renderer.present(id);
    },
  };
}
