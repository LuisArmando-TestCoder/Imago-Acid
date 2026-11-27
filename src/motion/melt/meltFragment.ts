import { FRAGMENT_HEADER } from "@/engine";
import { MAX_FLOW } from "../constants";
import { MOTION_GLSL } from "../shaders";

/** Datamosh: last frame's pixels pushed along this frame's motion, refreshed only now and then. */
export const MELT_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_now;
uniform sampler2D u_flow;
uniform sampler2D u_previous;
uniform vec2 u_flowResolution;
uniform float u_smear;
uniform float u_bleed;
uniform float u_blocks;
uniform float u_keyframe;
void main() {
  vec2 cell = u_blocks > 0.5 ? (floor(v_uv * u_blocks) + 0.5) / u_blocks : v_uv;
  vec2 flow = (texture(u_flow, cell).rg - 0.5) * ${(2 * MAX_FLOW).toFixed(1)} / u_flowResolution;
  vec4 now = texture(u_now, v_uv);
  vec4 before = texture(u_previous, v_uv - flow * u_smear * max(u_step, 1.0));
  float refresh = before.a < 0.5 || u_keyframe > 0.5 ? 1.0 : 1.0 - pow(1.0 - u_bleed, u_step);
  outColor = vec4(mix(before.rgb, now.rgb, refresh), 1.0);
}`;
