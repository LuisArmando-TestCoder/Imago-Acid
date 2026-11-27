import { DOWNSAMPLE_FRAGMENT } from "../../shaders";
import type { PassSpec, Preview, Scale } from "../../types";

/** Hidden box-filtered copy of `input` at a smaller scale, ready for wide blurs. */
export function downsamplePass(id: string, input: string, scale: Scale, preview: Preview): PassSpec {
  return {
    id,
    label: `${input} ↓ ${scale}`,
    fragment: DOWNSAMPLE_FRAGMENT,
    inputs: { u_input: input },
    scale,
    preview,
    hidden: true,
  };
}
