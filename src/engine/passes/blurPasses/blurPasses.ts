import { BLUR_FRAGMENT } from "../../shaders";
import type { PassContext, PassSpec, Preview, Scale, StatRequest } from "../../types";

export interface BlurOptions {
  readonly id: string;
  readonly label: string;
  readonly input: string;
  readonly scale: Scale;
  readonly preview: Preview;
  /** Radius in pixels of the pass's own resolution. */
  readonly radius: (context: PassContext) => number;
  readonly hidden?: boolean;
  readonly measure?: readonly StatRequest[];
}

/** Separable gaussian: a hidden horizontal pass, then the vertical pass that carries the id. */
export function blurPasses(options: BlurOptions): PassSpec[] {
  const { id, label, input, scale, preview, radius } = options;
  const horizontal: PassSpec = {
    id: `${id}:x`,
    label: `${label} · x`,
    fragment: BLUR_FRAGMENT,
    inputs: { u_input: input },
    scale,
    preview,
    hidden: true,
    uniforms: (context) => ({ u_direction: [1, 0], u_radius: radius(context) }),
  };
  const vertical: PassSpec = {
    ...horizontal,
    id,
    label,
    inputs: { u_input: horizontal.id },
    hidden: options.hidden ?? false,
    uniforms: (context) => ({ u_direction: [0, 1], u_radius: radius(context) }),
    ...(options.measure ? { measure: options.measure } : {}),
  };
  return [horizontal, vertical];
}
