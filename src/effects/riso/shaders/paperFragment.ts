import { FRAGMENT_HEADER } from "@/engine";

/** Uneven paper: two octaves of value noise where the ink took less, at ~u_scale-pixel blotches. */
export const PAPER_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_paper;
uniform float u_scale;
float hash2(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = mix(hash2(cell), hash2(cell + vec2(1.0, 0.0)), u.x);
  float b = mix(hash2(cell + vec2(0.0, 1.0)), hash2(cell + vec2(1.0, 1.0)), u.x);
  return mix(a, b, u.y);
}
void main() {
  vec2 p = gl_FragCoord.xy / u_scale;
  float blotch = 0.65 * noise(p) + 0.35 * noise(p * 4.3 + 17.0);
  vec3 ink = texture(u_input, v_uv).rgb;
  vec3 paperTone = vec3(1.0);
  outColor = vec4(mix(ink, mix(ink, paperTone, 0.18), u_paper * smoothstep(0.45, 0.9, blotch)), 1.0);
}`;
