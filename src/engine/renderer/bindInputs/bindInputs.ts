import { HISTORY } from "../../constants";
import { applyUniforms } from "../applyUniforms";
import type { Program } from "../../types";
import { textureFor } from "../textureFor";
import type { RendererState } from "../types";

/**
 * Binds each sampler to its texture unit. A history ring binds as a sampler2DArray, with
 * `<sampler>Head`, `<sampler>Count` and `<sampler>Length` set so the shader can find any age.
 */
export function bindInputs(state: RendererState, program: Program, inputs: Readonly<Record<string, string>>): void {
  const { gl } = state;
  Object.entries(inputs).forEach(([sampler, key], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    const info = program.uniforms.get(sampler);
    if (info) gl.uniform1i(info.location, unit);
    if (!key.startsWith(HISTORY)) {
      gl.bindTexture(gl.TEXTURE_2D, textureFor(state, key));
      return;
    }
    const history = state.histories.get(key.slice(HISTORY.length));
    if (!history) throw new Error(`"${key}" keeps no history yet`);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, history.layers.texture);
    const { head, count, length } = history;
    applyUniforms(gl, program, { [`${sampler}Head`]: head, [`${sampler}Count`]: count, [`${sampler}Length`]: length });
  });
}
