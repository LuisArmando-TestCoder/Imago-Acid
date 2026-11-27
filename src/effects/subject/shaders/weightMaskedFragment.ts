import { FRAGMENT_HEADER } from "@/engine";

/** Subject pixels get no weight, so the next background blur ignores them. */
export const WEIGHT_MASKED_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_image;
uniform sampler2D u_mask;
void main() {
  float weight = 1.0 - texture(u_mask, v_uv).r;
  outColor = vec4(texture(u_image, v_uv).rgb * weight, weight);
}`;
