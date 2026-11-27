import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/**
 * Two lights: the subject's tones run through the gel ramp (shadows sink to ink, highlights burn
 * warm), the backdrop becomes a diagonal wash, shaded a little by the scene's own tone. The
 * subject mask blends the two.
 */
export const LIT_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_tone;
uniform sampler2D u_mask;
uniform vec2 u_direction;
uniform float u_washTone;
uniform float u_subjectAt[8];
uniform vec3 u_subjectColor[8];
uniform int u_subjectCount;
uniform float u_washAt[8];
uniform vec3 u_washColor[8];
uniform int u_washCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float tone = texture(u_tone, v_uv).r;
  float subject = smoothstep(0.05, 0.7, texture(u_mask, v_uv).r);
  vec3 figure = sampleStops(tone, u_subjectAt, u_subjectColor, u_subjectCount);
  float along = clamp(dot(v_uv - 0.5, u_direction) + 0.5, 0.0, 1.0);
  vec3 wash = sampleStops(along, u_washAt, u_washColor, u_washCount);
  wash *= 1.0 - 0.5 * u_washTone + u_washTone * tone;
  outColor = vec4(mix(wash, figure, subject), 1.0);
}`;
