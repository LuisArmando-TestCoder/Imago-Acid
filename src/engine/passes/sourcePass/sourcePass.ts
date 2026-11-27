import { UPLOAD } from "../../constants";
import { UPLOAD_FRAGMENT } from "../../shaders";
import type { PassSpec, Scale } from "../../types";

/** Brings the uploaded frame into the graph at the given scale. */
export function sourcePass(id: string, label: string, scale: Scale): PassSpec {
  return { id, label, fragment: UPLOAD_FRAGMENT, inputs: { u_input: UPLOAD }, scale, preview: "rgb" };
}
