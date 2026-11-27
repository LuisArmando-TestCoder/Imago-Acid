import { FRAGMENT_HEADER } from "./fragmentHeader";

/**
 * Reads the raw upload. Uploads keep the source's top row at v = 0 (browsers ignore
 * UNPACK_FLIP_Y for ImageBitmap but not for video), so the flip happens here, once, for both.
 */
export const UPLOAD_FRAGMENT = `${FRAGMENT_HEADER}
uniform sampler2D u_input;
void main() {
  outColor = texture(u_input, vec2(v_uv.x, 1.0 - v_uv.y));
}`;
