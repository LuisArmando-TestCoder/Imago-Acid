import { FRAGMENT_HEADER } from "@/engine";

/**
 * Far away → 0 (background), halo → rim bands, subject core → brightest colours. u_detail lets
 * the subject's own light and shade show through its core.
 */
export const FIELD_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_body;
uniform sampler2D u_depth;
uniform sampler2D u_glow;
uniform sampler2D u_tone;
uniform float u_depthMax;
uniform float u_glowMax;
uniform float u_halo;
uniform float u_detail;
void main() {
  float solid = smoothstep(0.02, 0.25, texture(u_body, v_uv).r);
  float depth = clamp(texture(u_depth, v_uv).r / max(u_depthMax, 1e-3), 0.0, 1.0);
  float glow = clamp(texture(u_glow, v_uv).r / max(u_glowMax, 1e-3), 0.0, 1.0);
  float core = solid * (0.45 + 0.55 * depth);
  core *= mix(1.0, 0.6 + 0.55 * texture(u_tone, v_uv).r, u_detail);
  outColor = vec4(vec3(max(u_halo * glow, core)), 1.0);
}`;
