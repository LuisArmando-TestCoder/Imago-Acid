/** GLSL: hue (0..1, wraps) → saturated spectral colour. */
export const SPECTRUM_GLSL = `
vec3 spectrum(float hue) {
  return clamp(abs(fract(hue + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
}`;
