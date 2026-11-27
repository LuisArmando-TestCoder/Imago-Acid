/** GLSL helper shared by gradient-map shaders: up to 8 smoothstepped colour stops. */
export const SAMPLE_STOPS_GLSL = `
vec3 sampleStops(float t, float at[8], vec3 color[8], int count) {
  vec3 result = color[0];
  for (int i = 1; i < 8; i++) {
    if (i >= count) break;
    float k = smoothstep(at[i - 1], at[i], t);
    result = mix(result, color[i], k);
  }
  return result;
}`;
