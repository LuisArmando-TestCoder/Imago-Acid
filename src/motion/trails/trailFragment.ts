import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

export const TRAIL_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_now;
uniform sampler2D u_moved;
uniform sampler2D u_previous;
uniform float u_persist;
uniform float u_colour;
uniform float u_hue;
uniform vec2 u_drift;
void main() {
  vec3 now = texture(u_now, v_uv).rgb;
  vec4 before = texture(u_previous, v_uv - u_drift * u_step);
  vec3 old = before.a < 0.5 ? vec3(0.0) : hueRotate(before.rgb, u_hue * u_step) * keepFor(u_persist, u_step);
  float moved = texture(u_moved, v_uv).r;
  float light = max(luma(now), 0.25);
  vec3 colour = u_colour < 0.5 ? now
    : u_colour < 1.5 ? hsv(fract(u_time * 0.35 + v_uv.x * 0.15), 0.9, 1.0) * light * 1.3
    : u_colour < 2.5 ? vec3(light * 1.2)
    : 1.0 - now;
  outColor = vec4(max(old, colour * moved), 1.0);
}`;
