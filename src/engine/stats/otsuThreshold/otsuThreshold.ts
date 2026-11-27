const BINS = 128;

/** Otsu's method: the cut that best separates the values into two classes. */
export function otsuThreshold(values: Float32Array): number {
  const max = values.reduce((m, v) => Math.max(m, v), 0) || 1;
  const histogram = new Float64Array(BINS);
  for (const v of values) {
    const bin = Math.min(BINS - 1, Math.floor((v / max) * BINS));
    histogram[bin] = (histogram[bin] ?? 0) + 1;
  }

  const center = (bin: number): number => ((bin + 0.5) / BINS) * max;
  const totalSum = histogram.reduce((sum, count, bin) => sum + count * center(bin), 0);
  let below = 0;
  let belowSum = 0;
  let best = { score: -1, cut: max / 2 };
  histogram.forEach((count, bin) => {
    below += count;
    belowSum += count * center(bin);
    const above = values.length - below;
    if (below === 0 || above === 0) return;
    const gap = belowSum / below - (totalSum - belowSum) / above;
    const score = below * above * gap * gap;
    if (score > best.score) best = { score, cut: center(bin) + max / BINS / 2 };
  });
  return best.cut;
}
