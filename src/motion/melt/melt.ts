import { PREVIOUS } from "@/engine";
import { COPY_MOTION_FRAGMENT } from "../shaders";
import { choice, slider } from "../shared";
import type { Motion } from "../types";
import { FLOW_FRAGMENT } from "./flowFragment";
import { MELT_FRAGMENT } from "./meltFragment";

export const melt: Motion = {
  id: "melt",
  name: "Melt",
  tagline: "Datamosh: the picture smears along its own movement",
  params: [
    slider("moSmear", "Smear", [0, 4, 0.05, 1.5]),
    slider("moBleed", "Bleed per tick", [0, 0.3, 0.005, 0.03]),
    choice("moBlocks", "Blocks", [["0", "Smooth"], ["64", "Fine"], ["32", "Medium"], ["16", "Coarse"]], "32"),
    slider("moKeyframe", "Keyframe every (s)", [0, 6, 0.1, 2]),
  ],
  passes: (input) => [
    {
      id: "mo-before",
      label: "last frame",
      fragment: COPY_MOTION_FRAGMENT,
      inputs: { u_input: input },
      scale: "low",
      preview: "rgb",
      hidden: true,
      feedback: true,
    },
    {
      id: "mo-flow",
      label: "optical flow",
      fragment: FLOW_FRAGMENT,
      inputs: { u_now: input, u_before: `${PREVIOUS}:mo-before` },
      scale: "low",
      preview: "rgb",
    },
    {
      id: "mo-melt",
      label: "melt",
      fragment: MELT_FRAGMENT,
      inputs: { u_now: input, u_flow: "mo-flow", u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params, low, time, step }) => {
        const every = Number(params.moKeyframe);
        const crossed = every > 0 && Math.floor(time / every) !== Math.floor((time - step / 60) / every);
        return {
          u_flowResolution: [low.width, low.height],
          u_smear: Number(params.moSmear),
          u_bleed: Number(params.moBleed),
          u_blocks: Number(params.moBlocks),
          u_keyframe: crossed || step === 0 ? 1 : 0,
        };
      },
    },
  ],
};
