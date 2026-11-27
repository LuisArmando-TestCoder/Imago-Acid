import { finishParams } from "../finish";
import { auto, paletteParam, range } from "../shared";
import { subjectParams, subjectPasses } from "../subject";
import { toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { phosphorPasses, signalPasses } from "./passes";
import { SIGNAL_TINTS } from "./tints";

const GROUP = "Signal";

export const signal: Effect = {
  id: "signal",
  name: "Signal",
  tagline: "A body caught on a failing CRT",
  reference: "references/signal.webp",
  params: [
    paletteParam("phosphor", "Phosphor", SIGNAL_TINTS, "cobalt"),
    auto(range(GROUP, "exposure", "Exposure", [0.5, 2.5, 0.05, 1.2]), [0.9, 1.8]),
    range(GROUP, "standout", "Standout", [0, 1.5, 0.05, 0.85]),
    range(GROUP, "smear", "Smear", [0, 0.08, 0.002, 0.02]),
    range(GROUP, "tear", "Tearing", [0, 1, 0.02, 0.3]),
    range(GROUP, "band", "Tear band", [1, 24, 1, 5]),
    range(GROUP, "line", "Scanline", [2, 10, 1, 3]),
    range(GROUP, "scanDepth", "Scanline depth", [0, 1, 0.02, 0.55]),
    range(GROUP, "glow", "Bloom size", [0.02, 0.2, 0.005, 0.08]),
    auto(range(GROUP, "bloom", "Bloom", [0, 3, 0.05, 1.6]), [0.8, 2.4]),
    range(GROUP, "vignette", "Vignette", [0, 1.5, 0.05, 0.45]),
    range(GROUP, "seed", "Glitch seed", [0, 99, 1, 7]),
    ...subjectParams(),
    ...toneParams({ contrast: 1.1 }),
    ...finishParams({ grain: 0.04, sourceColor: 0.1 }),
  ],
  passes: [...subjectPasses(), ...tonePasses(), ...signalPasses(), ...phosphorPasses()],
};
