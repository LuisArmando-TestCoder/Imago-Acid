import { FRAGMENT_HEADER } from "@/engine";

/** Ordered 8×8 Bayer dither on a grid of u_cell-pixel cells, in two inks. */
export const DITHER_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_cell;
uniform vec3 u_ink;
uniform vec3 u_paper;
float bayer8(ivec2 p) {
  int x = p.x & 7;
  int xy = x ^ (p.y & 7);
  int v = ((xy & 1) << 5) | ((x & 1) << 4) | ((xy & 2) << 2) | ((x & 2) << 1) | ((xy & 4) >> 1) | ((x & 4) >> 2);
  return (float(v) + 0.5) / 64.0;
}
void main() {
  vec2 cell = floor(gl_FragCoord.xy / u_cell);
  float luma = texture(u_input, (cell + 0.5) * u_cell / u_resolution).r;
  outColor = vec4(luma > bayer8(ivec2(cell)) ? u_paper : u_ink, 1.0);
}`;
