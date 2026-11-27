import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/** Each band is printed in its ink: banded tone → the ink set's colours, darkest to lightest. */
export const INK_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_inkAt[8];
uniform vec3 u_inkColor[8];
uniform int u_inkCount;
${SAMPLE_STOPS_GLSL}
void main() {
  outColor = vec4(sampleStops(texture(u_input, v_uv).r, u_inkAt, u_inkColor, u_inkCount), 1.0);
}`;
