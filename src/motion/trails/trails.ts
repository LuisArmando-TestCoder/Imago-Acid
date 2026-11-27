import { PREVIOUS } from "@/engine";
import { COPY_MOTION_FRAGMENT } from "../shaders";
import { choice, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { MOVED_FRAGMENT } from "./movedFragment";
import { TRAIL_FRAGMENT } from "./trailFragment";
import { TRAILS_OUT_FRAGMENT } from "./trailsOutFragment";

const COLOURS = ["own", "rainbow", "light", "inverse"];

export const trails: Motion = {
  id: "trails",
  name: "Trails",
  tagline: "Only what moves leaves a trail of its own movement",
  params: [
    slider("moPersist", "Trail length", [0.8, 0.995, 0.001, 0.95]),
    slider("moThreshold", "Motion threshold", [0.01, 0.4, 0.005, 0.08]),
    choice("moTrailColour", "Trail colour", [["own", "Own colour"], ["rainbow", "Rainbow"], ["light", "Light"], ["inverse", "Inverse"]], "own"),
    slider("moHue", "Hue drift °", [-12, 12, 0.5, 0]),
    slider("moDriftX", "Drift →", [-0.01, 0.01, 0.0005, 0]),
    slider("moDriftY", "Drift ↑", [-0.01, 0.01, 0.0005, 0]),
    slider("moDim", "Dim the rest", [0, 1, 0.01, 0.2]),
  ],
  passes: (input) => [
    {
      id: "mo-before",
      label: "last frame",
      fragment: COPY_MOTION_FRAGMENT,
      inputs: { u_input: input },
      scale: "work",
      preview: "rgb",
      hidden: true,
      feedback: true,
    },
    {
      id: "mo-moved",
      label: "what moved",
      fragment: MOVED_FRAGMENT,
      inputs: { u_now: input, u_before: `${PREVIOUS}:mo-before` },
      scale: "work",
      preview: "mask",
      uniforms: ({ params }) => ({ u_threshold: Number(params.moThreshold) }),
    },
    {
      id: "mo-trail",
      label: "trails",
      fragment: TRAIL_FRAGMENT,
      inputs: { u_now: input, u_moved: "mo-moved", u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params }) => ({
        u_persist: Number(params.moPersist),
        u_colour: optionIndex(COLOURS, params.moTrailColour),
        u_hue: Number(params.moHue),
        u_drift: [Number(params.moDriftX), Number(params.moDriftY)],
      }),
    },
    {
      id: "mo-trails-out",
      label: "trails over the picture",
      fragment: TRAILS_OUT_FRAGMENT,
      inputs: { u_now: input, u_trail: "mo-trail" },
      scale: "full",
      preview: "rgb",
      uniforms: ({ params }) => ({ u_dim: Number(params.moDim) }),
    },
  ],
};
