import type { MediaFrame, Size } from "@/engine";

interface MediaBase {
  readonly name: string;
  readonly size: Size;
}

export interface LoadedImage extends MediaBase {
  readonly kind: "image";
  readonly source: ImageBitmap;
}

export type MotionFormat = "video" | "gif";

/** Where playback is: the frame on show, and whether it is moving. */
export interface PlayerState {
  readonly frame: number;
  readonly playing: boolean;
}

/** Plays a clip for the preview and lets the user stop on any frame. */
export interface Player {
  /** What the renderer reads: always the frame on show. */
  readonly source: HTMLVideoElement | HTMLCanvasElement;
  /** Same object until something changes (for useSyncExternalStore). */
  state(): PlayerState;
  subscribe(listener: () => void): () => void;
  /** Goes up whenever a different picture is on show. */
  version(): number;
  /** The picture on show is decoded and current (not mid-seek). */
  ready(): boolean;
  /** Clip time now, in seconds: continuous while playing, the frame's start when paused. */
  time(): number;
  play(): void;
  pause(): void;
  seek(frame: number): void;
  dispose(): void;
}

/** One decoded frame of a clip, for rendering a file. Timestamps count from the clip's first frame. */
export interface MotionFrame {
  readonly index: number;
  readonly image: MediaFrame & CanvasImageSource;
  readonly timestamp: number;
  readonly duration: number;
}

/** Exact, frame-by-frame access to a clip, independent of playback. */
export interface FrameReader {
  /** Frames in order, from `start` (default 0) up to but not including `end` (default all). */
  frames(start?: number, end?: number): AsyncGenerator<MotionFrame>;
  /** One frame, as a picture of its own (the caller closes it). */
  frameAt(index: number): Promise<ImageBitmap>;
  dispose(): void;
}

/** A video (MP4, MOV, WebM) or an animated GIF. */
export interface LoadedMotion extends MediaBase {
  readonly kind: "motion";
  /** The clip's own resolution (sides made even): what rendered files are made at. `size` is the preview's. */
  readonly native: Size;
  readonly format: MotionFormat;
  readonly file: File;
  /** Start of every frame in seconds, from 0. Frame i lasts until times[i + 1] (or `duration`). */
  readonly times: readonly number[];
  readonly duration: number;
  /** Timestamp of the first frame inside the file; output timestamps are relative to it. */
  readonly origin: number;
  readonly player: Player;
  readonly reader: FrameReader;
  readonly source: Player["source"];
}

export type LoadedMedia = LoadedImage | LoadedMotion;
/** What kind of file was dropped. */
export type FileKind = "image" | "gif" | "video";

export type ImageFormat = "png" | "jpeg" | "webp";
export type MotionContainer = "mp4" | "mov" | "gif";
export type ExportFormat = ImageFormat | MotionContainer;

/** When a frame written to a file starts and how long it stays, in seconds. */
export interface FrameTiming {
  readonly timestamp: number;
  readonly duration: number;
}

/** Takes the picture now on a canvas as the next frame of a file. */
export interface FrameWriter {
  add(timing: FrameTiming): Promise<void>;
  finish(): Promise<Blob>;
  cancel(): Promise<void>;
}

/** Which source frames a GIF keeps, and for how long each shows. */
export interface GifTiming extends FrameTiming {
  readonly index: number;
}
