/** Pause before the first pass lands, then the cadence of the pass-by-pass reveal. */
export const REVEAL_BOOT_MS = 260;
export const REVEAL_STEP_MS = 190;
export const REVEAL_SETTLE_MS = 420;
/** After a slider settles, log thumbnails catch up. */
export const THUMB_REFRESH_MS = 280;
export const VIDEO_THUMB_REFRESH_MS = 1200;
export const METER_INTERVAL_MS = 250;
export const THUMB_WIDTH = 112;

/** Longest side of the frames the homeostat tries configurations on: colour needs few pixels. */
export const TRIAL_SIDE = 256;
export const TRIAL_LOW_SIDE = 128;
/** Side of the square a reference image is read at (matches the engine's probe). */
export const REFERENCE_SIDE = 64;
/** Configurations tried per regulation step. Video gets one per frame, to stay real-time. */
export const STILL_TRIALS = 4;
export const VIDEO_TRIALS = 1;
/** How much of the last frame's measured statistics carries into the next video frame. */
export const VIDEO_INERTIA = 0.8;
export const BALANCE_PUBLISH_MS = 120;
export const DEFAULT_FREEDOM = 0.5;
/** Before rendering, each range's homeostat gets at most this many steps to settle on its frame. */
export const LOCK_MAX_STEPS = 240;
/** …letting the page breathe every so many steps. */
export const LOCK_YIELD_EVERY = 6;
/** Share of a video job's progress bar spent locking ranges (the rest is rendering frames). */
export const LOCK_SHARE = 0.1;
/** Where a range keeps its motion layer and transition choices, beside its effects' settings. */
export const RANGE_KEY = "@range";
/** Longer than this between two frames of a lane is a jump, not playback: its memory starts over. */
export const MAX_CONTINUOUS_GAP = 0.5;
/** How much of the clip before a paused frame is replayed so its trails and feedback are right. */
export const WARM_UP_SECONDS = 1;
/** Paused, the warm-up waits for edits and the homeostat to quiet down this long. */
export const WARM_UP_DELAY_MS = 250;
