import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/**
 * Cross-processing: the figure and the backdrop each take their own curve from the same tone.
 * Highlights swing to the figure curve even where the mask misses them (u_swing), as bright skin
 * does on cross-processed film, so a busy scene still gets its figure.
 */
export const CROSS_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_tone;
uniform sampler2D u_mask;
uniform float u_swing;
uniform float u_figureAt[8];
uniform vec3 u_figureColor[8];
uniform int u_figureCount;
uniform float u_groundAt[8];
uniform vec3 u_groundColor[8];
uniform int u_groundCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float tone = texture(u_tone, v_uv).r;
  float masked = smoothstep(0.05, 0.7, texture(u_mask, v_uv).r);
  float subject = max(masked, u_swing * smoothstep(0.6, 0.9, tone));
  vec3 figure = sampleStops(tone, u_figureAt, u_figureColor, u_figureCount);
  vec3 ground = sampleStops(tone, u_groundAt, u_groundColor, u_groundCount);
  outColor = vec4(mix(ground, figure, subject), 1.0);
}`;
