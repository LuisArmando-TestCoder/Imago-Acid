import { FRAGMENT_HEADER } from "@/engine";

/** Sobel edge strength of the (softened) luminance, sampled u_width pixels apart. */
export const EDGE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_width;
float at(vec2 offset) {
  return texture(u_input, v_uv + offset * u_width / u_resolution).r;
}
void main() {
  float gx = at(vec2(1, -1)) + 2.0 * at(vec2(1, 0)) + at(vec2(1, 1))
           - at(vec2(-1, -1)) - 2.0 * at(vec2(-1, 0)) - at(vec2(-1, 1));
  float gy = at(vec2(-1, 1)) + 2.0 * at(vec2(0, 1)) + at(vec2(1, 1))
           - at(vec2(-1, -1)) - 2.0 * at(vec2(0, -1)) - at(vec2(1, -1));
  outColor = vec4(vec3(length(vec2(gx, gy)) * 0.25), 1.0);
}`;
