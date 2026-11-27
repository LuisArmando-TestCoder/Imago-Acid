import { PREVIOUS, UPLOAD } from "../../constants";
import type { RendererState } from "../types";

/** The 2D texture behind a resolved input key (see resolveInput). */
export function textureFor(state: RendererState, key: string): WebGLTexture {
  if (key === UPLOAD) return state.upload;
  if (key.endsWith(PREVIOUS)) {
    const pair = state.feedback.get(key.slice(0, -PREVIOUS.length));
    if (!pair) throw new Error(`"${key}" is not a feedback pass`);
    return pair.back.texture;
  }
  const texture = state.feedback.get(key)?.front.texture ?? state.targets.get(key)?.texture;
  if (!texture) throw new Error(`Pass input "${key}" has not been rendered yet`);
  return texture;
}
