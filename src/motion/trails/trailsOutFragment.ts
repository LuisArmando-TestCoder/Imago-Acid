import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

export const TRAILS_OUT_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_now;
uniform sampler2D u_trail;
uniform float u_dim;
void main() {
  vec4 now = texture(u_now, v_uv);
  vec3 trail = texture(u_trail, v_uv).rgb;
  outColor = vec4(screen(now.rgb * (1.0 - u_dim), trail), now.a);
}`;
