import { FRAGMENT_HEADER } from "@/engine";
import { HISTORY_GLSL, MOTION_GLSL } from "../shaders";

/** Motion extraction: the picture minus itself a moment ago; only what moves remains. */
export const EXTRACT_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
${HISTORY_GLSL}
uniform sampler2D u_now;
uniform float u_delay;
uniform float u_gain;
uniform float u_mode;
void main() {
  vec4 now = texture(u_now, v_uv);
  vec3 then = pastAt(v_uv, u_delay).rgb;
  // Film grain differs every frame; below this, a change is noise, not movement.
  vec3 change = sign(now.rgb - then) * max(abs(now.rgb - then) - 0.05, 0.0);
  vec3 shown = u_mode < 0.5 ? clamp(abs(change) * u_gain, 0.0, 1.0)
    : u_mode < 1.5 ? clamp(0.5 + change * u_gain * 0.5, 0.0, 1.0)
    : screen(now.rgb * 0.35, hsv(fract(u_time * 0.2 + luma(now.rgb) * 0.5), 0.8, 1.0) * clamp(length(change) * u_gain, 0.0, 1.0));
  outColor = vec4(shown, now.a);
}`;
