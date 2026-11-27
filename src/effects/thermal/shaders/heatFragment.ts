import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

export const HEAT_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_shift;
uniform float u_heatAt[8];
uniform vec3 u_heatColor[8];
uniform int u_heatCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float heat = clamp(texture(u_input, v_uv).r + u_shift, 0.0, 1.0);
  outColor = vec4(sampleStops(heat, u_heatAt, u_heatColor, u_heatCount), 1.0);
}`;
