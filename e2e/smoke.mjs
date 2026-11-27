// End-to-end smoke test: serves the static build, drives it in headless Chrome, checks what the
// app says about itself at each step, and saves screenshots to e2e/shots/.
// usage: npm run build && node e2e/smoke.mjs [chrome-path]
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, stat } from "node:fs/promises";
import { chromium } from "playwright-core";
import { serve } from "./serve.mjs";

const SHOTS = new URL("./shots/", import.meta.url).pathname;
const FIXTURES = new URL("./fixtures/", import.meta.url).pathname;
const REFERENCES = new URL("../public/references/", import.meta.url).pathname;
/** The media pickers take video too; the reference picker (images only) must not be hit by mistake. */
const MEDIA_INPUT = 'input[type="file"][accept*="video"]';
const BALANCE = 'section[aria-labelledby="balance-title"]';
const WITH_REFERENCE = ["Aura", "Signal", "Ember", "Prism", "Gel", "Riso", "Cross"];
const WITHOUT_REFERENCE = ["Thermal", "Dither"];

const server = await serve();
await mkdir(SHOTS, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.argv[2] ?? "/usr/bin/google-chrome",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, acceptDownloads: true });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

const shot = (name) => page.screenshot({ path: `${SHOTS}${name}.png` });
const phase = () => page.locator(BALANCE).getAttribute("data-balance");
const fit = () => page.getByLabel("Colour fit to the reference").textContent();
const waitPhase = (name, timeout = 300_000) => page.locator(`${BALANCE}[data-balance="${name}"]`).waitFor({ timeout });
const openGroup = (name) => page.locator("details", { has: page.locator("summary", { hasText: name }) }).evaluate((group) => (group.open = true));
const isAuto = (control) => control.evaluate((input) => input.closest("[data-auto]").dataset.auto);

/** A fresh reveal must start (a "Pass" counter) before "live" counts: the old one is still live. */
const waitLive = async () => {
  await page.getByText(/^Pass \d+/).waitFor({ timeout: 60_000 });
  await page.getByText(/· live/).waitFor({ timeout: 180_000 });
};
const loadMedia = async (name) => {
  await page.locator(MEDIA_INPUT).first().setInputFiles(`${FIXTURES}${name}`);
  await waitLive();
};
const pickEffect = async (name) => {
  await page.getByRole("button", { name: new RegExp(name) }).click();
  await waitLive();
};
const exportOnce = async (label) => {
  const [download] = await Promise.all([page.waitForEvent("download", { timeout: 600_000 }), page.getByRole("button", { name: label }).click()]);
  const saved = `${SHOTS}${download.suggestedFilename()}`;
  await download.saveAs(saved);
  const { size } = await stat(saved);
  assert.ok(size > 10_000, `${download.suggestedFilename()} is only ${size} bytes`);
  console.log("exported", download.suggestedFilename(), size, "bytes");
  return saved;
};
/** ffprobe's view of a file's streams: codec, frame count, size. */
const streams = (file) =>
  execFileSync("ffprobe", ["-v", "error", "-count_frames", "-show_entries", "stream=codec_type,codec_name,nb_read_frames,width,height", "-of", "json", file], {
    encoding: "utf8",
  }).match(/\{[^{}]*\}/g).map((json) => JSON.parse(json));
/** The average colour of frame `n` of a file, as [r, g, b]. */
const meanColour = (file, n) => [
  ...execFileSync("ffmpeg", ["-v", "error", "-i", file, "-vf", `select=eq(n\\,${n}),scale=1:1:flags=area`, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]),
];
const readout = () => page.getByTestId("frame-readout").textContent();
const rangeInfo = () => page.getByTestId("range-info").textContent();
const seekFrame = (frame) => page.getByLabel("Frame", { exact: true }).fill(String(frame));
const render = async (format) => {
  await page.getByRole("radio", { name: format, exact: true }).click();
  return exportOnce(/^Render/);
};

await page.goto(server.url);
await page.getByAltText("Reference image").waitFor();
assert.equal(await phase(), "off", "nothing to balance before media is loaded");
await shot("01-empty");

// A still: the passes reveal, then the homeostat seeks and settles on a fit.
await page.locator(MEDIA_INPUT).first().setInputFiles(`${FIXTURES}cat-small.png`);
await page.getByText(/Pass 0\d/).waitFor();
await shot("02-revealing");
await waitLive();
await waitPhase("settled");
assert.match(await fit(), /^\d+%$/, "a settled homeostat reports its fit");
await shot("03-aura-balanced");

