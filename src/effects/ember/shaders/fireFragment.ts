import { FRAGMENT_HEADER, SAMPLE_STOPS_GLSL } from "@/engine";

/** Burn → fire ramp, highlights bloom in the ramp's hot colour, corners fall away to black. */
export const FIRE_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_burn;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_vignette;
uniform float u_rampAt[8];
uniform vec3 u_rampColor[8];
uniform int u_rampCount;
${SAMPLE_STOPS_GLSL}
void main() {
  float burn = texture(u_burn, v_uv).r;
  float bloom = smoothstep(0.35, 1.0, texture(u_bloom, v_uv).r) * u_bloomStrength;
  vec2 fromCenter = (v_uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
  float falloff = 1.0 - u_vignette * smoothstep(0.25, 0.85, length(fromCenter));
  float heat = clamp((burn + bloom) * falloff, 0.0, 1.0);
  outColor = vec4(sampleStops(heat, u_rampAt, u_rampColor, u_rampCount), 1.0);
}`;
