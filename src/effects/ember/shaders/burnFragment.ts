import { FRAGMENT_HEADER } from "@/engine";

/**
 * Tone plus glowing edges, then a partial Sabattier fold: tones far from the pivot brighten,
 * tones near it sink, so strands and contours flare like overexposed film.
 */
export const BURN_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_tone;
uniform sampler2D u_edges;
uniform float u_lines;
uniform float u_solarize;
uniform float u_pivot;
void main() {
  float tone = texture(u_tone, v_uv).r;
  float lit = clamp(tone * 0.8 + texture(u_edges, v_uv).r * u_lines, 0.0, 1.0);
  float folded = abs(lit - u_pivot) / max(1.0 - u_pivot, 1e-3);
  outColor = vec4(vec3(mix(lit, folded, u_solarize)), 1.0);
}`;
