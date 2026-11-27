import { FRAGMENT_HEADER } from "./fragmentHeader";

/** u_mode: 0 = rgb, 1 = red channel as grey (masks), 2 = alpha as grey. */
export const DISPLAY_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform int u_mode;
void main() {
  vec4 texel = texture(u_input, v_uv);
  vec3 grey = vec3(u_mode == 1 ? texel.r : texel.a);
  outColor = vec4(clamp(u_mode == 0 ? texel.rgb : grey, 0.0, 1.0), 1.0);
}`;
