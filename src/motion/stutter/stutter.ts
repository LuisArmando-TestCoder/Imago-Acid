import { PREVIOUS } from "@/engine";
import { choice, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { HOLD_FRAGMENT } from "./holdFragment";
import { STROBE_FRAGMENT } from "./strobeFragment";

const FLASHES = ["white", "invert", "black"];

export const stutter: Motion = {
  id: "stutter",
  name: "Stutter",
  tagline: "Frames held and dropped, with a strobe on every new one",
  params: [
    slider("moRate", "Frames per second", [1, 30, 0.5, 8]),
    slider("moFlash", "Strobe", [0, 1, 0.01, 0]),
    choice("moFlashMode", "Strobe colour", [["white", "White"], ["invert", "Invert"], ["black", "Black"]], "white"),
    slider("moJolt", "Jolt", [0, 0.04, 0.001, 0]),
  ],
  passes: (input) => [
    {
      id: "mo-hold",
      label: "held frame",
      fragment: HOLD_FRAGMENT,
      inputs: { u_input: input, u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params, time, step }) => {
        const rate = Number(params.moRate);
        const newHold = Math.floor(time * rate) !== Math.floor((time - step / 60) * rate);
        return { u_update: step === 0 || newHold ? 1 : 0 };
      },
    },
    {
      id: "mo-strobe",
      label: "strobe",
      fragment: STROBE_FRAGMENT,
      inputs: { u_held: "mo-hold" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params, time }) => {
        const beat = time * Number(params.moRate);
        const seed = Math.floor(beat);
        const jolt = Number(params.moJolt);
        const wobble = (n: number): number => (((Math.sin(seed * n) * 43758.5453) % 1) + 1) % 1 - 0.5;
        return {
          u_flash: Number(params.moFlash),
          u_flashMode: optionIndex(FLASHES, params.moFlashMode),
          u_phase: beat - seed,
          u_jolt: [wobble(12.9898) * jolt, wobble(78.233) * jolt],
        };
      },
    },
  ],
};
