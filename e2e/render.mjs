// Renders one effect on images through the real app and saves each canvas.
// usage: npm run build && node e2e/render.mjs <Effect> <out-dir> <image...>
//          [--balance off]        switch the homeostat off (plain default settings)
//          [--reference <image>]  aim the homeostat at this image instead of the effect's own
//          [--tag <name>]         suffix for the output file names
//          [--chrome <path>]
import { mkdir, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { chromium } from "playwright-core";
import { serve } from "./serve.mjs";

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at >= 0 ? args.splice(at, 2)[1] : fallback;
};
const chrome = option("chrome", "/usr/bin/google-chrome");
const balance = option("balance", "on");
const reference = option("reference", null);
const tag = option("tag", "");
const [effect, outDir, ...images] = args;
if (!effect || !outDir || images.length === 0) {
  console.error("usage: node e2e/render.mjs <Effect> <out-dir> <image...> [--balance off] [--reference <image>] [--tag <name>]");
  process.exit(1);
}

const server = await serve();
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: chrome, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
await page.goto(server.url);
// The default effect's reference thumbnail only appears once the app is running in the page.
await page.getByAltText("Reference image").waitFor();
await page.getByRole("button", { name: new RegExp(effect, "i") }).click();
if (balance === "off") await page.getByRole("switch", { name: /Homeostat/ }).click();
if (reference) await page.locator('section[aria-labelledby="balance-title"] input[type="file"]').setInputFiles(reference);

/** The media pickers take video too; the reference picker (images only) must not be hit by mistake. */
const MEDIA_INPUT = 'input[type="file"][accept*="video"]';
const atRest = '[data-balance="settled"], [data-balance="off"], [data-balance="no-reference"]';
for (const image of images) {
  await page.locator(MEDIA_INPUT).first().setInputFiles(image);
  await page.getByText(/^Pass \d+/).waitFor({ timeout: 60_000 });
  await page.getByText(/· live/).waitFor({ timeout: 180_000 });
  await page.locator(atRest).waitFor({ timeout: 300_000 });
  await page.waitForTimeout(500);
  const data = await page.evaluate(() => document.querySelector("canvas").toDataURL("image/png"));
  const name = [basename(image, extname(image)), effect.toLowerCase(), tag].filter(Boolean).join(".");
  await writeFile(join(outDir, `${name}.png`), Buffer.from(data.split(",")[1], "base64"));
  const fit = await page.getByLabel("Colour fit to the reference").textContent();
  const palette = await page.locator('[role="radiogroup"] [aria-checked="true"]').first().textContent();
  const steered = await page.evaluate(() =>
    [...document.querySelectorAll('[data-auto="true"] input[type="range"]')]
      .map((input) => `${input.id.replace("param-", "")}=${input.value}`)
      .join(" "),
  );
  console.log(`${name}.png  fit ${fit}  palette ${palette}  ${steered}`);
}

console.log(errors.length ? `PAGE ERRORS:\n${errors.join("\n")}` : "no page errors");
await browser.close();
server.close();
process.exit(errors.length ? 1 : 0);
