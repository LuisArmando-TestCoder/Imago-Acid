import { HISTORY } from "@/engine";
import { HISTORY_LENGTH } from "../constants";
import { COPY_MOTION_FRAGMENT } from "../shaders";
import { choice, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { SLITSCAN_FRAGMENT } from "./slitscanFragment";

const DIRECTIONS = ["down", "up", "right", "left", "out", "luma"];

export const slitscan: Motion = {
  id: "slitscan",
  name: "Slit-scan",
  tagline: "Time laid across space: every row a different moment",
  params: [
    slider("moDepth", "Depth (ticks)", [2, HISTORY_LENGTH - 1, 1, 30]),
    choice(
      "moDirection",
      "Older towards",
      [["down", "Bottom"], ["up", "Top"], ["right", "Right"], ["left", "Left"], ["out", "Edges"], ["luma", "Brights"]],
      "down",
    ),
  ],
  passes: (input) => [
    {
      id: "mo-past",
      label: "frame history",
      fragment: COPY_MOTION_FRAGMENT,
      inputs: { u_input: input },
      scale: "work",
      preview: "rgb",
      hidden: true,
      keep: HISTORY_LENGTH,
    },
    {
      id: "mo-slitscan",
      label: "slit-scan",
      fragment: SLITSCAN_FRAGMENT,
      inputs: { u_now: input, u_past: `${HISTORY}mo-past` },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({ u_depth: Number(params.moDepth), u_direction: optionIndex(DIRECTIONS, params.moDirection) }),
    },
  ],
};
