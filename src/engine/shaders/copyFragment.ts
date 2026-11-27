import { FRAGMENT_HEADER } from "./fragmentHeader";

export const COPY_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
void main() {
  outColor = texture(u_input, v_uv);
}`;
