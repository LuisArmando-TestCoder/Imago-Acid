import type { PassReport, Renderer } from "@/engine";
import type { LoadedMedia } from "@/media";
import type { Homeostat, Meter, Phase, Scene, ThumbRegistry } from "../model";

/** What the live loops (stills and clips) need. */
export interface LiveOptions {
  readonly renderer: Renderer | null;
  readonly media: LoadedMedia | null;
  readonly scene: Scene;
  readonly homeostat: Homeostat;
  readonly phase: Phase;
  /** A render is writing a file with the same renderer: hands off. */
  readonly locked: boolean;
  readonly entries: readonly PassReport[];
  readonly thumbs: ThumbRegistry;
  readonly meter: Meter;
}
