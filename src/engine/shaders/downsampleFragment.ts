import { FRAGMENT_HEADER } from "./fragmentHeader";

/** Box filter over each output pixel's whole footprint (up to 8×8 input texels): no aliasing. */
export const DOWNSAMPLE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
const int MAX_FOOTPRINT = 8;
void main() {
  ivec2 inputSize = textureSize(u_input, 0);
  vec2 ratio = vec2(inputSize) / u_resolution;
  ivec2 start = ivec2(floor((gl_FragCoord.xy - 0.5) * ratio));
  ivec2 footprint = clamp(ivec2(ceil(ratio)), ivec2(1), ivec2(MAX_FOOTPRINT));
  vec4 sum = vec4(0.0);
  for (int y = 0; y < MAX_FOOTPRINT; y++) {
    if (y >= footprint.y) break;
    for (int x = 0; x < MAX_FOOTPRINT; x++) {
      if (x >= footprint.x) break;
      sum += texelFetch(u_input, clamp(start + ivec2(x, y), ivec2(0), inputSize - 1), 0);
    }
  }
  outColor = sum / float(footprint.x * footprint.y);
}`;
