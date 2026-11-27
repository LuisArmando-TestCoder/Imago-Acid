import { FRAGMENT_HEADER } from "@/engine";

/** Prism split: red and blue pulled apart radially from the centre, green stays put. */
export const SPLIT_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_amount;
void main() {
  vec2 offset = (v_uv - 0.5) * u_amount;
  outColor = vec4(
    texture(u_input, v_uv + offset).r,
    texture(u_input, v_uv).g,
    texture(u_input, v_uv - offset).b,
    1.0
  );
}`;
