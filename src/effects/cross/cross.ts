import { finishParams } from "../finish";
import { auto, paletteParam, range } from "../shared";
import { subjectParams, subjectPasses } from "../subject";
import { toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { crossPasses, filmPasses } from "./passes";
import { CROSS_STOCKS } from "./stocks";

const GROUP = "Cross";

export const cross: Effect = {
  id: "cross",
  name: "Cross",
  tagline: "Cross-processed, shaken, haloed in red",
  reference: "references/cross.webp",
  params: [
    paletteParam("stock", "Stock", CROSS_STOCKS, "cross"),
    range(GROUP, "swing", "Highlight swing", [0, 1, 0.02, 0.85]),
    range(GROUP, "exposures", "Exposures", [1, 6, 1, 3]),
    range(GROUP, "lead", "First exposure", [1, 4, 0.1, 1.6]),
    range(GROUP, "shake", "Shake", [0, 0.08, 0.002, 0.025]),
    range(GROUP, "twist", "Twist", [-10, 10, 0.25, 2]),
    range(GROUP, "halation", "Halation size", [0.01, 0.2, 0.005, 0.06]),
    auto(range(GROUP, "halationStrength", "Halation", [0, 1.5, 0.05, 0.6]), [0.2, 1.1]),
    ...subjectParams(),
    ...toneParams({ contrast: 1.15 }),
    ...finishParams({ grain: 0.05, sourceColor: 0.1 }),
  ],
  passes: [...subjectPasses(), ...tonePasses(), ...crossPasses(), ...filmPasses()],
};
