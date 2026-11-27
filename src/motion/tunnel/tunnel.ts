import { PREVIOUS } from "@/engine";
import { choice, optionIndex, slider } from "../shared";
import type { Motion } from "../types";
import { TUNNEL_FRAGMENT } from "./tunnelFragment";

const KEYS = ["bright", "dark", "lighten"];

export const tunnel: Motion = {
  id: "tunnel",
  name: "Feedback tunnel",
  tagline: "A camera filming its own screen: infinite, turning, psychedelic",
  params: [
    slider("moZoom", "Zoom per tick", [0.97, 1.03, 0.0005, 1.012]),
    slider("moRotate", "Turn per tick °", [-3, 3, 0.05, 0.6]),
    slider("moHue", "Hue drift °", [-12, 12, 0.5, 2]),
    slider("moPersist", "Persistence", [0.8, 0.999, 0.001, 0.97]),
    choice("moKeyMode", "Seen through", [["bright", "Bright parts"], ["dark", "Dark parts"], ["lighten", "Lighten"]], "bright"),
    slider("moKey", "Key level", [0, 1, 0.01, 0.4]),
    choice("moSymmetry", "Symmetry", [["1", "Off"], ["2", "2"], ["3", "3"], ["4", "4"], ["6", "6"], ["8", "8"]], "1"),
    slider("moDriftX", "Drift →", [-0.01, 0.01, 0.0005, 0]),
    slider("moDriftY", "Drift ↑", [-0.01, 0.01, 0.0005, 0]),
  ],
  passes: (input) => [
    {
      id: "mo-tunnel",
      label: "feedback tunnel",
      fragment: TUNNEL_FRAGMENT,
      inputs: { u_input: input, u_previous: PREVIOUS },
      scale: "full",
      preview: "rgb",
      feedback: true,
      uniforms: ({ params }) => ({
        u_zoom: Number(params.moZoom),
        u_rotate: Number(params.moRotate),
        u_hue: Number(params.moHue),
        u_persist: Number(params.moPersist),
        u_keyMode: optionIndex(KEYS, params.moKeyMode),
        u_key: Number(params.moKey),
        u_symmetry: Number(params.moSymmetry),
        u_drift: [Number(params.moDriftX), Number(params.moDriftY)],
      }),
    },
  ],
};
