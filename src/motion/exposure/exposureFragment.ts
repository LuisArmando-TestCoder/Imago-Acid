import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

export const EXPOSURE_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_input;
uniform sampler2D u_previous;
uniform float u_shutter;
uniform float u_mode;
void main() {
  vec4 now = texture(u_input, v_uv);
  vec3 before = orNow(texture(u_previous, v_uv), now).rgb;
  float keep = keepFor(u_shutter, u_step);
  vec3 open = u_mode < 0.5 ? mix(now.rgb, before, keep)
    : u_mode < 1.5 ? max(now.rgb, before * mix(1.0, keep, 0.35))
    : min(now.rgb, mix(vec3(1.0), before, mix(1.0, keep, 0.35)));
  outColor = vec4(open, 1.0);
}`;
