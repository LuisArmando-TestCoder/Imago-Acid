import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/** Field → colour, blending the cool palette (left of the subject) into the warm one (right). */
export const GRADIENT_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_field;
uniform float u_centerX;
uniform float u_spread;
uniform float u_coolAt[8];
uniform vec3 u_coolColor[8];
uniform int u_coolCount;
uniform float u_warmAt[8];
uniform vec3 u_warmColor[8];
uniform int u_warmCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float field = texture(u_field, v_uv).r;
  float side = smoothstep(-u_spread, u_spread, v_uv.x - u_centerX);
  vec3 cool = sampleStops(field, u_coolAt, u_coolColor, u_coolCount);
  vec3 warm = sampleStops(field, u_warmAt, u_warmColor, u_warmCount);
  outColor = vec4(mix(cool, warm, side), 1.0);
}`;