// What the user touches becomes theirs: the homeostat stops steering it.
const acid = page.getByRole("radio", { name: "Acid" });
await acid.click();
await openGroup("Finish");
const exposure = page.locator("#param-gain");
assert.equal(await isAuto(exposure), "true", "exposure starts steered");
await exposure.fill("1.2");
assert.equal(await isAuto(exposure), "false", "a dragged control is held by the user");
await waitPhase("settled");
assert.equal(await acid.getAttribute("aria-checked"), "true", "a chosen palette is kept");
assert.equal(await exposure.inputValue(), "1.2", "a held value is kept");
await shot("04-aura-held");
await exportOnce("Export");

// The chip hands a held control back.
await page.getByRole("button", { name: "Exposure: steered by the homeostat" }).click();
await page.getByRole("button", { name: "Palette: steered by the homeostat" }).click();
assert.equal(await isAuto(exposure), "true", "the chip hands exposure back to the homeostat");
await waitPhase("settled");

// The homeostat can be switched off, and back on.
const homeostat = page.getByRole("switch", { name: /Homeostat/ });
await homeostat.click();
await waitPhase("off", 10_000);
assert.equal(await fit(), "—", "no fit is claimed while off");
await homeostat.click();
await waitPhase("settled");

// The reference can be changed, and the default restored.
await page.locator(`${BALANCE} input[type="file"]`).setInputFiles(`${REFERENCES}signal.webp`);
const restore = page.getByRole("button", { name: "Default" });
await restore.waitFor();
await waitPhase("settled");
await shot("05-aura-blue-reference");
await restore.click();
await restore.waitFor({ state: "detached" });
await waitPhase("settled");

// Every effect renders and comes to rest; those without a reference of their own say so.
for (const name of WITH_REFERENCE.slice(1)) {
  await pickEffect(name);
  await waitPhase("settled");
  assert.match(await fit(), /^\d+%$/, `${name} reports a fit`);
  await shot(`06-${name.toLowerCase()}`);
}
for (const name of WITHOUT_REFERENCE) {
  await pickEffect(name);
  await waitPhase("no-reference", 10_000);
  await shot(`06-${name.toLowerCase()}`);
}

// A GIF: step to a frame, cut there, give the second range its own effect.
await pickEffect("Aura");
await loadMedia("cat.gif");
assert.match(await readout(), /^0000\s*\/\s*0029/, "a 30-frame GIF starts on frame 0");
await page.keyboard.press("ArrowRight");
await page.keyboard.press("Shift+ArrowRight");
assert.match(await readout(), /^0011/, "→ steps one frame, Shift+→ ten");
await seekFrame(15);
await page.locator("canvas").first().click();
await page.keyboard.press("c");
assert.match(await rangeInfo(), /Range 2 \/ 2 · 0015–0029/, "C cuts at the frame on show");
await pickEffect("Thermal");
assert.match(await rangeInfo(), /Thermal/);
await seekFrame(4);
assert.match(await rangeInfo(), /Range 1 \/ 2 · 0000–0014 · Aura/, "earlier frames keep their own effect");
await shot("07-gif-two-ranges");

// Rendering locks the settings, writes every frame, and each range keeps its effect.
await page.getByRole("radio", { name: "gif", exact: true }).click();
const [gifDownload] = await Promise.all([
  page.waitForEvent("download", { timeout: 600_000 }),
  (async () => {
    await page.getByRole("button", { name: /^Render/ }).click();
    await page.locator("fieldset[disabled]").first().waitFor({ timeout: 10_000 });
    assert.ok(await page.locator("#param-gain").isDisabled(), "controls are locked while rendering");
    await shot("08-rendering-locked");
  })(),
]);
const gif = `${SHOTS}${gifDownload.suggestedFilename()}`;
await gifDownload.saveAs(gif);
assert.equal(gifDownload.suggestedFilename(), "cat.aura-thermal.gif");
assert.equal(Number(streams(gif)[0].nb_read_frames), 30, "every GIF frame is rendered");
const [before, after] = [meanColour(gif, 14), meanColour(gif, 15)];
const jump = before.reduce((sum, value, i) => sum + Math.abs(value - after[i]), 0);
assert.ok(jump > 60, `the cut lands exactly between frames 14 and 15 (colour jump ${jump}: ${before} → ${after})`);
await page.locator("fieldset[disabled]").waitFor({ state: "detached", timeout: 10_000 });
console.log("gif ranges", before, after);

