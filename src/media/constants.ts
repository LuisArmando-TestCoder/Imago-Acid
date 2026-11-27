/** Longest output side. Big enough for the web, small enough to stay live on a laptop GPU. */
export const MAX_IMAGE_SIDE = 2560;
export const MAX_VIDEO_SIDE = 1920;
/** Analysis resolution for masks and glows. */
export const WORK_SIDE = 768;
/** Resolution of wide blurs (backgrounds, halos). */
export const LOW_SIDE = 256;
export const IMAGE_QUALITY = 0.92;
/** Rendered files never go above this side, whatever the source (8K). */
export const MAX_OUTPUT_SIDE = 8192;
/** Each try at a size the encoder refuses shrinks it by this much. */
export const OUTPUT_SHRINK = 0.85;
/** Browsers slow down any GIF frame shorter than this (centiseconds). */
export const GIF_MIN_DELAY_CS = 2;
/** A GIF with more frames than this would not fit in memory decoded. */
export const MAX_GIF_FRAMES = 2000;
/** Keyframe spacing of rendered videos, in seconds: cheap seeking in editors. */
export const KEY_FRAME_INTERVAL = 1;
/** Frame starts within this of each other are the same frame (rounding in containers). */
export const TIME_EPSILON = 1e-4;
