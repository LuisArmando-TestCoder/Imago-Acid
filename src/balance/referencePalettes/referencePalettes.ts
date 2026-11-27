import type { ColorStop, Palettes } from "@/engine";
import { accentOf } from "../accentOf";
import { rampOf } from "../rampOf";
import { regionOf } from "../regionOf";

/** The frame's edge, minus the bottom (where subjects usually stand): the backdrop. */
const EDGE = 0.14;
const CORE = 0.25;

/**
 * Colour ramps read off a square reference image, by region. Effects choose the ones that match
 * their structure: `whole` for a single ramp, `left`/`right` for two-sided light, `center`/`border`
 * for figure and backdrop, `dark`/`light`/`accent` for single colours.
 */
export function referencePalettes(rgba: Float32Array, side: number): Palettes {
  const whole = rampOf(rgba);
  const single = (stop: ColorStop | undefined): ColorStop[] => (stop ? [{ at: 0, color: stop.color }] : []);
  return {
    whole,
    left: rampOf(regionOf(rgba, side, (x) => x < 0.5)),
    right: rampOf(regionOf(rgba, side, (x) => x >= 0.5)),
    center: rampOf(regionOf(rgba, side, (x, y) => Math.abs(x - 0.5) < CORE && Math.abs(y - 0.5) < CORE)),
    border: rampOf(regionOf(rgba, side, (x, y) => x < EDGE || x > 1 - EDGE || y < EDGE)),
    dark: single(whole[0]),
    light: single(whole.at(-1)),
    accent: [{ at: 0, color: accentOf(rgba) }],
  };
}
