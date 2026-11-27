import { finishParams } from "../finish";
import { auto, paletteParam, range } from "../shared";
import { SUBJECT_MASK, subjectParams, subjectPasses } from "../subject";
import { toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { AURA_PALETTES } from "./palettes";
import { colorPasses, glowPasses } from "./passes";

const GROUP = "Aura";

export const aura: Effect = {
  id: "aura",
  name: "Aura",
  tagline: "The subject glows, the world goes dark",
  reference: "references/aura.webp",
  params: [
    paletteParam("palette", "Palette", AURA_PALETTES, "kiss"),
    range(GROUP, "body", "Edge softness", [0.002, 0.03, 0.001, 0.008]),
    range(GROUP, "glow", "Halo size", [0.04, 0.3, 0.005, 0.12]),
    auto(range(GROUP, "halo", "Halo strength", [0, 1, 0.02, 0.55]), [0.3, 0.9]),
    range(GROUP, "core", "Core size", [0.02, 0.15, 0.005, 0.06]),
    range(GROUP, "detail", "Inner detail", [0, 1, 0.02, 0.25]),
    range(GROUP, "spread", "Side blend", [0.05, 0.6, 0.01, 0.3]),
    ...subjectParams(),
    ...toneParams({ contrast: 1 }),
    ...finishParams({ grain: 0.08, sourceColor: 0.1 }),
  ],
  passes: [...subjectPasses(), ...tonePasses(), ...glowPasses(SUBJECT_MASK), ...colorPasses()],
};
