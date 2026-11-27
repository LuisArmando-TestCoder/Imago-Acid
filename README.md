# Imago — web

Drop an image, a GIF or a video, pick an effect, watch every shader pass land on stage one by one, tune it
live, export a file for the web. Everything runs in the browser (WebGL2): nothing is uploaded.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # static export in out/ — host it anywhere
npm run check      # lint + typecheck + unit tests
npm run e2e        # after build: drives headless Chrome, asserts each step, screenshots in e2e/shots/
npm run render -- Gel renders/ a.jpg b.png   # after build: one effect on any images, saved as PNGs
```

`npm run render` options: `--balance off` (plain default settings), `--reference <image>` (aim the
homeostat at another image), `--tag <name>` (file-name suffix), `--chrome <path>`. It prints the fit,
the palette and every steered value it settled on. `npm run e2e` takes an optional Chrome path:
`node e2e/smoke.mjs "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`. Both refuse to
run against a build older than the source.

## Effects

| effect  | passes                                                                                           |
| ------- | ------------------------------------------------------------------------------------------------ |
| Aura    | subject detection → body, depth, glow → aura field → gradient → grain                          |
| Signal  | subject detection → soft mask → lit subject → line tear → scanlines → phosphor bloom → phosphor → grain |
| Ember   | source → luminance → edge glow → sabattier burn → burn-out bloom → fire ramp → grain             |
| Prism   | subject detection → relief → thin film → glass body → prism split → bloom → stardust → grain     |
| Gel     | subject detection → soft subject → luminance → gel light (figure + backdrop wash) → double exposure → defocus → grain |
| Riso    | source → luminance → smooth → posterize → inks → ink spread → misregistration → paper → grain    |
| Cross   | subject detection → soft subject → luminance → cross process → multiple exposure → halation → grain |
| Thermal | source → luminance → soften → heat map → grain                                                   |
| Dither  | source → luminance → bayer 8×8 → phosphor → bloom                                                |

