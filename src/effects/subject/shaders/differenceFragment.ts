import { FRAGMENT_HEADER } from "@/engine";

/** rgb = local background estimate, a = how far each pixel is from it. */
export const DIFFERENCE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_image;
uniform sampler2D u_blurred;
void main() {
  vec4 blurred = texture(u_blurred, v_uv);
  vec3 background = blurred.rgb / max(blurred.a, 1e-3);
  outColor = vec4(background, distance(texture(u_image, v_uv).rgb, background));
}`;
