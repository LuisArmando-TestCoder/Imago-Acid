import { finishParams } from "../finish";
import { auto, paletteParam, range } from "../shared";
import { toneParams } from "../tone";
import type { Effect } from "../types";
import { burnPasses, firePasses } from "./passes";
import { EMBER_RAMPS } from "./ramps";

const GROUP = "Ember";

export const ember: Effect = {
  id: "ember",
  name: "Ember",
  tagline: "Lit from inside, every strand on fire",
  reference: "references/ember.webp",
  params: [
    paletteParam("ramp", "Ramp", EMBER_RAMPS, "ember"),
    range(GROUP, "lines", "Strand glow", [0, 4, 0.05, 1.6]),
    range(GROUP, "width", "Strand width", [0.5, 4, 0.1, 1.5]),
    range(GROUP, "solarize", "Solarize", [0, 1, 0.02, 0.14]),
    range(GROUP, "pivot", "Solarize pivot", [0.2, 0.7, 0.01, 0.42]),
    range(GROUP, "bloom", "Bloom size", [0, 0.15, 0.005, 0.05]),
    auto(range(GROUP, "bloomStrength", "Bloom", [0, 1, 0.02, 0.3]), [0.1, 0.6]),
    range(GROUP, "vignette", "Falloff", [0, 1, 0.02, 0.55]),
    ...toneParams({ contrast: 1.1 }),
    ...finishParams({ grain: 0.14, sourceColor: 0.1 }),
  ],
  passes: [...burnPasses(), ...firePasses()],
};
