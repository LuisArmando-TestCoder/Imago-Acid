import { PREVIOUS } from "@/engine";
import { choice, mixPass, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { EXPOSURE_FRAGMENT } from "./exposureFragment";

const MODES = ["blur", "light", "shadow"];

export const exposure: Motion = {
  id: "exposure",
  name: "Long exposure",
  tagline: "The shutter stays open: motion blurs, lights paint",
  params: [
    slider("moShutter", "Shutter", [0.5, 0.995, 0.005, 0.85]),
    choice("moExposure", "Exposure", [["blur", "Motion blur"], ["light", "Light painting"], ["shadow", "Shadow painting"]], "blur"),
    slider("moMix", "Mix", [0, 1, 0.01, 1]),
  ],
  passes: (input) => [
    {
      id: "mo-exposure",
      label: "open shutter",
      fragment: EXPOSURE_FRAGMENT,
      inputs: { u_input: input, u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params }) => ({ u_shutter: Number(params.moShutter), u_mode: optionIndex(MODES, params.moExposure) }),
    },
    mixPass("mo-exposure-mix", input, "mo-exposure", "moMix"),
  ],
};
