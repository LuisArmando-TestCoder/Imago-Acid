import { finishParams } from "../finish";
import { auto, paletteParam, range } from "../shared";
import { subjectParams, subjectPasses } from "../subject";
import { toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { PRISM_GLASSES } from "./glasses";
import { glassPasses, lightPasses } from "./passes";

const GROUP = "Prism";

export const prism: Effect = {
  id: "prism",
  name: "Prism",
  tagline: "Glass body, thin-film light, stardust inside",
  reference: "references/prism.webp",
  params: [
    paletteParam("glass", "Glass", PRISM_GLASSES, "aqua"),
    range(GROUP, "relief", "Smoothness", [0, 0.03, 0.001, 0.012]),
    range(GROUP, "film", "Iridescence", [0, 2.5, 0.05, 1.3]),
    range(GROUP, "bands", "Film bands", [0.2, 6, 0.1, 1.6]),
    range(GROUP, "shift", "Spectrum shift", [0, 1, 0.01, 0]),
    range(GROUP, "specular", "Specular", [0, 2, 0.05, 0.7]),
    range(GROUP, "shine", "Specular tightness", [2, 24, 1, 16]),
    range(GROUP, "split", "Prism split", [0, 0.03, 0.001, 0.006]),
    auto(range(GROUP, "glassBloom", "Bloom", [0, 2, 0.05, 1]), [0.5, 1.5]),
    range(GROUP, "stars", "Stardust", [0, 3, 0.05, 1]),
    range(GROUP, "dust", "Film dust", [0, 3, 0.05, 1]),
    ...subjectParams(),
    ...toneParams({ contrast: 1.05, local: 0.15, adapt: 0.4 }),
    ...finishParams({ grain: 0.05, sourceColor: 0.1 }),
  ],
  passes: [...subjectPasses(), ...tonePasses(), ...glassPasses(), ...lightPasses()],
};
