import { FRAGMENT_HEADER } from "@/engine";

/** First refinement: nothing is subject yet, every pixel is background. */
export const WEIGHT_INIT_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_image;
void main() {
  outColor = vec4(texture(u_image, v_uv).rgb, 1.0);
}`;
