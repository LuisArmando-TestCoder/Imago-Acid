import { uploadFrame } from "../../gl";
import { steadyStats } from "../../stats";
import type { MediaFrame, PassReport, PassSpec, RenderReport, RenderSettings } from "../../types";
import { probePass } from "../probePass";
import { runPass } from "../runPass";
import type { RendererState } from "../types";

/** Runs a pass graph on one frame. Reported ids are keys in the settings' lane (what present() takes). */
export function renderPasses(
  state: RendererState,
  passes: readonly PassSpec[],
  frame: MediaFrame | null,
  settings: RenderSettings,
): RenderReport {
  const started = performance.now();
  if (frame) uploadFrame(state.gl, state.upload, frame);
  const memory = state.memories.get(settings.lane) ?? new Map<string, number>();
  state.memories.set(settings.lane, memory);
  let stats: Record<string, number> = {};
  const reports: PassReport[] = passes.map((pass) => {
    const passStarted = performance.now();
    const key = runPass(state, pass, { ...settings, stats });
    if (pass.measure) {
      const measured = probePass(state, key, pass.measure);
      stats = { ...stats, ...steadyStats(memory, measured, settings.inertia) };
    }
    const { label, preview } = pass;
    return { id: key, label, preview, hidden: pass.hidden ?? false, ms: performance.now() - passStarted };
  });
  return { passes: reports, stats, totalMs: performance.now() - started };
}
