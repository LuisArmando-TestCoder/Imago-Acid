import { PREVIOUS } from "@/engine";
import { slider } from "../shared";
import type { Motion } from "../types";
import { LIQUID_FRAGMENT } from "./liquidFragment";

export const liquid: Motion = {
  id: "liquid",
  name: "Liquid",
  tagline: "The picture breathes and flows, smearing as it goes",
  params: [
    slider("moAmount", "Flow", [0, 0.06, 0.001, 0.015]),
    slider("moScale", "Ripple size", [1, 24, 0.5, 7]),
    slider("moSpeed", "Speed", [0, 4, 0.05, 1]),
    slider("moSmear", "Smear", [0, 0.98, 0.01, 0.8]),
    slider("moHue", "Hue drift °", [-12, 12, 0.5, 0]),
  ],
  passes: (input) => [
    {
      id: "mo-liquid",
      label: "liquid",
      fragment: LIQUID_FRAGMENT,
      inputs: { u_input: input, u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params }) => ({
        u_amount: Number(params.moAmount),
        u_scale: Number(params.moScale),
        u_speed: Number(params.moSpeed),
        u_smear: Number(params.moSmear),
        u_hue: Number(params.moHue),
      }),
    },
  ],
};
