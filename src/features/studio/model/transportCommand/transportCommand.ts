import type { PlayerState } from "@/media";
import type { TransportCommand } from "../types";

interface KeyPress {
  readonly key: string;
  readonly shiftKey: boolean;
}

/** Space plays/pauses, ←/→ step one frame (Shift: ten), C cuts at the frame on show. */
export function transportCommand({ key, shiftKey }: KeyPress, { frame, playing }: PlayerState, last: number): TransportCommand | null {
  const step = shiftKey ? 10 : 1;
  const commands: Readonly<Record<string, TransportCommand>> = {
    " ": { kind: playing ? "pause" : "play" },
    ArrowLeft: { kind: "seek", frame: Math.max(0, frame - step) },
    ArrowRight: { kind: "seek", frame: Math.min(last, frame + step) },
    c: { kind: "cut" },
    C: { kind: "cut" },
  };
  return commands[key] ?? null;
}
