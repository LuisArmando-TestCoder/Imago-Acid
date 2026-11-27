import { range, type ParamSpec } from "@/effects";
import { NONE, TRANSITION_DURATION, TRANSITION_GROUP, TRANSITION_KIND } from "../constants";
import { TRANSITIONS } from "../transitions";

/** How a range arrives: which transition, over how many seconds after its cut. */
export function transitionParams(): readonly ParamSpec[] {
  const options = [{ value: NONE, label: "Cut" }, ...TRANSITIONS.map((transition) => ({ value: transition.id, label: transition.name }))];
  return [
    { kind: "select", group: TRANSITION_GROUP, id: TRANSITION_KIND, label: "Transition", options, initial: NONE },
    range(TRANSITION_GROUP, TRANSITION_DURATION, "Duration (s)", [0.1, 3, 0.05, 0.6]),
  ];
}
