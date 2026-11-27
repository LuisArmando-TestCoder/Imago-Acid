/** Size of the Oklab cells pixels are sorted into: lightness (0..1) and the two colour axes (±0.4). */
export const SWATCH_LIGHT_STEP = 0.08;
export const SWATCH_CHROMA_STEP = 0.05;
/** Swatches kept per signature, biggest first. */
export const MAX_SWATCHES = 160;
/** In an output, a colour counts as fully present from this share of the pixels up; below, as a fading trace. */
export const PRESENT_SHARE = 0.003;
/** The reference must hold at least this fraction of the area a colour takes in the output. */
export const ACCENT_ALLOWANCE = 0.1;
/** Extra distance (Oklab units) of a colour present only as a vanishing trace. */
export const ABSENCE_COST = 0.5;
/** In the distance between two colours, hue and saturation count for more than lightness. */
export const LIGHT_WEIGHT = 0.5;
export const CHROMA_WEIGHT = 2;
/** Exponent on a colour's share when weighing it: 1 = by area, 0 = every colour alike. */
export const SHARE_POWER = 1;
/** How much a shortfall in colourfulness (mean Oklab chroma) against the reference adds to the distance. */
export const DRAIN_COST = 1;
/** Distance at which the fit score has fallen to 1/e. */
export const FIT_SCALE = 0.12;

/** Colour stops per extracted ramp (the shaders take up to 8). */
export const RAMP_BINS = 8;
/** Stops closer than this (in 0..1 ramp position) are merged. */
export const RAMP_MIN_GAP = 0.04;

/** A range dimension's first step, as a fraction of its span. */
export const INITIAL_REACH = 0.25;
export const MAX_REACH = 0.5;
/** Below this the dimension has nothing useful left to try. */
export const REACH_FLOOR = 0.02;
export const REACH_GROW = 1.25;
export const REACH_SHRINK = 0.5;
/** Step of the last look around before settling (see regulate): small, in every direction. */
export const RECHECK_REACH = 0.05;
/** A candidate must beat the current error by this fraction to be taken. */
export const MIN_GAIN = 0.004;
/** Once settled, the error must rise by this fraction before the regulator wakes up again. */
export const DISTURBANCE = 0.12;
