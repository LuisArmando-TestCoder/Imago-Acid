import type { PassContext } from "@/engine";
import { pick, referenceRamp } from "../../shared";
import { CROSS_STOCKS, DEFAULT_STOCK, type Stock } from "../stocks";

/**
 * The chosen film stock; "Reference" develops the figure with the reference's centre colours,
 * the ground with its edges, and halates in its most vivid colour.
 */
export function crossStock(context: PassContext): Stock {
  const figure = referenceRamp(context, "stock", "center");
  const ground = referenceRamp(context, "stock", "border");
  const halation = referenceRamp(context, "stock", "accent")?.[0]?.color;
  if (figure && ground && halation) return { label: "Reference", figure, ground, halation };
  return pick(CROSS_STOCKS, context.params, "stock", DEFAULT_STOCK);
}
