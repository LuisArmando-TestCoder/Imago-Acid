import { describe, expect, it, vi } from "vitest";
import {
  balanceLabel,
  createMeter,
  createThumbRegistry,
  formatBytes,
  formatDuration,
  formatFit,
  formatMs,
  groupParams,
  padIndex,
} from ".";
import { aura } from "@/effects";
import type { Renderer } from "@/engine";

describe("studio model", () => {
  it("formats numbers for the HUD", () => {
    expect([formatMs(3.14), formatMs(42.4)]).toEqual(["3.1 ms", "42 ms"]);
    expect([formatBytes(2048), formatBytes(3.5 * 1024 * 1024)]).toEqual(["2 KB", "3.5 MB"]);
    expect([formatDuration(75), formatDuration(Number.NaN)]).toEqual(["01:15", "00:00"]);
    expect(padIndex(6)).toBe("07");
  });

  it("meter publishes at most once per interval", () => {
    const meter = createMeter(1000);
    const listener = vi.fn();
    meter.subscribe(listener);
    meter.push(5);
    meter.push(9);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(meter.getSnapshot()).toBe(5);
  });

  it("thumb registry snapshots registered thumbs, presents the rest", () => {
    const renderer = { snapshot: vi.fn(), present: vi.fn() } as unknown as Renderer;
    const registry = createThumbRegistry();
    const canvas = {} as HTMLCanvasElement;
    registry.register("a")(canvas);
    registry.snapshot(renderer, "a");
    registry.snapshot(renderer, "b");
    expect(renderer.snapshot).toHaveBeenCalledWith("a", canvas);
    expect(renderer.present).toHaveBeenCalledWith("b");
  });

  it("words the homeostat's state and fit for the panel", () => {
    expect(balanceLabel("seeking", true)).toBe("seeking");
    expect(balanceLabel("off", false)).toBe("waiting");
    expect(balanceLabel("no-reference", false)).toBe("no reference");
    expect([formatFit(0.874), formatFit(null)]).toEqual(["87%", "—"]);
  });

  it("groups an effect's params in order of first appearance", () => {
    const groups = groupParams(aura.params);
    expect(groups.map((group) => group.name)).toEqual(["Colour", "Aura", "Subject", "Tone", "Finish"]);
    expect(groups.reduce((sum, group) => sum + group.params.length, 0)).toBe(aura.params.length);
  });
});
