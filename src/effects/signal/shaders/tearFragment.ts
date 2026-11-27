import { FRAGMENT_HEADER } from "@/engine";

/**
 * Analog signal damage: bands of u_band 3px-rows slip sideways (tears) and every row streaks to
 * the right, like a CRT that cannot quite hold sync. u_smear is a fraction of the width.
 */
export const TEAR_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_smear;
uniform float u_tear;
uniform float u_band;
uniform float u_seed;
const int STREAK_TAPS = 12;
float hash(float n) {
  return fract(sin(n * 12.9898 + u_seed * 78.233) * 43758.5453);
}
void main() {
  float row = floor(gl_FragCoord.y / 3.0);
  float torn = step(1.0 - u_tear, hash(floor(row / max(u_band, 1.0)) + 0.37));
  vec2 uv = v_uv + vec2((hash(row) - 0.5) * u_smear * 2.0 * torn, 0.0);
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = 0; i < STREAK_TAPS; i++) {
    float weight = exp(-float(i) * 0.3);
    sum += texture(u_input, uv - vec2(float(i) * u_smear / float(STREAK_TAPS), 0.0)) * weight;
    total += weight;
  }
  outColor = sum / total;
}`;
