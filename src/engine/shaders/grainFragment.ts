import { FRAGMENT_HEADER } from "./fragmentHeader";

/** Film grain: mostly luminance, a little chroma. Re-seeded per frame so video grain moves. */
export const GRAIN_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_amount;
uniform float u_seed;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21) + u_seed * 0.618);
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  vec3 color = texture(u_input, v_uv).rgb;
  vec2 px = gl_FragCoord.xy;
  float luma = (hash(px) + hash(px + 17.1) + hash(px + 31.7) - 1.5) * 1.15;
  vec3 chroma = vec3(hash(px + 3.1), hash(px + 5.7), hash(px + 9.2)) - 0.5;
  outColor = vec4(clamp(color + luma * u_amount + chroma * u_amount * 0.4, 0.0, 1.0), 1.0);
}`;
