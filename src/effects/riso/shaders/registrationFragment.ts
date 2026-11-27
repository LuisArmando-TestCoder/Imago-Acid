import { FRAGMENT_HEADER } from "@/engine";

/** Plates out of register: red drifts one way, blue another, green holds. */
export const REGISTRATION_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform vec2 u_red;
uniform vec2 u_blue;
void main() {
  outColor = vec4(
    texture(u_input, v_uv + u_red).r,
    texture(u_input, v_uv).g,
    texture(u_input, v_uv + u_blue).b,
    1.0
  );
}`;
