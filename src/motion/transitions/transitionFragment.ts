import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

/** One shader for every transition; u_kind picks the branch, u_progress runs 0 → 1. */
export const TRANSITION_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_kind;
uniform float u_progress;
vec4 from(vec2 uv) { return texture(u_from, uv); }
vec4 to(vec2 uv) { return texture(u_to, uv); }
vec4 zoomed(vec2 uv, float strength, bool incoming) {
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 10; i++) {
    vec2 at = (uv - 0.5) * (1.0 - strength * float(i) / 10.0) + 0.5;
    sum += incoming ? to(at) : from(at);
  }
  return sum / 10.0;
}
vec2 swirled(vec2 uv, float turn) {
  vec2 p = uv - 0.5;
  float r = length(p);
  float a = turn * pow(max(0.0, 1.0 - r * 1.6), 2.0);
  return mat2(cos(a), sin(a), -sin(a), cos(a)) * p + 0.5;
}
void main() {
  float p = smoothstep(0.0, 1.0, u_progress);
  float peak = sin(u_progress * 3.14159265);
  vec2 uv = v_uv;
  vec4 shown;
  if (u_kind < 0.5) shown = mix(from(uv), to(uv), p);
  else if (u_kind < 1.5) shown = p < 0.5 ? mix(from(uv), vec4(0.0, 0.0, 0.0, 1.0), p * 2.0) : mix(vec4(0.0, 0.0, 0.0, 1.0), to(uv), p * 2.0 - 1.0);
  else if (u_kind < 2.5) shown = p < 0.5 ? mix(from(uv), vec4(1.0), p * 2.0) : mix(vec4(1.0), to(uv), p * 2.0 - 1.0);
  else if (u_kind < 3.5) shown = mix(from(uv), to(uv), smoothstep(1.0 - p * 1.25, 1.25 - p * 1.25, luma(to(uv).rgb)));
  else if (u_kind < 4.5) shown = mix(from(uv), to(uv), 1.0 - smoothstep(p * 1.2 - 0.2, p * 1.2, uv.x));
  else if (u_kind < 5.5) shown = mix(zoomed(uv, peak * 0.5, false), zoomed(uv, peak * 0.5, true), p);
  else if (u_kind < 6.5) shown = mix(from(swirled(uv, peak * 9.0)), to(swirled(uv, -peak * 9.0)), p);
  else if (u_kind < 7.5) {
    vec2 block = floor(uv * vec2(6.0, 22.0));
    float n = hash(block + floor(u_progress * 14.0));
    vec2 shift = vec2((n - 0.5) * 0.35 * peak, 0.0);
    bool incoming = hash(block * 1.7 + floor(u_progress * 9.0)) < p;
    vec4 base = incoming ? to(uv + shift) : from(uv + shift);
    float split = 0.02 * peak;
    vec4 red = incoming ? to(uv + shift + vec2(split, 0.0)) : from(uv + shift + vec2(split, 0.0));
    shown = vec4(red.r, base.g, base.b, base.a);
  } else {
    float cells = mix(u_resolution.x, 10.0, peak);
    vec2 cell = (floor(uv * cells * vec2(1.0, u_resolution.y / u_resolution.x)) + 0.5) / (cells * vec2(1.0, u_resolution.y / u_resolution.x));
    shown = mix(from(cell), to(cell), smoothstep(0.4, 0.6, u_progress));
  }
  outColor = vec4(shown.rgb, 1.0);
}`;
