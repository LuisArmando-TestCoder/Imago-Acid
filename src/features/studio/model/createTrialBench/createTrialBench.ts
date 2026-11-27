import { createRenderer, type Renderer } from "@/engine";
import type { TrialBench } from "../types";

/** Created on first use (never during server rendering), disposed with the studio. */
export function createTrialBench(): TrialBench {
  let renderer: Renderer | null = null;
  let frame: HTMLCanvasElement | null = null;
  return {
    renderer: () => (renderer ??= createRenderer(document.createElement("canvas"))),
    frame: () => (frame ??= document.createElement("canvas")),
    dispose: () => {
      renderer?.dispose();
      renderer = null;
      frame = null;
    },
  };
}
