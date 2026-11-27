import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

/** Psychedelic colour cycling: hues flow through the picture over time, banded by brightness. */
export const CYCLE_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_input;
uniform float u_speed;
uniform float u_bands;
uniform float u_mode;
uniform float u_saturate;
void main() {
  vec4 now = texture(u_input, v_uv);
  float light = luma(now.rgb);
  float phase = u_time * u_speed / 360.0 + light * u_bands;
  vec3 turned = hueRotate(now.rgb, phase * 360.0);
  vec3 slick = hsv(fract(phase), 0.85, 1.0) * (0.25 + light);
  vec3 poster = hsv(fract(floor(light * 6.0) / 6.0 + u_time * u_speed / 360.0), 0.9, 0.35 + floor(light * 4.0) / 4.0);
  vec3 cycled = u_mode < 0.5 ? turned : u_mode < 1.5 ? slick : poster;
  outColor = vec4(clamp(mix(vec3(luma(cycled)), cycled, u_saturate), 0.0, 1.0), now.a);
}`;
