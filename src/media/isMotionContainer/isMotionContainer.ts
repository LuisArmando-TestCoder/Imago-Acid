import type { ExportFormat, MotionContainer } from "../types";

const CONTAINERS: readonly ExportFormat[] = ["mp4", "mov", "gif"];

export function isMotionContainer(format: ExportFormat): format is MotionContainer {
  return CONTAINERS.includes(format);
}
