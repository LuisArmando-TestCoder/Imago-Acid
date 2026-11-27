import { FRAGMENT_HEADER } from "@/engine";
import { HASH_GLSL } from "./hashGlsl";

/**
 * Final light: bloom on the highlights, star specks inside the subject's dark hollows, and film
 * dust across the whole frame (dust re-seeds per frame, so on video it flickers like a print).
 */
export const STARDUST_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform sampler2D u_bloom;
uniform sampler2D u_relief;
uniform sampler2D u_mask;
uniform float u_bloomStrength;
uniform float u_stars;
uniform float u_dust;
uniform float u_seed;
${HASH_GLSL}
float speck(vec2 cell, float density, float seed) {
  float chance = hash2(cell + seed);
  return step(1.0 - density, chance) * (0.5 + 0.5 * hash2(cell * 1.7 + seed + 9.1));
}
void main() {
  vec3 color = texture(u_input, v_uv).rgb;
  vec3 bloom = texture(u_bloom, v_uv).rgb;
  color += bloom * smoothstep(0.25, 0.8, dot(bloom, vec3(0.33))) * u_bloomStrength;
  float hollow = smoothstep(0.05, 0.6, texture(u_mask, v_uv).r) * (1.0 - smoothstep(0.12, 0.45, texture(u_relief, v_uv).r));
  vec2 px = gl_FragCoord.xy;
  float stars = speck(floor(px / 2.0), 0.012 * u_stars, 3.0) + speck(px, 0.006 * u_stars, 7.0) * 0.7;
  float dust = speck(floor(px / 3.0), 0.0012 * u_dust, u_seed);
  outColor = vec4(clamp(color + vec3(stars * hollow + dust * 0.8), 0.0, 1.0), 1.0);
}`;
