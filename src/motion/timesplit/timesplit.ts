import { HISTORY } from "@/engine";
import { HISTORY_LENGTH } from "../constants";
import { COPY_MOTION_FRAGMENT } from "../shaders";
import { choice, mixPass, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { TIMESPLIT_FRAGMENT } from "./timesplitFragment";

const MODES = ["rgb", "bgr", "echoes"];

export const timesplit: Motion = {
  id: "timesplit",
  name: "Time split",
  tagline: "Red now, green a moment ago, blue before that",
  params: [
    slider("moDelay", "Delay (ticks)", [1, Math.floor((HISTORY_LENGTH - 1) / 2), 1, 6]),
    choice("moSplit", "Split", [["rgb", "R · G · B"], ["bgr", "B · G · R"], ["echoes", "Tinted echoes"]], "rgb"),
    slider("moMix", "Mix", [0, 1, 0.01, 1]),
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
      id: "mo-timesplit",
      label: "time split",
      fragment: TIMESPLIT_FRAGMENT,
      inputs: { u_now: input, u_past: `${HISTORY}mo-past` },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({ u_delay: Number(params.moDelay), u_mode: optionIndex(MODES, params.moSplit) }),
    },
    mixPass("mo-timesplit-mix", input, "mo-timesplit", "moMix"),
  ],
};
