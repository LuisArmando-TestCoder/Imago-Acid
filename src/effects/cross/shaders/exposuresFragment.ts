import { FRAGMENT_HEADER } from "@/engine";

/**
 * Multiple exposure: u_count copies along a shaky arc (a shift plus a small twist about the
 * centre), averaged with the first exposure strongest (u_lead), as if the camera moved mid-shot.
 */
export const EXPOSURES_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_count;
uniform float u_lead;
uniform vec2 u_shift;
uniform float u_twist;
const int MAX_EXPOSURES = 6;
vec2 moved(vec2 uv, float t) {
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float angle = u_twist * t;
  p = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p;
  return p / aspect + 0.5 + u_shift * t;
}
void main() {
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < MAX_EXPOSURES; i++) {
    if (float(i) >= u_count) break;
    float t = u_count > 1.0 ? float(i) / (u_count - 1.0) - 0.5 : 0.0;
    float weight = i == 0 ? u_lead : 1.0;
    sum += texture(u_input, moved(v_uv, t)).rgb * weight;
    total += weight;
  }
  outColor = vec4(sum / total, 1.0);
}`;
