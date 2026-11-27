import { stops } from "../shared";
import type { ColorStop } from "../types";

export interface AuraPalette {
  readonly label: string;
  readonly cool: readonly ColorStop[];
  readonly warm: readonly ColorStop[];
}

const kiss: AuraPalette = {
  label: "Kiss",
  cool: stops([0, "#1f1347"], [0.14, "#2e1d63"], [0.3, "#c39cf6"], [0.45, "#ecd8ff"], [0.62, "#ea72cf"], [0.9, "#f6589a"]),
  warm: stops([0, "#1f1347"], [0.14, "#2e1d63"], [0.3, "#f2609c"], [0.52, "#ff86a2"], [0.74, "#ffa63a"], [0.95, "#ffd447"]),
};

const acid: AuraPalette = {
  label: "Acid",
  cool: stops([0, "#050f08"], [0.14, "#0b2414"], [0.3, "#1fd17a"], [0.45, "#b8ffcf"], [0.62, "#3dff8b"], [0.9, "#c6ff3d"]),
  warm: stops([0, "#050f08"], [0.14, "#0b2414"], [0.3, "#7dff3d"], [0.52, "#d8ff3d"], [0.74, "#fff23d"], [0.95, "#ffffff"]),
};

const ice: AuraPalette = {
  label: "Ice",
  cool: stops([0, "#040a1c"], [0.14, "#0b1838"], [0.3, "#2f5bff"], [0.45, "#a9c4ff"], [0.62, "#5fa8ff"], [0.9, "#e8f4ff"]),
  warm: stops([0, "#040a1c"], [0.14, "#0b1838"], [0.3, "#8a6bff"], [0.52, "#c9b5ff"], [0.74, "#ffd6f5"], [0.95, "#ffffff"]),
};

export const AURA_PALETTES: Readonly<Record<string, AuraPalette>> = { kiss, acid, ice };
export const DEFAULT_AURA_PALETTE = kiss;
