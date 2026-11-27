import { FRAGMENT_HEADER } from "@/engine";

export const COPY_MOTION_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
void main() {
  outColor = vec4(texture(u_input, v_uv).rgb, 1.0);
}`;