const mp4 = await render("mp4");
assert.deepEqual(
  streams(mp4).map(({ codec_name, nb_read_frames }) => [codec_name, Number(nb_read_frames)]),
  [["h264", 30]],
  "a GIF renders to an MP4 frame for frame",
);

// Time: a motion layer on the first range, a dissolve into the second, rendered at 60 fps.
await seekFrame(4);
await page.getByRole("radio", { name: "Trails", exact: true }).click();
await waitLive();
await page.getByText("trails over the picture").waitFor();
await seekFrame(20);
await page.getByRole("radio", { name: "Dissolve", exact: true }).click();
assert.equal(await page.getByRole("radio", { name: "60", exact: true }).getAttribute("aria-checked"), "true", "60 fps is offered once time effects are in use");
await shot("09-motion-and-transition");
const timed = await render("mp4");
const [timedVideo] = streams(timed);
assert.equal(Number(timedVideo.nb_read_frames), 180, "3 s at 60 fps: one frame per feedback tick");
const [left, middle, arrived] = [89, 108, 127].map((n) => meanColour(timed, n));
const apart = (a, b) => a.reduce((sum, value, i) => sum + Math.abs(value - b[i]), 0);
assert.ok(apart(left, middle) > 15 && apart(middle, arrived) > 15, `mid-dissolve is neither range alone: ${left} · ${middle} · ${arrived}`);
assert.ok(apart(left, arrived) > apart(left, middle), "the dissolve moves from the first range towards the second");
console.log("dissolve", left, middle, arrived);

// A QuickTime file with sound: frame-exact MOV out, sound copied.
await loadMedia("cat-sound.mov");
await page.getByRole("radio", { name: "None", exact: true }).click();
await waitLive();
assert.equal(await page.getByRole("radio", { name: "src fps" }).getAttribute("aria-checked"), "true", "no time effects: the clip's own rate");
assert.match(await rangeInfo(), /Range 1 \/ 1 · 0000–0074 · Aura/, "new media starts over with one range");
await shot("10-mov");
const mov = await render("mov");
const movStreams = streams(mov);
assert.deepEqual(movStreams.map(({ codec_type }) => codec_type).sort(), ["audio", "video"], "the sound is kept");
assert.equal(Number(movStreams.find(({ codec_type }) => codec_type === "video").nb_read_frames), 75, "every frame of the clip");

// A render can be cancelled; the controls come back.
await page.getByRole("radio", { name: "mp4", exact: true }).click();
await page.getByRole("button", { name: /^Render/ }).click();
await page.getByRole("button", { name: "Cancel" }).click();
await page.getByText("Render cancelled").waitFor({ timeout: 30_000 });
assert.ok(!(await page.locator("#param-gain").isDisabled()), "controls unlock after a cancel");

// Playback: frames advance, and the homeostat keeps measuring.
await page.getByRole("button", { name: "Play" }).click();
await page.waitForTimeout(2500);
assert.doesNotMatch(await readout(), /^0000/, "playing moves the playhead");
assert.match(await fit(), /^\d+%$/, "frames are measured against the reference while playing");
await shot("11-video-playing");
await page.getByRole("button", { name: "Pause" }).click();

// Files come out at the clip's own resolution, not the preview's.
await loadMedia("wide.mp4");
assert.match(await page.locator("footer").textContent(), /2560×1440/, "the clip's own size is shown");
assert.match(await page.getByText(/^\d+ × \d+$/).first().textContent(), /1920 × 1080/, "the preview is lighter");
const wide = await render("mp4");
assert.deepEqual(
  streams(wide).map(({ width, height, nb_read_frames }) => [width, height, Number(nb_read_frames)]),
  [[2560, 1440, 10]],
  "the render keeps the full 2560×1440",
);

await page.setViewportSize({ width: 420, height: 900 });
await page.waitForTimeout(500);
await page.screenshot({ path: `${SHOTS}12-mobile.png`, fullPage: true });

console.log(errors.length ? `PAGE ERRORS:\n${errors.join("\n")}` : "no page errors");
await browser.close();
server.close();
process.exit(errors.length ? 1 : 0);
