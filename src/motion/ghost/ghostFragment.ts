import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

export const GHOST_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_input;
uniform sampler2D u_previous;
uniform float u_persist;
uniform float u_blend;
uniform float u_hue;
uniform vec2 u_drift;
void main() {
  vec4 now = texture(u_input, v_uv);
  vec4 before = orNow(texture(u_previous, v_uv - u_drift * u_step), now);
  vec3 echo = hueRotate(before.rgb, u_hue * u_step) * keepFor(u_persist, u_step);
  vec3 lit = u_blend < 0.5 ? max(now.rgb, echo)
    : u_blend < 1.5 ? screen(now.rgb, echo * 0.6)
    : u_blend < 2.5 ? abs(now.rgb - echo)
    : min(now.rgb, echo + (1.0 - keepFor(u_persist, u_step)));
  outColor = vec4(lit, 1.0);
}`;
