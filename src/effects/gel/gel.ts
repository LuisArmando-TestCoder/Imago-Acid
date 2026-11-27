import { finishParams } from "../finish";
import { auto, paletteParam, range } from "../shared";
import { subjectParams, subjectPasses } from "../subject";
import { toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { GELS } from "./gels";
import { gelPasses, lensPasses } from "./passes";

const GROUP = "Gel";

export const gel: Effect = {
  id: "gel",
  name: "Gel",
  tagline: "Two coloured lights, a soft lens, a second exposure",
  reference: "references/gel.webp",
  params: [
    paletteParam("gel", "Gels", GELS, "sunset"),
    range(GROUP, "feather", "Feather", [0, 0.06, 0.002, 0.016]),
    range(GROUP, "light", "Wash angle", [0, 360, 5, 40]),
    auto(range(GROUP, "washTone", "Wash shading", [0, 0.8, 0.02, 0.16]), [0, 0.5]),
    range(GROUP, "ghost", "Ghost", [0, 1, 0.02, 0.35]),
    range(GROUP, "ghostShift", "Ghost shift", [0, 0.15, 0.002, 0.04]),
    range(GROUP, "ghostAngle", "Ghost angle", [0, 360, 5, 120]),
    range(GROUP, "defocus", "Defocus", [0, 0.04, 0.001, 0.013]),
    ...subjectParams(),
    ...toneParams({ contrast: 1.2 }),
    ...finishParams({ grain: 0.03, sourceColor: 0.1 }),
  ],
  passes: [...subjectPasses(), ...tonePasses(), ...gelPasses(), ...lensPasses()],
};
