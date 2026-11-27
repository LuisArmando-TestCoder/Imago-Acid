import { FRAGMENT_HEADER } from "@/engine";
import { HISTORY_GLSL, MOTION_GLSL } from "../shaders";

/** Slit-scan: each part of the picture shows a different moment, older along a direction. */
export const SLITSCAN_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
${HISTORY_GLSL}
uniform sampler2D u_now;
uniform float u_depth;
uniform float u_direction;
void main() {
  vec4 now = texture(u_now, v_uv);
  float d = u_direction;
  vec2 p = (v_uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
  float along = d < 0.5 ? 1.0 - v_uv.y
    : d < 1.5 ? v_uv.y
    : d < 2.5 ? v_uv.x
    : d < 3.5 ? 1.0 - v_uv.x
    : d < 4.5 ? clamp(length(p) * 1.4, 0.0, 1.0)
    : luma(now.rgb);
  outColor = vec4(pastAt(v_uv, along * u_depth).rgb, now.a);
}`;
