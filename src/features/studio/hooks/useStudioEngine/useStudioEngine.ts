import { useState } from "react";
import { laneKey } from "@/engine";
import { createMeter, createThumbRegistry, type Reveal, type ThumbRegistry } from "../../model";
import type { Balance } from "../useBalance";
import { useExport, type Exporter } from "../useExport";
import { useLiveImage } from "../useLiveImage";
import { useLiveMotion } from "../useLiveMotion";
import { useMeter } from "../useMeter";
import { usePassReveal } from "../usePassReveal";
import { useRenderer, type RendererHandle } from "../useRenderer";
import { useScene } from "../useScene";
import type { Studio } from "../useStudio";
import { useTransportKeys } from "../useTransportKeys";

export interface StudioEngine {
  readonly canvasRef: RendererHandle["canvasRef"];
  readonly rendererError: string | null;
  readonly reveal: Reveal;
  readonly liveMs: number;
  readonly thumbs: ThumbRegistry;
  readonly exporter: Exporter;
}

/** Renderer → pass-by-pass reveal → live, balanced, time-aware filtering → export with settings locked. */
export function useStudioEngine(studio: Studio, balance: Balance): StudioEngine {
  const { media } = studio;
  const { homeostat, memory } = balance;
  const { canvasRef, renderer, error } = useRenderer();
  const [thumbs] = useState(createThumbRegistry);
  const [meter] = useState(() => createMeter());
  const scene = useScene(studio, memory);
  const exporter = useExport(renderer, studio, balance, laneKey(scene.lane, scene.look.final));
  const { locked } = exporter;
  const reveal = usePassReveal({ renderer, media, scene, homeostat, thumbs });
  const live = { renderer, media, scene, homeostat, phase: reveal.phase, locked, entries: reveal.entries, thumbs, meter };
  useLiveImage(live);
  useLiveMotion(live);
  useTransportKeys(media, studio.timeline, locked);
  const liveMs = useMeter(meter);
  return { canvasRef, rendererError: error, reveal, liveMs, thumbs, exporter };
}
