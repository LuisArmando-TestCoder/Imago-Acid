import { FRAGMENT_HEADER } from "@/engine";

/**
 * Film halation: light from bright areas bounces back through the emulsion as a warm glow. It
 * shows around highlights, in the darker surroundings, never on top of the highlights themselves.
 */
export const HALATION_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform sampler2D u_glow;
uniform vec3 u_tint;
uniform float u_strength;
void main() {
  vec3 color = texture(u_input, v_uv).rgb;
  vec3 glow = texture(u_glow, v_uv).rgb;
  float bright = smoothstep(0.45, 0.95, dot(glow, vec3(0.2126, 0.7152, 0.0722)));
  float surroundings = 1.0 - smoothstep(0.4, 0.85, dot(color, vec3(0.2126, 0.7152, 0.0722)));
  vec3 halo = u_tint * bright * surroundings * u_strength;
  outColor = vec4(1.0 - (1.0 - color) * (1.0 - clamp(halo, 0.0, 1.0)), 1.0);
}`;
