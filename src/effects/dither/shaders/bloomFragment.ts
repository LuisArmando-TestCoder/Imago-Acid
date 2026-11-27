import { FRAGMENT_HEADER } from "@/engine";

/** Screen-blends a blurred copy over the base, so the light dots bleed like phosphor. */
export const BLOOM_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_base;
uniform sampler2D u_bloom;
uniform float u_strength;
void main() {
  vec3 base = texture(u_base, v_uv).rgb;
  vec3 bloom = texture(u_bloom, v_uv).rgb * u_strength;
  outColor = vec4(1.0 - (1.0 - base) * (1.0 - clamp(bloom, 0.0, 1.0)), 1.0);
}`;