Subject detection (shared by Aura, Signal, Prism, Gel and Cross, `src/effects/subject/`): source → clean
analysis frame → (background estimate, subject mask) × 3 — whatever differs from its own
surroundings — united with whatever is unlike the frame's border colour, a cue trusted only when
the border is uniform (a backdrop or cut-out, measured by the border's median spread), so large
smooth subjects fill in without whole scenes doing so.

An effect is data: params + an ordered list of passes (`src/effects/*`). Each pass is a fragment
shader with named inputs (earlier pass ids), a scale (`full` output, `work` analysis, `low` for wide
blurs), uniforms computed from params and measured stats (Otsu cut, glow percentile, subject centre).

## Fitting the picture it is given

Every effect starts and ends with the same two stages, so each one responds to the photo's own
pixels and has the same grading controls:

- **Tone** (`src/effects/tone/`): measures the frame's black, middle and white points every frame
  and stretches the luminance to them (`Auto levels`), then lifts or lowers each pixel against its
  neighbourhood (`Local contrast`, `Context reach`). A dark photo and a washed-out one arrive at the
  effect looking alike. Measurements are smoothed over time on video so the picture does not pump.
- **Finish** (`src/effects/finish/`): bleeds some of the photo's own colour back in (`Source
  colour`), then exposure, black lift, warmth, green↔magenta, saturation and grain.

Params are grouped (Colour, the effect's own group, Subject, Tone, Finish). Every palette has a
**Reference** option: its colours are sampled from the reference image (luma-sorted colour ramps of
the whole image, its halves, centre, border, shadows, highlights and most vivid accent).

## Balance: the homeostat

The Balance panel holds a reference image (each effect ships with its own in `public/references/`;
`Change` swaps it, `Default` restores it) and a homeostat that keeps the output's colours as close
to that reference as the effect allows.

- **What it measures** (`src/balance/`): both images are reduced to a signature of Oklab colour
  swatches. The distance asks three things: does the output only use colours the reference has
  (and not flood the frame with one the reference merely hints at), does each of the reference's
  colours really turn up in the output, and is the output at least as colourful. Hue and saturation
  count four times as much as lightness. It is about which colours are present, not where or how
  much, so composition barely matters. `Colour fit` shows it as a percentage.
- **What it moves**: the controls marked `auto` (palette, exposure, lift, warmth, tint, saturation,
  contrast, brightness and one or two of the effect's own). Each has a viable band; `Freedom` sets
  how much of that band around your value it may use (0 = none). Controls that define an effect's
  character are never steered.
- **How it moves** (`src/balance/regulator/`): every frame it renders a small trial copy, tries
  a step on one control at a time, and keeps it only if the fit improves; steps grow after a gain and shrink
  after a miss. Palettes are tried only once the sliders are tuned, so a palette is not rejected for
  a bad exposure. When no step helps it settles and holds still; when the picture changes (new
  media, a new video scene, a control you moved) the fit drifts and it wakes up again.
- **Who is in charge**: a control you move becomes `manual` and is left alone; click the chip to
  hand it back. The `Homeostat` switch turns the whole thing off.

Stills seek for a few seconds, then stop. Video is balanced as it plays, at the cost of one extra
small render per frame. Thermal and Dither have no reference of their own: choose one to balance them.

## Clips: frames, ranges, rendering

Drop a video (MP4, MOV, WebM) or an animated GIF and a timeline appears under the picture.

- **Pick a frame**: play / pause (Space), step one frame (← →, Shift for ten), or scrub the track.
  The frame readout and the stage always show the exact frame.
- **Cut into ranges**: `Cut here` (C) splits the clip at the frame on show. Each range has its own
  effect, settings and balance: whatever you change applies to the range under the playhead.
  Drag a cut (or focus it and use ← →) to move it; `Join with previous` removes it. The diamond in
  each range marks the frame you last tuned it on.
- **Render**: settings are locked. Every control is disabled until the file is written. Each
  range's homeostat settles one last time on that range's tuned frame, and its result is used for
  every frame of the range, so the file is exact and repeatable rather than re-balanced as it goes.
  Then every frame is decoded (WebCodecs, via `mediabunny`), rendered with its range's settings
  and encoded, as fast as the device allows rather than in real time. `Cancel` stops it.
- **Formats out**: MP4 and MOV (H.264 where the browser can encode it; the source's sound is copied
  when the container can hold it) and GIF (`gifenc`, 256 colours a frame, frames closer than 20 ms
  are dropped because browsers slow them down).
- **Full resolution**: the preview runs at up to 1920px so it stays live, but files are rendered
  at the clip's own resolution (4K stays 4K), decoded and rendered at that size frame by frame.
  Only if the GPU or the browser's encoder cannot take it does the file step down, to the largest
  size that works (`outputSize`, `encodableSize`). Stills export as WebP / JPEG /
  PNG at up to 2560px.

## Time: motion layers and transitions

On a clip, every range can lay a **motion layer** over its effect (Tune → Motion → Layer). These
are time effects: each frame is made from this frame *and* what came before it.

| Layer | What it does | How |
| --- | --- | --- |
| Ghost | every frame leaves a drifting, fading, hue-shifting echo | feedback (lighten / screen / difference / darken) |
| Trails | only what moves leaves a trail of its own movement; own colour, rainbow, light or inverse | frame difference → feedback |
| Long exposure | motion blur, light painting, shadow painting | running average / max / min |
| Feedback tunnel | a camera filming its own screen: zoom, turn, hue drift, key, kaleidoscope symmetry | warped feedback |
| Melt | datamosh: pixels smear along the picture's own movement, refreshed by "keyframes" | Lucas–Kanade optical flow → displaced feedback |
| Liquid | the picture breathes and flows, smearing as it goes | animated domain warp + feedback |
| Colour cycle | hues flow through the picture (hue shift, oil slick, poster) | time-driven colour |
| Time split | red now, green a moment ago, blue before that (or tinted echoes) | 48-frame history |
| Slit-scan | every row (column, ring, brightness) a different moment | 48-frame history |
| Motion extract | the picture minus itself a moment ago: only movement remains | history difference |
| Stutter | frames held and dropped, with strobe and jolt on every new one | held feedback |

After a cut, a range can also **arrive with a transition** (Tune → Transition in): dissolve, dip
to black, dip to white, luma fade, wipe, zoom blur, swirl, glitch, pixelate, over 0.1–3 s.

**60 per second.** Feedback is counted in ticks of 1/60 s, not in frames: a trail fades in the same
time whether the clip is 24, 30 or 60 fps. While a clip plays, the preview steps the feedback every
display frame (up to 60 per second), not only when the video shows a new frame. Rendering offers
**60 fps** as soon as a layer or a transition is in use: one output frame per tick, so trails and
feedback are smooth even from a 24 fps source (source frames repeat as needed). GIFs top out at 50.

**Paused frames tell the truth.** Stop on a frame and, once edits and the homeostat quiet down,
the second before it is replayed tick by tick, so the trails you see are the trails the file will
have at that frame.

**Under the hood** (`src/engine`): a pass can be `feedback` (it reads its own last output as
`@previous`; another pass reads it as `@previous:id`), or `keep` N past outputs in a texture
array (read as `@history:id`). Every render happens in a **lane**: each range has its own, with its
own feedback, history and statistics, so during a transition two ranges render side by side and
neither loses its trails. Jumps in time (seeks, loops) reset a lane. `u_time` and `u_step` (ticks
since the lane's last frame) reach every shader.

GIFs are decoded by Imago itself (`src/media/gif/`: LZW, interlacing, disposal), tested against
the encoder.

## Structure

```
src/
  engine/    WebGL2: gl primitives, shaders, pass factories, stats, renderer, lanes, feedback, history
  balance/   pure maths: Oklab, colour signatures, fit distance, reference palettes, regulator
  motion/    motion layers (time effects) and transitions
  effects/   the nine effects, shared tone / finish / subject stages, helpers, registry
  media/     load images, GIFs and videos; players, frame readers, GIF codec, MP4/MOV/GIF writers
  features/studio/
    model/       pure functions (timeline, locking, rendering, homeostat, formatting, stores)
    hooks/       every React effect lives here, one job per hook
    components/  one component per folder, SCSS module beside it
  app/       Next.js shell (layout, page, fonts, global styles)
```

One function per file, in a folder of the same name with an `index.ts` that only re-exports.

## Rules that are enforced, not just written down

| rule                                                     | where                                   |
| -------------------------------------------------------- | --------------------------------------- |
| one function per file                                    | `lint/imago-plugin.js` · `one-function-per-file` |
| `index.ts` files only re-export                          | `lint/imago-plugin.js` · `barrel-only-reexports` |
| `useEffect` / `useLayoutEffect` only inside `hooks/`     | `eslint.config.mjs` · `no-restricted-imports`  |
| no setState directly in effects                          | `react-hooks/set-state-in-effect`       |
| complexity ≤ 8, ≤ 60 lines per function, ≤ 120 per file  | `eslint.config.mjs`                     |
| no unused code, no warnings tolerated                    | `npm run lint` (`--max-warnings 0`)     |
| every pass only reads passes rendered before it          | `src/effects/effects.test.ts`           |
| only source passes read the raw upload, and they flip it | `src/effects/effects.test.ts`           |
| every param is grouped; every effect has Colour, Tone, Finish | `src/effects/effects.test.ts`        |
| a pass reads only params that exist, and every param is read | `src/effects/effects.test.ts`         |
| steered ranges start inside their viable band            | `src/effects/effects.test.ts`           |
| the fit ignores composition, punishes grey and floods    | `src/balance/balance.test.ts`           |
| the regulator stays in bounds, settles, wakes on change  | `src/balance/regulator/regulator.test.ts` |
| the homeostat finds a known optimum and respects held controls | `src/features/studio/model/homeostat.test.ts` |
| e2e never runs against a stale build                     | `e2e/serve.mjs`                         |
| a cut always lands between the right two frames, every frame is written, sound is kept | `e2e/smoke.mjs` (checked with ffprobe) |
| controls are disabled while a file renders, and come back after a cancel | `e2e/smoke.mjs`            |
| ranges, cuts and chosen frames stay consistent; range ids are never reused | `src/features/studio/model/timeline.test.ts` |
| GIF decoding matches the encoder; GIF delays add up and never drop under 20 ms | `src/media/gif/gif.test.ts`, `src/media/media.test.ts` |
| motion layers read only their own memory (feedback / history), their params never clash with an effect's, every param is read | `src/motion/motion.test.ts` |
| feedback counts 1/60 s ticks per lane and restarts on jumps; 60 fps output repeats the right source frames | `src/features/studio/model/motion.test.ts` |
| a dissolve really blends the two ranges, 60 fps renders one frame per tick | `e2e/smoke.mjs` |
| a 2560×1440 clip renders to a 2560×1440 file while the preview stays 1920×1080 | `e2e/smoke.mjs` |
