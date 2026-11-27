import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/** Intensity → phosphor ramp (black → tint → white-hot), plus the tinted bloom and a vignette. */
export const PHOSPHOR_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_scan;
uniform sampler2D u_bloom;
uniform float u_strength;
uniform float u_vignette;
uniform vec3 u_glow;
uniform float u_rampAt[8];
uniform vec3 u_rampColor[8];
uniform int u_rampCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float intensity = texture(u_scan, v_uv).r;
  float bloom = texture(u_bloom, v_uv).r;
  vec3 color = sampleStops(clamp(intensity, 0.0, 1.0), u_rampAt, u_rampColor, u_rampCount);
  color += u_glow * bloom * u_strength;
  vec2 fromCenter = v_uv - 0.5;
  color *= 1.0 - u_vignette * dot(fromCenter, fromCenter);
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;
