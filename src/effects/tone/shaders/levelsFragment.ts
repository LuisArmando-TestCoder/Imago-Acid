import { FRAGMENT_HEADER } from "@/engine";

/** Colour kept, luminance written to alpha, so one pass yields both the levels and the context. */
export const LEVELS_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
void main() {
  vec3 color = texture(u_input, v_uv).rgb;
  outColor = vec4(color, dot(color, vec3(0.2126, 0.7152, 0.0722)));
}`;
