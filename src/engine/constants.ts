/** Input id meaning "the uploaded media frame" rather than an earlier pass. */
export const UPLOAD = "@upload";

/** Input id meaning "this pass's own output from the last frame" (see PassSpec.feedback). */
export const PREVIOUS = "@previous";

/** Input id prefix meaning "the ring of past outputs this pass keeps" (see PassSpec.keep). */
export const HISTORY = "@history:";

/** Side of the square every measured pass is reduced to before reading it back. */
export const PROBE_SIZE = 64;

/** Time in passes is counted in ticks of 1/60 s: feedback behaves the same at any frame rate. */
export const TICKS_PER_SECOND = 60;
