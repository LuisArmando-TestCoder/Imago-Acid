export type UniformValue = number | boolean | readonly number[] | Float32Array;
export type Uniforms = Readonly<Record<string, UniformValue>>;

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** "full" = output, "work" = analysis (masks), "low" = wide blurs, where few taps stay dense. */
export type Scale = "full" | "work" | "low";

/** How a pass is shown on stage and in the log. */
export type Preview = "rgb" | "mask" | "alpha";

export type StatKind = "otsu" | "percentile" | "massCenterX" | "borderMedian";

export interface StatRequest {
  readonly key: string;
  readonly kind: StatKind;
  readonly channel: 0 | 1 | 2 | 3;
  /** For "percentile": which one, 0..1. Defaults to the near-maximum. */
  readonly fraction?: number;
}

export type Rgb = readonly [number, number, number];

export interface ColorStop {
  readonly at: number;
  readonly color: Rgb;
}

/** Named colour ramps supplied from outside the graph, e.g. extracted from a reference image. */
export type Palettes = Readonly<Record<string, readonly ColorStop[]>>;

export type ParamValue = number | string;
export type ParamValues = Readonly<Record<string, ParamValue>>;

export interface RenderSettings {
  readonly full: Size;
  readonly work: Size;
  readonly low: Size;
  readonly params: ParamValues;
  readonly palettes: Palettes;
  readonly frame: number;
  /** 0..1: how much of the previous frame's measured statistics carries over (steadies video). */
  readonly inertia: number;
  /**
   * Which set of targets, feedback and statistics this render uses. Two ranges render in two lanes
   * (during a transition both at once), each keeping its own memory of past frames. "" = default.
   */
  readonly lane: string;
  /** Seconds into the clip (uniform u_time). */
  readonly time: number;
  /** Ticks of 1/60 s since this lane's previous frame; 0 for a first or repeated frame (uniform u_step). */
  readonly step: number;
}

/** What a pass can read when computing its uniforms. */
export interface PassContext extends RenderSettings {
  /** Statistics measured by earlier passes of this frame. */
  readonly stats: Readonly<Record<string, number>>;
}

/** Sampler name → id of an earlier pass, UPLOAD for the raw media frame, or PREVIOUS / HISTORY forms (see resolveInput). */
export type PassInputs = Readonly<Record<string, string>>;

export interface PassSpec {
  readonly id: string;
  readonly label: string;
  readonly fragment: string;
  readonly inputs: PassInputs;
  readonly scale: Scale;
  readonly preview: Preview;
  readonly hidden?: boolean;
  readonly uniforms?: (context: PassContext) => Uniforms;
  readonly measure?: readonly StatRequest[];
  /** Keeps last frame's output, readable as the input PREVIOUS ("@previous"): trails, echoes, feedback. */
  readonly feedback?: boolean;
  /** Keeps this many past outputs in a ring, readable as HISTORY + id (a sampler2DArray): slit-scan, time split. */
  readonly keep?: number;
}

/** A texture array with one framebuffer per layer. */
export interface Layers {
  readonly texture: WebGLTexture;
  readonly framebuffers: readonly WebGLFramebuffer[];
  readonly size: Size;
}

export interface RenderTarget {
  readonly texture: WebGLTexture;
  readonly framebuffer: WebGLFramebuffer;
  readonly size: Size;
}

export interface UniformInfo {
  readonly location: WebGLUniformLocation;
  readonly type: number;
}

export interface Program {
  readonly program: WebGLProgram;
  readonly uniforms: ReadonlyMap<string, UniformInfo>;
}

export interface PassReport {
  readonly id: string;
  readonly label: string;
  readonly preview: Preview;
  readonly hidden: boolean;
  readonly ms: number;
}

export interface RenderReport {
  readonly passes: readonly PassReport[];
  readonly stats: Readonly<Record<string, number>>;
  readonly totalMs: number;
}

export type MediaFrame = TexImageSource;

export interface Renderer {
  readonly canvas: HTMLCanvasElement;
  /** The largest side this GPU can render (MAX_TEXTURE_SIZE). */
  readonly maxSide: number;
  /** `frame` null reuses the frame already uploaded (a second lane of the same frame). */
  render(passes: readonly PassSpec[], frame: MediaFrame | null, settings: RenderSettings): RenderReport;
  /** Keys are pass ids in the default lane, or laneKey(lane, id); reports give them ready-made. */
  present(key: string): void;
  snapshot(key: string, target: HTMLCanvasElement): void;
  /** A pass as PROBE_SIZE² interleaved RGBA floats (0..1), read back from the GPU. */
  read(key: string): Float32Array;
  /** Forgets a lane's feedback and history: its next frame starts from nothing (a jump in time). */
  reset(lane: string): void;
  /** Frees every lane but these (and the default one): ranges no longer on screen. */
  retain(lanes: readonly string[]): void;
  dispose(): void;
}
