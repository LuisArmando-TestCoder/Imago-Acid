/** Reading a frame history ring (see PassSpec.keep): u_past at any age, 0 = newest. */
export const HISTORY_GLSL = `
uniform highp sampler2DArray u_past;
uniform float u_pastHead;
uniform float u_pastCount;
uniform float u_pastLength;
vec4 pastAt(vec2 uv, float age) {
  float kept = clamp(age, 0.0, max(0.0, u_pastCount - 1.0));
  float newer = floor(kept);
  float older = min(newer + 1.0, max(0.0, u_pastCount - 1.0));
  vec4 a = texture(u_past, vec3(uv, mod(u_pastHead - newer + u_pastLength, u_pastLength)));
  vec4 b = texture(u_past, vec3(uv, mod(u_pastHead - older + u_pastLength, u_pastLength)));
  return mix(a, b, kept - newer);
}
`;
