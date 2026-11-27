import { blurPasses, sourcePass } from "@/engine";
import { finishParams, finishPasses } from "../finish";
import { auto, numberParam, paletteParam, range, shortSide } from "../shared";
import { TONE, toneParams, tonePasses } from "../tone";
import type { Effect } from "../types";
import { ditherInks } from "./ditherInks";
import { DITHER_INKS } from "./inks";
import { BLOOM_FRAGMENT } from "./shaders/bloomFragment";
import { DITHER_FRAGMENT } from "./shaders/ditherFragment";

const GROUP = "Dither";

export const dither: Effect = {
  id: "dither",
  name: "Dither",
  tagline: "Two inks, an 8×8 matrix, a little bloom",
  params: [
    paletteParam("inks", "Inks", DITHER_INKS, "acid"),
    range(GROUP, "cell", "Dot size", [1, 12, 1, 3]),
    range(GROUP, "bloom", "Bloom size", [0, 0.08, 0.002, 0.02]),
    auto(range(GROUP, "strength", "Bloom", [0, 1.5, 0.05, 0.6]), [0.2, 1.1]),
    ...toneParams({ contrast: 1.2 }),
    ...finishParams({ grain: 0, sourceColor: 0 }),
  ],
  passes: [
    sourcePass("source", "source", "full"),
    ...tonePasses(),
    {
      id: "dots",
      label: "bayer 8×8",
      fragment: DITHER_FRAGMENT,
      inputs: { u_input: TONE },
      scale: "full",
      preview: "rgb",
      uniforms: (context) => {
        const inks = ditherInks(context);
        const cell = Math.max(1, numberParam(context.params, "cell"));
        return { u_cell: cell, u_ink: inks.ink, u_paper: inks.paper };
      },
    },
    ...blurPasses({
      id: "halo",
      label: "phosphor",
      input: "dots",
      scale: "full",
      preview: "rgb",
      radius: ({ params, full }) => numberParam(params, "bloom") * shortSide(full),
    }),
    {
      id: "bloom",
      label: "bloom",
      fragment: BLOOM_FRAGMENT,
      inputs: { u_base: "dots", u_bloom: "halo" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({ u_strength: numberParam(params, "strength") }),
    },
    ...finishPasses("bloom"),
  ],
};
