/** Helpers shared by motion shaders: luma, hue rotation, per-tick decay, blends, hashing. */
export const MOTION_GLSL = `
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 hueRotate(vec3 c, float degrees) {
  const mat3 toYiq = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312);
  const mat3 toRgb = mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703);
  vec3 yiq = toYiq * c;
  float a = radians(degrees);
  yiq.yz = mat2(cos(a), sin(a), -sin(a), cos(a)) * yiq.yz;
  return clamp(toRgb * yiq, 0.0, 1.0);
}
vec3 hsv(float h, float s, float v) {
  vec3 k = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return v * mix(vec3(1.0), k, s);
}
/** What remains after \`step\` ticks of something that keeps \`persist\` of itself each tick. */
float keepFor(float persist, float step) { return pow(clamp(persist, 0.0, 0.9999), step); }
vec3 screen(vec3 a, vec3 b) { return 1.0 - (1.0 - a) * (1.0 - b); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
/** Mirrored repeat: feedback zoomed out never samples a hard edge. */
vec2 mirror(vec2 uv) { return 1.0 - abs(1.0 - mod(uv, 2.0)); }
/** A cleared feedback target has alpha 0: nothing has been drawn there yet. */
vec4 orNow(vec4 previous, vec4 now) { return previous.a < 0.5 ? now : previous; }
`;
