import { FRAGMENT_HEADER } from "@/engine";

/** Subject = locally distinct OR (on a clean backdrop) unlike the border: fills big, smooth subjects. */
export const UNION_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_local;
uniform sampler2D u_global;
uniform float u_cut;
uniform float u_trust;
void main() {
  float global = u_trust * smoothstep(u_cut * 0.85, u_cut * 1.15, texture(u_global, v_uv).r);
  outColor = vec4(vec3(max(texture(u_local, v_uv).r, global)), 1.0);
}`;
