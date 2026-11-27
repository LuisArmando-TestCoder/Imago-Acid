import { FRAGMENT_HEADER } from "./fragmentHeader";

/**
 * One axis of a separable gaussian. u_radius is in pixels of this pass's output. Taps are spaced
 * at most MAX_STRIDE pixels apart (linear filtering covers the gap); sparser sampling shows up
 * as a grid in wide halos.
 */
export const BLUR_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform vec2 u_direction;
uniform float u_radius;
const int MAX_TAPS = 48;
const float MAX_STRIDE = 2.0;
void main() {
  if (u_radius < 0.5) {
    outColor = texture(u_input, v_uv);
    return;
  }
  vec2 texel = u_direction / u_resolution;
  int taps = min(MAX_TAPS, int(ceil(u_radius / MAX_STRIDE)));
  float sigma = u_radius / 2.0;
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -MAX_TAPS; i <= MAX_TAPS; i++) {
    if (abs(i) > taps) continue;
    float offset = float(i) / float(taps) * u_radius;
    float weight = exp(-0.5 * offset * offset / (sigma * sigma));
    sum += texture(u_input, v_uv + texel * offset) * weight;
    total += weight;
  }
  outColor = sum / total;
}`;
