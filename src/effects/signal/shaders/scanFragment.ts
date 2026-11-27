import { FRAGMENT_HEADER } from "@/engine";

/** Dark gaps between scanlines of u_line pixels. */
export const SCAN_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
uniform float u_line;
uniform float u_depth;
void main() {
  float phase = fract(gl_FragCoord.y / max(u_line, 1.0));
  float beam = smoothstep(0.0, 0.45, phase) * smoothstep(1.0, 0.55, phase);
  outColor = vec4(texture(u_input, v_uv).rgb * mix(1.0, beam, u_depth), 1.0);
}`;
