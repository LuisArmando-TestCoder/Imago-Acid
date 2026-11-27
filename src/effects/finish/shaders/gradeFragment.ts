import { FRAGMENT_HEADER } from "@/engine";

/**
 * The last word on colour. First the photo's own colour bleeds back in (each pixel tinted by the
 * hue of its neighbourhood), then exposure, lift, white balance and saturation: the controls the
 * homeostat steers to fit a reference.
 */
export const GRADE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform sampler2D u_context;
uniform float u_sourceColor;
uniform float u_gain;
uniform float u_lift;
uniform float u_warmth;
uniform float u_tint;
uniform float u_saturation;
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
void main() {
  vec3 color = texture(u_input, v_uv).rgb;
  vec3 around = texture(u_context, v_uv).rgb;
  vec3 hue = clamp(around / max(dot(around, LUMA), 0.08), 0.0, 2.0);
  color *= mix(vec3(1.0), hue, u_sourceColor);
  color = color * u_gain + u_lift;
  color *= vec3(1.0 + 0.3 * u_warmth, 1.0 - 0.3 * u_tint, 1.0 - 0.3 * u_warmth);
  color = mix(vec3(dot(color, LUMA)), color, u_saturation);
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;
