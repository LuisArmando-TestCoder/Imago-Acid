import { FRAGMENT_HEADER } from "@/engine";

/** The layer's result laid over the look by an amount (u_mix). */
export const MIX_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_now;
uniform sampler2D u_layer;
uniform float u_mix;
void main() {
  vec4 now = texture(u_now, v_uv);
  outColor = vec4(mix(now.rgb, texture(u_layer, v_uv).rgb, u_mix), now.a);
}`;
