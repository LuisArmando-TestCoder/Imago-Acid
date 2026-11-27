import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

/** The picture breathes and flows like liquid; what it leaves behind smears and fades. */
export const LIQUID_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_input;
uniform sampler2D u_previous;
uniform float u_amount;
uniform float u_scale;
uniform float u_speed;
uniform float u_smear;
uniform float u_hue;
vec2 flow(vec2 uv) {
  float t = u_time * u_speed;
  vec2 q = vec2(sin(uv.y * u_scale + t + sin(uv.x * u_scale * 0.7 - t * 0.6)),
                cos(uv.x * u_scale * 1.1 - t * 0.8 + cos(uv.y * u_scale * 0.6 + t)));
  return q * u_amount;
}
void main() {
  vec2 offset = flow(v_uv);
  vec4 now = texture(u_input, mirror(v_uv + offset));
  vec4 before = orNow(texture(u_previous, mirror(v_uv + offset * 0.5)), now);
  vec3 smear = hueRotate(before.rgb, u_hue * u_step) * keepFor(u_smear, u_step);
  outColor = vec4(max(now.rgb, smear), 1.0);
}`;
