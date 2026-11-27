import { FRAGMENT_HEADER } from "@/engine";

/** Double exposure: a shifted copy screened over the frame, like a head that moved mid-shot. */
export const GHOST_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform vec2 u_offset;
uniform float u_strength;
void main() {
  vec3 base = texture(u_input, v_uv).rgb;
  vec3 ghost = texture(u_input, v_uv - u_offset).rgb * u_strength;
  outColor = vec4(1.0 - (1.0 - base) * (1.0 - ghost), 1.0);
}`;
