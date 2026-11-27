import { HISTORY } from "@/engine";
import { HISTORY_LENGTH } from "../constants";
import { COPY_MOTION_FRAGMENT } from "../shaders";
import { choice, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { EXTRACT_FRAGMENT } from "./extractFragment";

const MODES = ["difference", "emboss", "glow"];

export const extract: Motion = {
  id: "extract",
  name: "Motion extract",
  tagline: "Everything still disappears; movement draws itself",
  params: [
    slider("moDelay", "Delay (ticks)", [1, 24, 1, 4]),
    slider("moGain", "Gain", [0.5, 10, 0.1, 5]),
    choice("moExtract", "Show", [["difference", "Difference"], ["emboss", "Emboss"], ["glow", "Glow"]], "difference"),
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
      id: "mo-extract",
      label: "motion extract",
      fragment: EXTRACT_FRAGMENT,
      inputs: { u_now: input, u_past: `${HISTORY}mo-past` },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({
        u_delay: Number(params.moDelay),
        u_gain: Number(params.moGain),
        u_mode: optionIndex(MODES, params.moExtract),
      }),
    },
  ],
};
