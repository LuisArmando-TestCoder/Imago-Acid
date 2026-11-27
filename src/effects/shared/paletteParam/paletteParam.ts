import { REFERENCE } from "../constants";
import type { SelectParam } from "../../types";

/** The colour choice of an effect: its hand-made palettes plus "Reference". Always regulated. */
export function paletteParam(
  id: string,
  label: string,
  table: Readonly<Record<string, { readonly label: string }>>,
  initial: string,
): SelectParam {
  const options = Object.entries(table).map(([value, entry]) => ({ value, label: entry.label }));
  return {
    kind: "select",
    group: "Colour",
    id,
    label,
    options: [...options, { value: REFERENCE, label: "Reference" }],
    initial,
    regulated: true,
  };
}
