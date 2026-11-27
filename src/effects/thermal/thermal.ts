import { blurPasses, sourcePass } from "@/engine";
import { finishParams, finishPasses } from "../finish";
import { auto, numberParam, paletteParam, range, shortSide, stopUniforms } from "../shared";
import { TONE, toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { THERMAL_PALETTES } from "./palettes";
import { HEAT_FRAGMENT } from "./shaders/heatFragment";
import { thermalPalette } from "./thermalPalette";

const GROUP = "Thermal";

export const thermal: Effect = {
  id: "thermal",
  name: "Thermal",
  tagline: "Light read as heat",
  params: [
    paletteParam("palette", "Palette", THERMAL_PALETTES, "iron"),
    range(GROUP, "soften", "Soften", [0, 0.05, 0.001, 0.01]),
    auto(range(GROUP, "shift", "Heat shift", [-0.4, 0.4, 0.01, 0]), [-0.2, 0.2]),
    ...toneParams({ contrast: 1.3 }),
    ...finishParams({ grain: 0.05, sourceColor: 0 }),
  ],
  passes: [
    sourcePass("source", "source", "full"),
    ...tonePasses(),
    ...blurPasses({
      id: "soft",
      label: "soften",
      input: TONE,
      scale: "full",
      preview: "mask",
      radius: ({ params, full }) => numberParam(params, "soften") * shortSide(full),
    }),
    {
      id: "heat",
      label: "heat map",
      fragment: HEAT_FRAGMENT,
      inputs: { u_input: "soft" },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => ({
        u_shift: numberParam(context.params, "shift"),
        ...stopUniforms("u_heat", thermalPalette(context)),
      }),
    },
    ...finishPasses("heat"),
  ],
};
