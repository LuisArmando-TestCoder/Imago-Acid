/** "Beach Day.jpg" + aura + webp → "beach-day.aura.webp". `label` may name several effects ("gel+cross"). */
export function outputFileName(sourceName: string, label: string, extension: string): string {
  const slug = (text: string): string =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  return `${slug(sourceName.replace(/\.[^.]+$/, "")) || "imago"}.${slug(label)}.${extension}`;
}
