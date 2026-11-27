import { FRAGMENT_HEADER } from "@/engine";
import { SPECTRUM_GLSL } from "./spectrumGlsl";

/**
 * Thin-film iridescence: where the surface bends (slope of the relief), light splits into a
 * spectrum whose hue follows the tone and the direction of the bend. a = film strength.
 */
export const FILM_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_relief;
uniform float u_width;
uniform float u_bands;
uniform float u_shift;
${SPECTRUM_GLSL}
void main() {
  vec2 step = u_width / u_resolution;
  float left = texture(u_relief, v_uv - vec2(step.x, 0.0)).r;
  float right = texture(u_relief, v_uv + vec2(step.x, 0.0)).r;
  float down = texture(u_relief, v_uv - vec2(0.0, step.y)).r;
  float up = texture(u_relief, v_uv + vec2(0.0, step.y)).r;
  vec2 slope = vec2(right - left, up - down);
  float strength = smoothstep(0.01, 0.12, length(slope));
  float hue = texture(u_relief, v_uv).r * u_bands + atan(slope.y, slope.x) / 6.2831853 * 0.5 + u_shift;
  outColor = vec4(spectrum(hue) * strength, strength);
}`;
