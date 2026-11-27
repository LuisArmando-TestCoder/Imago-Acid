import { FRAGMENT_HEADER } from "@/engine";
import { MAX_FLOW } from "../constants";
import { MOTION_GLSL } from "../shaders";

/** Lucas–Kanade optical flow over a 5×5 window: which way each part of the picture moved. */
export const FLOW_FRAGMENT = `${FRAGMENT_HEADER}
${MOTION_GLSL}
uniform sampler2D u_now;
uniform sampler2D u_before;
float at(sampler2D image, vec2 uv) { return luma(texture(image, uv).rgb); }
void main() {
  vec2 texel = 1.0 / u_resolution;
  vec3 xx = vec3(0.0);
  vec2 xt = vec2(0.0);
  for (int i = -2; i <= 2; i++) {
    for (int j = -2; j <= 2; j++) {
      vec2 uv = v_uv + vec2(float(i), float(j)) * texel;
      float ix = (at(u_now, uv + vec2(texel.x, 0.0)) - at(u_now, uv - vec2(texel.x, 0.0))) * 0.5;
      float iy = (at(u_now, uv + vec2(0.0, texel.y)) - at(u_now, uv - vec2(0.0, texel.y))) * 0.5;
      float it = at(u_now, uv) - at(u_before, uv);
      xx += vec3(ix * ix, ix * iy, iy * iy);
      xt += vec2(ix * it, iy * it);
    }
  }
  float det = xx.x * xx.z - xx.y * xx.y;
  vec2 flow = det > 1e-6 && u_step > 0.0 ? -vec2(xx.z * xt.x - xx.y * xt.y, xx.x * xt.y - xx.y * xt.x) / det : vec2(0.0);
  flow = clamp(flow, -${MAX_FLOW.toFixed(1)}, ${MAX_FLOW.toFixed(1)});
  outColor = vec4(0.5 + flow / ${(2 * MAX_FLOW).toFixed(1)}, 0.0, 1.0);
}`;
