import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

export const STROBE_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_held;
uniform float u_flash;
uniform float u_flashMode;
uniform float u_phase;
uniform vec2 u_jolt;
void main() {
  vec3 held = texture(u_held, mirror(v_uv + u_jolt)).rgb;
  float flash = u_flash * (1.0 - smoothstep(0.0, 0.35, u_phase));
  vec3 lit = u_flashMode < 0.5 ? vec3(1.0) : u_flashMode < 1.5 ? 1.0 - held : vec3(0.0);
  outColor = vec4(mix(held, lit, flash), 1.0);
}`;
