import { choice, mixPass, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { CYCLE_FRAGMENT } from "./cycleFragment";

const MODES = ["shift", "slick", "poster"];

export const cycle: Motion = {
  id: "cycle",
  name: "Colour cycle",
  tagline: "Hues flow through the picture like oil on water",
  params: [
    slider("moSpeed", "Speed °/s", [-360, 360, 5, 90]),
    slider("moBands", "Bands", [0, 6, 0.1, 1.5]),
    choice("moCycle", "Cycle", [["shift", "Hue shift"], ["slick", "Oil slick"], ["poster", "Poster"]], "shift"),
    slider("moSaturate", "Saturation", [0, 2, 0.05, 1.3]),
    slider("moMix", "Mix", [0, 1, 0.01, 1]),
  ],
  passes: (input) => [
    {
      id: "mo-cycle",
      label: "colour cycle",
      fragment: CYCLE_FRAGMENT,
      inputs: { u_input: input },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({
        u_speed: Number(params.moSpeed),
        u_bands: Number(params.moBands),
        u_mode: optionIndex(MODES, params.moCycle),
        u_saturate: Number(params.moSaturate),
      }),
    },
    mixPass("mo-cycle-mix", input, "mo-cycle", "moMix"),
  ],
};
