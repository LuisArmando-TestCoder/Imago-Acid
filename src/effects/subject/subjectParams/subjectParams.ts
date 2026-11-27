import { range } from "../../shared";
import type { ParamSpec } from "../../types";

const GROUP = "Subject";

/** Controls of subject detection. */
export function subjectParams(): ParamSpec[] {
  return [
    range(GROUP, "sensitivity", "Sensitivity", [0.4, 2.5, 0.05, 1]),
    range(GROUP, "backdrop", "Backdrop fill", [0, 1, 0.05, 1]),
  ];
}
