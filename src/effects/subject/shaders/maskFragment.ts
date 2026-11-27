import { FRAGMENT_HEADER } from "@/engine";

export const MASK_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_difference;
uniform float u_cut;
void main() {
  float subject = smoothstep(u_cut * 0.85, u_cut * 1.15, texture(u_difference, v_uv).a);
  outColor = vec4(vec3(subject), 1.0);
}`;
