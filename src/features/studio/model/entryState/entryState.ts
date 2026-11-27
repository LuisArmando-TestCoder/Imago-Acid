import type { Phase } from "../types";

export type EntryState = "pending" | "active" | "done";

export function entryState(index: number, active: number, phase: Phase): EntryState {
  if (phase === "live") return "done";
  if (index === active) return "active";
  return index < active ? "done" : "pending";
}
