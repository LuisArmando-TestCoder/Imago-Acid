import type { Layers, Preview, Program, RenderTarget } from "../types";

/** A feedback pass's two targets: it draws into `front` while reading last frame's `back`. */
export interface FeedbackPair {
  readonly front: RenderTarget;
  readonly back: RenderTarget;
}

/** A ring of a pass's past outputs. */
export interface History {
  readonly layers: Layers;
  readonly length: number;
  /** Layer holding the newest frame. */
  readonly head: number;
  /** Layers filled so far. */
  readonly count: number;
}

export interface RendererState {
  readonly gl: WebGL2RenderingContext;
  readonly floatTargets: boolean;
  readonly vao: WebGLVertexArrayObject;
  readonly upload: WebGLTexture;
  readonly programs: Map<string, Program>;
  /** Keyed by laneKey(lane, pass id). */
  readonly targets: Map<string, RenderTarget>;
  readonly feedback: Map<string, FeedbackPair>;
  readonly histories: Map<string, History>;
  readonly previews: Map<string, Preview>;
  /** Last frame's statistics per lane, for RenderSettings.inertia. */
  readonly memories: Map<string, Map<string, number>>;
}
