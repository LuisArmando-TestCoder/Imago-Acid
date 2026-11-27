import { FRAGMENT_HEADER } from "@/engine";

/** How far each pixel is from the frame's border colour: the global "this is background" cue. */
export const GLOBAL_DIFFERENCE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_image;
uniform vec3 u_border;
void main() {
  outColor = vec4(vec3(distance(texture(u_image, v_uv).rgb, u_border)), 1.0);
}`;
