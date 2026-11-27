import { FRAGMENT_HEADER } from "@/engine";
import { HISTORY_GLSL, MOTION_GLSL } from "../shaders";

/** Colour channels (or tinted echoes) from three moments: anything moving splits into a rainbow. */
export const TIMESPLIT_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
${HISTORY_GLSL}
uniform sampler2D u_now;
uniform float u_delay;
uniform float u_mode;
void main() {
  vec4 now = texture(u_now, v_uv);
  vec3 one = pastAt(v_uv, u_delay).rgb;
  vec3 two = pastAt(v_uv, u_delay * 2.0).rgb;
  vec3 split = u_mode < 0.5 ? vec3(now.r, one.g, two.b)
    : u_mode < 1.5 ? vec3(two.r, one.g, now.b)
    : screen(now.rgb * 0.8, screen(hueRotate(one, 120.0) * 0.55, hueRotate(two, 240.0) * 0.4));
  outColor = vec4(split, now.a);
}`;
