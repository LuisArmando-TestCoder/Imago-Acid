import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/**
 * Glass body: every subject tone sits inside the glass range (deep blue → pale cyan). On bends the
 * thin film partly replaces the glass colour (adding it on top would wash it out to pastel), and
 * only true highlights reach white, as specular.
 */
export const GLASS_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_relief;
uniform sampler2D u_film;
uniform sampler2D u_mask;
uniform float u_filmStrength;
uniform float u_specular;
uniform float u_shine;
uniform float u_glassAt[8];
uniform vec3 u_glassColor[8];
uniform int u_glassCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float tone = texture(u_relief, v_uv).r;
  float subject = smoothstep(0.05, 0.6, texture(u_mask, v_uv).r);
  vec3 color = sampleStops(mix(0.14, 0.72, tone), u_glassAt, u_glassColor, u_glassCount);
  vec4 film = texture(u_film, v_uv);
  float sheen = clamp(film.a * u_filmStrength * smoothstep(0.08, 0.4, tone), 0.0, 1.0);
  color = mix(color, film.rgb / max(film.a, 1e-3), sheen * 0.75) + film.rgb * u_filmStrength * 0.25;
  color += vec3(pow(tone, u_shine) * u_specular);
  outColor = vec4(color * subject, 1.0);
}`;
