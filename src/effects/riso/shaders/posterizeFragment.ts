import { FRAGMENT_HEADER } from "@/engine";

/** Snaps tone to u_levels bands; u_softness blends each step (0 = hard print, 0.5 = smooth). */
export const POSTERIZE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_levels;
uniform float u_softness;
void main() {
  float steps = max(u_levels - 1.0, 1.0);
  float scaled = clamp(texture(u_input, v_uv).r, 0.0, 1.0) * steps;
  float band = floor(scaled);
  float edge = smoothstep(0.5 - u_softness, 0.5 + u_softness, scaled - band);
  outColor = vec4(vec3(min(band + edge, steps) / steps), 1.0);
}`;
