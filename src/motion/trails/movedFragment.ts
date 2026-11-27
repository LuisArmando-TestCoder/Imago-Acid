import { FRAGMENT_HEADER } from "@/engine";
import { MOTION_GLSL } from "../shaders";

/** Where the picture changed since the last frame: what is moving. */
export const MOVED_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_now;
uniform sampler2D u_before;
uniform float u_threshold;
void main() {
  vec2 texel = 1.0 / u_resolution;
  float change = 0.0;
  for (int i = -1; i <= 1; i++) {
    for (int j = -1; j <= 1; j++) {
      vec2 at = v_uv + vec2(float(i), float(j)) * texel;
      vec4 before = texture(u_before, at);
      change += before.a < 0.5 ? 0.0 : length(texture(u_now, at).rgb - before.rgb);
    }
  }
  change /= 9.0;
  float moved = u_step > 0.0 ? smoothstep(u_threshold, u_threshold + 0.12, change) : 0.0;
  outColor = vec4(vec3(moved), 1.0);
}`;
