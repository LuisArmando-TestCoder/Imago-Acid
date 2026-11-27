import { PREVIOUS } from "@/engine";
import { choice, mixPass, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { GHOST_FRAGMENT } from "./ghostFragment";

const BLENDS = ["lighten", "screen", "difference", "darken"];

export const ghost: Motion = {
  id: "ghost",
  name: "Ghost",
  tagline: "Every frame leaves an echo of itself behind",
  params: [
    slider("moPersist", "Persistence", [0.5, 0.995, 0.005, 0.92]),
    choice("moBlend", "Echo blend", [["lighten", "Lighten"], ["screen", "Screen"], ["difference", "Difference"], ["darken", "Darken"]], "lighten"),
    slider("moHue", "Hue drift °", [-12, 12, 0.5, 0]),
    slider("moDriftX", "Drift →", [-0.01, 0.01, 0.0005, 0]),
    slider("moDriftY", "Drift ↑", [-0.01, 0.01, 0.0005, 0.0015]),
    slider("moMix", "Mix", [0, 1, 0.01, 1]),
  ],
  passes: (input) => [
    {
      id: "mo-ghost",
      label: "ghost echoes",
      fragment: GHOST_FRAGMENT,
      inputs: { u_input: input, u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params }) => ({
        u_persist: Number(params.moPersist),
        u_blend: optionIndex(BLENDS, params.moBlend),
        u_hue: Number(params.moHue),
        u_drift: [Number(params.moDriftX), Number(params.moDriftY)],
      }),
    },
    mixPass("mo-ghost-mix", input, "mo-ghost", "moMix"),
  ],
};
