import type { ParamSpec } from "@/effects";

export interface ParamGroup {
  readonly name: string;
  readonly params: readonly ParamSpec[];
}

/** Params gathered by their group, groups in order of first appearance. */
export function groupParams(params: readonly ParamSpec[]): ParamGroup[] {
  const groups = new Map<string, ParamSpec[]>();
  params.forEach((param) => groups.set(param.group, [...(groups.get(param.group) ?? []), param]));
  return Array.from(groups, ([name, members]) => ({ name, params: members }));
}
