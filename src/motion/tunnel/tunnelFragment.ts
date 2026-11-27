import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

/** Video feedback: last frame, zoomed, turned and recoloured, seen through the bright (or dark) parts of this one. */
export const TUNNEL_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_input;
uniform sampler2D u_previous;
uniform float u_zoom;
uniform float u_rotate;
uniform float u_hue;
uniform float u_persist;
uniform float u_keyMode;
uniform float u_key;
uniform float u_symmetry;
uniform vec2 u_drift;
vec2 feedbackUv(vec2 uv) {
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  if (u_symmetry > 1.5) {
    float slice = 6.2831853 / u_symmetry;
    float a = mod(atan(p.y, p.x), slice);
    a = abs(a - slice * 0.5);
    p = length(p) * vec2(cos(a), sin(a));
  }
  float turn = radians(u_rotate) * u_step;
  p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p / pow(u_zoom, u_step);
  return mirror(p / vec2(aspect, 1.0) + 0.5 - u_drift * u_step);
}
void main() {
  vec4 now = texture(u_input, v_uv);
  vec4 before = orNow(texture(u_previous, feedbackUv(v_uv)), now);
  vec3 echo = hueRotate(before.rgb, u_hue * u_step) * keepFor(u_persist, u_step);
  float light = luma(now.rgb);
  float key = u_keyMode < 0.5 ? smoothstep(u_key - 0.08, u_key + 0.08, light)
    : u_keyMode < 1.5 ? 1.0 - smoothstep(u_key - 0.08, u_key + 0.08, light)
    : 0.0;
  vec3 seen = u_keyMode < 2.5 && u_keyMode > 1.5 ? max(now.rgb, echo) : mix(echo, now.rgb, key);
  outColor = vec4(seen, 1.0);
}`;
