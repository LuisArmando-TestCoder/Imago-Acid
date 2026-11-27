import { finishParams } from "../finish";
import { paletteParam, range } from "../shared";
import { toneParams } from "../tone";
import type { Effect } from "../types";
import { INK_SETS } from "./inkSets";
import { pressPasses, printPasses } from "./passes";

const GROUP = "Riso";

export const riso: Effect = {
  id: "riso",
  name: "Riso",
  tagline: "Tone in bands, bands in ink, plates a little off",
  reference: "references/riso.webp",
  params: [
    paletteParam("inks", "Inks", INK_SETS, "coral"),
    range(GROUP, "smooth", "Smooth", [0, 0.02, 0.001, 0.005]),
    range(GROUP, "levels", "Bands", [2, 8, 1, 5]),
    range(GROUP, "softness", "Band softness", [0, 0.5, 0.01, 0.24]),
    range(GROUP, "spread", "Ink spread", [0, 0.015, 0.0005, 0.006]),
    range(GROUP, "shift", "Misregister", [0, 0.015, 0.0005, 0.004]),
    range(GROUP, "shiftAngle", "Misregister angle", [0, 360, 5, 20]),
    range(GROUP, "paper", "Paper", [0, 1, 0.02, 0.22]),
    range(GROUP, "paperScale", "Paper blotch size", [0.01, 0.2, 0.005, 0.05]),
    ...toneParams({ contrast: 1.2 }),
    ...finishParams({ grain: 0.05, sourceColor: 0.1 }),
  ],
  passes: [...printPasses(), ...pressPasses()],
};
