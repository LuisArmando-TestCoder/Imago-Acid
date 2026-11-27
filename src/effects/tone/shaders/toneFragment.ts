import { FRAGMENT_HEADER } from "@/engine";

/**
 * Tone that fits the picture it is given. Global: this frame's own black point, white point and
 * median set the levels. Local: each pixel is pushed away from its neighbourhood's tone, so a
 * face in shade and a face in sun both keep their relief.
 */
export const TONE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_source;
uniform sampler2D u_context;
uniform float u_black;
uniform float u_white;
uniform float u_gamma;
uniform float u_local;
uniform float u_contrast;
uniform float u_brightness;
uniform float u_invert;
float level(float luma) {
  return pow(clamp((luma - u_black) / max(u_white - u_black, 1e-3), 0.0, 1.0), u_gamma);
}
void main() {
  float tone = level(dot(texture(u_source, v_uv).rgb, vec3(0.2126, 0.7152, 0.0722)));
  float around = level(texture(u_context, v_uv).a);
  tone += u_local * (tone - around);
  tone = (tone - 0.5) * u_contrast + 0.5 + u_brightness;
  tone = mix(tone, 1.0 - tone, u_invert);
  outColor = vec4(vec3(clamp(tone, 0.0, 1.0)), 1.0);
}`;
