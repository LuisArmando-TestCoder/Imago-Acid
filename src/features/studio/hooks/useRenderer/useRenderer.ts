import { useCallback, useState } from "react";
import { createRenderer, type Renderer } from "@/engine";
import { errorMessage } from "../../model";

export interface RendererHandle {
  readonly canvasRef: (canvas: HTMLCanvasElement | null) => (() => void) | undefined;
  readonly renderer: Renderer | null;
  readonly error: string | null;
}

/** The renderer lives exactly as long as its canvas is mounted. */
export function useRenderer(): RendererHandle {
  const [renderer, setRenderer] = useState<Renderer | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return undefined;
    try {
      const created = createRenderer(canvas);
      setRenderer(created);
      return () => {
        created.dispose();
        setRenderer(null);
      };
    } catch (reason) {
      setError(errorMessage(reason));
      return undefined;
    }
  }, []);

  return { canvasRef, renderer, error };
}
