import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

export const HOLD_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_input;
uniform sampler2D u_previous;
uniform float u_update;
void main() {
  vec4 now = texture(u_input, v_uv);
  vec4 held = texture(u_previous, v_uv);
  outColor = vec4((u_update > 0.5 || held.a < 0.5 ? now : held).rgb, 1.0);
}`;
