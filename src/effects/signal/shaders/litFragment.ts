import { FRAGMENT_HEADER } from "@/engine";

/**
 * Subject intensity: its adaptive tone, or how strongly it stands out from its surroundings,
 * whichever is higher, so dark subjects (ink, silhouettes) burn as bright as light ones.
 */
export const LIT_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_tone;
uniform sampler2D u_mask;
uniform sampler2D u_difference;
uniform float u_cut;
uniform float u_exposure;
uniform float u_standout;
void main() {
  float standout = texture(u_difference, v_uv).a / max(u_cut * 2.5, 1e-3);
  float tone = max(texture(u_tone, v_uv).r, u_standout * standout) * u_exposure;
  float subject = smoothstep(0.05, 0.6, texture(u_mask, v_uv).r);
  outColor = vec4(vec3(subject * (0.3 + 0.7 * clamp(tone, 0.0, 1.0))), 1.0);
}`;
